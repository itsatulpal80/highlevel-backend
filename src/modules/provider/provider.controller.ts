import { Response } from "express";
import { providerService } from "./provider.service";
import { createProviderValidation } from "./provider.validation";
import { AuthRequest } from "../../middlewares/auth.middleware";
import { uploadToCloudinary } from "../../utils/uploadToCloudinary";

const providerController = {
  /* =========================
     CREATE PROVIDER PROFILE
  ========================== */
  createProvider: async (req: AuthRequest, res: Response) => {
    try {
      console.log("\n➡️ [CREATE PROVIDER] API HIT");

      createProviderValidation(req);

      const userId = req.user?.id;
      console.log("👤 User ID:", userId);

      if (!userId) {
        console.log("❌ Unauthorized: userId missing");
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      let photoUrl: string | undefined;

      if (req.file) {
        const uploaded = await uploadToCloudinary(
          req.file,
          "providers/profile"
        );

        photoUrl = uploaded.secure_url; // ✅ CLOUDINARY URL
      } else {
        console.log("⚠️ No profile image uploaded");
      }

      const payload = {
        ...req.body,
        yearsOfExperience: Number(req.body.yearsOfExperience),
        photoUrl,
      };

      console.log("📦 Provider payload:", payload);

      const provider = await providerService.createProvider(userId, payload);

      console.log("✅ Provider created successfully:", {
        providerId: provider.id,
        photoUrl: provider.photoUrl,
      });

      return res.status(201).json({
        success: true,
        data: provider,
      });
    } catch (error: any) {
      console.log("❌ CREATE PROVIDER ERROR:", error);
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  /* =========================
     GET MY PROFILE
  ========================== */
  getMyProfile: async (req: AuthRequest, res: Response) => {
    try {
      console.log("\n➡️ [GET MY PROFILE] API HIT");

      const userId = req.user?.id;
      console.log("👤 User ID:", userId);

      if (!userId) {
        console.log("❌ Unauthorized: userId missing");
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      console.log("➡️ Calling providerService.getMyProfile...");
      const profile = await providerService.getMyProfile(userId);
      console.log("⬅️ Service returned profile:", profile);

      if (!profile) {
        console.log("⚠️ No profile found for userId:", userId);
      }

      if (profile?.photoUrl) {
        console.log("🖼 photoUrl found:", profile.photoUrl);
      } else {
        console.log("⚠️ photoUrl NOT FOUND in profile");
      }

      console.log("📤 Sending profile response to frontend");

      return res.json({
        success: true,
        data: profile,
      });
    } catch (error) {
      console.log("❌ GET PROFILE ERROR:", error);
      return res.status(500).json({
        success: false,
        message: "Something went wrong",
        error,
      });
    }
  },

  /* =========================
     UPDATE MY PROFILE
  ========================== */
  updateMyProfile: async (req: AuthRequest, res: Response) => {
    try {
      console.log("[UPDATE MY PROFILE] API HIT");

      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      let photoUrl: string | undefined;

      // ✅ IMAGE HANDLE
      if (req.file) {
        const uploaded = await uploadToCloudinary(
          req.file,
          "providers/profile"
        );

        photoUrl = uploaded.secure_url;
      }

      // ✅ BUILD UPDATE PAYLOAD
      const payload = {
        businessName: req.body.businessName,
        serviceCategory: req.body.serviceCategory,
        yearsOfExperience: req.body.yearsOfExperience
          ? Number(req.body.yearsOfExperience)
          : undefined,
        address: req.body.address,
        bio: req.body.bio,
        ...(photoUrl ? { photoUrl } : {}),
      };

      console.log("Update payload:", payload);

      // ✅ UPDATE ONLY
      await providerService.updateMyProfile(userId, payload);

      // 🔥 IMPORTANT: RE-FETCH FRESH PROFILE
      const freshProfile = await providerService.getMyProfile(userId);

      return res.status(200).json({
        success: true,
        data: freshProfile,
      });
    } catch (error) {
      console.log("UPDATE PROFILE ERROR:", error);
      return res.status(500).json({
        success: false,
        message: "Something went wrong",
      });
    }
  },

  /* =========================
     UPLOAD DOCUMENT
  ========================== */
  uploadDocument: async (req: AuthRequest, res: Response) => {
    try {
      console.log("\n➡️ [UPLOAD DOCUMENT] API HIT");

      const userId = req.user?.id;
      console.log("👤 User ID:", userId);

      if (!userId) {
        console.log("❌ Unauthorized");
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const { type } = req.body;
      const file = req.file;

      console.log("📄 Document type:", type);
      console.log("📎 File info:", file?.filename);

      if (!type || !file) {
        console.log("❌ Missing document type or file");
        return res.status(400).json({
          success: false,
          message: "DOCUMENT_TYPE_AND_FILE_REQUIRED",
        });
      }

      const uploaded = await uploadToCloudinary(
        file,
        `providers/documents/${type}`
      );

      const fileUrl = uploaded.secure_url;

      console.log("💾 Saving document URL:", fileUrl);

      const doc = await providerService.uploadDocument(userId, {
        type,
        fileUrl,
      });

      console.log("✅ Document uploaded:", doc.id);

      return res.status(201).json({
        success: true,
        data: doc,
      });
    } catch (error) {
      console.log("❌ UPLOAD DOCUMENT ERROR:", error);
      return res.status(500).json({
        success: false,
        message: "Something went wrong",
        error,
      });
    }
  },

  /* =========================
     SUBMIT FOR VERIFICATION
  ========================== */
  submitForVerification: async (req: AuthRequest, res: Response) => {
    try {
      console.log("\n➡️ [SUBMIT FOR VERIFICATION] API HIT");

      const userId = req.user?.id;
      console.log("👤 User ID:", userId);

      if (!userId) {
        console.log("❌ Unauthorized");
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const provider = await providerService.submitForVerification(userId);

      console.log("🔄 Provider status changed to:", provider.status);

      return res.status(200).json({
        success: true,
        message: "Profile submitted for verification",
        data: {
          status: provider.status,
        },
      });
    } catch (error: any) {
      console.log("❌ SUBMIT VERIFICATION ERROR:", error);
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },
};

export default providerController;
