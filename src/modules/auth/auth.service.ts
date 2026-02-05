import jwt from "jsonwebtoken";
import { authRepository } from "./auth.repository";
import { twilioClient } from "../../config/twilio";
import { JwtPayload } from "./auth.types";
import { authRedis } from "./auth.redis";

const JWT_SECRET = process.env.JWT_SECRET || "secret_key";
const SERVICE_ID = process.env.TWILIO_VERIFY_SERVICE_ID!;

// Redis config
const OTP_RESEND_TTL = 60; // seconds (1 min)
const OTP_ATTEMPT_LIMIT = 5;

export const authService = {
  /* =====================
     REGISTER - SEND OTP
  ===================== */
  async sendRegisterOtp(mobile: string) {
    const exists = await authRepository.findByMobile(mobile);
    if (exists) throw new Error("USER_ALREADY_EXISTS");

    const redisKey = `otp:register:send:${mobile}`;
    const alreadySent = await authRedis.get(redisKey);

    if (alreadySent) {
      throw new Error("OTP_ALREADY_SENT");
    }

    await twilioClient.verify.v2
      .services(SERVICE_ID)     
      .verifications.create({
        to: `+91${mobile}`,
        channel: "sms",
      });

    // resend protection
    await authRedis.set(redisKey, "1", OTP_RESEND_TTL);
  },

  /* =====================
     REGISTER - VERIFY OTP
  ===================== */
  async verifyRegisterOtp(mobile: string, otp: string) {
    const attemptKey = `otp:register:attempt:${mobile}`;
    const attempts = (await authRedis.incr(attemptKey)) || 1;

    if (attempts === 1) {
      await authRedis.expire(attemptKey, 300); // 5 min window
    }

    if (attempts > OTP_ATTEMPT_LIMIT) {
      throw new Error("TOO_MANY_ATTEMPTS");
    }

    const verification = await twilioClient.verify.v2
      .services(SERVICE_ID)
      .verificationChecks.create({
        to: `+91${mobile}`,
        code: otp,
      });

    if (verification.status !== "approved") {
      throw new Error("INVALID_OTP");
    }

    await authRedis.del(attemptKey);

    const user = await authRepository.createUser(mobile);

    const payload: JwtPayload = {
      id: user.id,
      mobile: user.mobile,
    };

    return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
  },

  /* =====================
     LOGIN - SEND OTP
  ===================== */
  async sendLoginOtp(mobile: string) {
    const user = await authRepository.findByMobile(mobile);
    if (!user) throw new Error("USER_NOT_FOUND");

    const redisKey = `otp:login:send:${mobile}`;
    const alreadySent = await authRedis.get(redisKey);

    if (alreadySent) {
      throw new Error("OTP_ALREADY_SENT");
    }

    await twilioClient.verify.v2
      .services(SERVICE_ID)
      .verifications.create({
        to: `+91${mobile}`,
        channel: "sms",
      });

    await authRedis.set(redisKey, "1", OTP_RESEND_TTL);
  },

  /* =====================
     LOGIN - VERIFY OTP
  ===================== */
  async verifyLoginOtp(mobile: string, otp: string) {
    const attemptKey = `otp:login:attempt:${mobile}`;
    const attempts = (await authRedis.incr(attemptKey)) || 1;

    if (attempts === 1) {
      await authRedis.expire(attemptKey, 300);
    }

    if (attempts > OTP_ATTEMPT_LIMIT) {
      throw new Error("TOO_MANY_ATTEMPTS");
    }

    const verification = await twilioClient.verify.v2
      .services(SERVICE_ID)
      .verificationChecks.create({
        to: `+91${mobile}`,
        code: otp,
      });

    if (verification.status !== "approved") {
      throw new Error("INVALID_OTP");
    }

    await authRedis.del(attemptKey);

    const user = await authRepository.findByMobile(mobile);
    if (!user) throw new Error("USER_NOT_FOUND");

    const payload: JwtPayload = {
      id: user.id,
      mobile: user.mobile,
    };

    return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
  },

  /* =====================
     TOKEN VALIDATION
  ===================== */
  validateToken(token: string) {
    return jwt.verify(token, JWT_SECRET);
  },
};
