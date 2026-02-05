import { providerRepository } from "./provider.repository";
import { CreateProviderInput , UpdateProviderInput } from "./provider.types";
import { Prisma } from "@prisma/client";

export const providerService = {
  async createProvider(userId: number, data: CreateProviderInput) {
    const exists = await providerRepository.findByUserId(userId);
    if (exists) throw new Error("PROVIDER_ALREADY_EXISTS");

    return providerRepository.create(userId, data);
  },

  async getMyProfile(userId: number) {
    const provider = await providerRepository.findByUserId(userId);
    if (!provider) throw new Error("PROVIDER_NOT_FOUND");

    return provider;
  },

  async updateMyProfile(userId: number, data: Partial<UpdateProviderInput>) {
  // only update, no return
  await providerRepository.update(userId, data);
},

  async uploadDocument(
    userId: number,
    data: { type: "AADHAAR" | "PAN" | "LICENSE"; fileUrl: string }
  ) {
    const provider = await providerRepository.findByUserId(userId);
    if (!provider) throw new Error("PROVIDER_NOT_FOUND");

    return providerRepository.upsertDocument(provider.id, data);
  },

  async submitForVerification(userId: number) {
  const provider = await providerRepository.findByUserId(userId);

  if (!provider) {
    throw new Error("PROVIDER_NOT_FOUND");
  }

  if (!provider.documents || provider.documents.length === 0) {
    throw new Error("MISSING_DOCUMENTS: upload at least one document");
  }

  return providerRepository.submit(userId);
},
};
