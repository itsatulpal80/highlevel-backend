import { Router } from "express";
import authController from "./auth.controller";

const router = Router();

router.post("/register/otp", authController.sendRegisterOtp);
router.post("/register/verify", authController.verifyRegisterOtp);

router.post("/login/otp", authController.sendLoginOtp);
router.post("/login/verify", authController.verifyLoginOtp);

router.get("/validate-token", authController.validateToken);


export default router;
