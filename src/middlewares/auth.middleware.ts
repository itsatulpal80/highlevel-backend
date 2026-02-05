import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload as JwtPayloadType } from "jsonwebtoken";
import { STATUS } from "../utils/status";
import { logger } from "../utils/logger";
import { JwtPayload } from "../modules/auth/auth.types";

const JWT_SECRET = process.env.JWT_SECRET || "secret_key";

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const logPrefix = "authMiddleware";

  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(STATUS.UNAUTHORIZED).json({
        success: false,
        message: "Authorization token missing",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload &
      JwtPayloadType;

    // 🔑 attach user to request
    req.user = decoded;

    logger.info(
      `${logPrefix} :: token verified for userId=${decoded.id}, role=${decoded.role}`
    );

    next();
  } catch (error: any) {
    logger.error(`${logPrefix} :: invalid token`);

    return res.status(STATUS.UNAUTHORIZED).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};
