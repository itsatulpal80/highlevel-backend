import { Router } from "express";
import providerController from "./provider.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { upload } from "../../config/multer";

const router = Router();

// Create provider profile (after OTP login)

router.post(
  "/",
  authMiddleware,
  upload.single("photo"), // 👈 FRONTEND KEY SAME
  providerController.createProvider
);


// Get my profile
router.get("/me",authMiddleware,providerController.getMyProfile);

// Update my profile
router.put("/me",authMiddleware,upload.single("photo"),providerController.updateMyProfile);


// Upload documents (next step)
router.post("/me/documents",authMiddleware,upload.single("file"),providerController.uploadDocument);

// Submit for verification
router.post("/me/submit",authMiddleware,providerController.submitForVerification);

export default router;
