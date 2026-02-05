import { Request, Response } from "express";
import { authService } from "./auth.service";
import {
  registerOtpValidation,
  registerVerifyOtpValidation,
} from "./auth.validation";
import { STATUS } from "../../utils/status";

const authController = {
  sendRegisterOtp: async (req: Request, res: Response) => {
    try {
      registerOtpValidation(req);

      await authService.sendRegisterOtp(req.body.mobile);

      return res.status(200).json({
        success: true,
        message: "OTP sent successfully",
      });
    } catch (error: any) {
      console.error("AUTH ERROR 👉", error);

      return res.status(500).json({
        success: false,
        message: error?.message || "Internal Server Error",
      });
    }
  },

  verifyRegisterOtp: async (req: Request, res: Response) => {
    try {
      registerVerifyOtpValidation(req);

      const token = await authService.verifyRegisterOtp(
        req.body.mobile,
        req.body.otp
      );

      return res.status(201).json({
        success: true,
        data: { token },
        message: "Registration successful",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong",
        error,
      });
    }
  },

  sendLoginOtp: async (req: Request, res: Response) => {
    try {
      registerOtpValidation(req);

      await authService.sendLoginOtp(req.body.mobile);

      return res.status(200).json({
        success: true,
        message: "OTP sent successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong",
        error,
      });
    }
  },

  verifyLoginOtp: async (req: Request, res: Response) => {
    try {
      registerVerifyOtpValidation(req);

      const token = await authService.verifyLoginOtp(
        req.body.mobile,
        req.body.otp
      );

      return res.status(200).json({
        success: true,
        data: { token },
        message: "Login successful",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong",
        error,
      });
    }
  },

  validateToken: async (req: Request, res: Response) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token) throw new Error("TOKEN_REQUIRED");

      const payload = authService.validateToken(token);

      return res.status(200).json({
        success: true,
        data: payload,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong",
        error,
      });
    }
  },
};

export default authController;
