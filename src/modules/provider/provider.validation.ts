import { Request } from "express";
import { requireFields } from "../auth/auth.validation";

export const createProviderValidation = (req: Request) => {
  requireFields(req.body, [
    "businessName",
    "serviceCategory",
    "yearsOfExperience",
    "address",
  ]);
};
