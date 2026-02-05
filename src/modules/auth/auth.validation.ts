import { Request } from "express";

export const requireFields = (
  body: Record<string, any>,
  fields: string[]
) => {
  for (const field of fields) {
    if (!body[field]) {
      throw new Error(`${field.toUpperCase()}_REQUIRED`);
    }
  }
};

const isValidMobile = (mobile: string) =>
  /^[6-9]\d{9}$/.test(mobile);

export const registerOtpValidation = (req: Request) => {
  requireFields(req.body, ["mobile"]);
  if (!isValidMobile(req.body.mobile)) {
    throw new Error("INVALID_MOBILE");
  }
};

export const registerVerifyOtpValidation = (req: Request) => {
  requireFields(req.body, ["mobile", "otp"]);
  if (String(req.body.otp).length !== 6) {
    throw new Error("INVALID_OTP_LENGTH");
  }
};


