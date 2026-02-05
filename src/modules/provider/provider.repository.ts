import { prisma } from "../../database/prisma";
import {
  CreateProviderInput,
  UpdateProviderInput,
} from "./provider.types";

export const providerRepository = {
  findByUserId(userId: number) {
  return prisma.provider.findUnique({
    where: { userId },
    include: {
      user: {
        select: {
          id: true,
          mobile: true,
        },
      },
      documents: true, 
    },
  });
},

  create(userId: number, data: CreateProviderInput) {
    return prisma.provider.create({
      data: {
        userId,
        ...data,
      },
    });
  },

 update(userId: number, data: Partial<UpdateProviderInput>) {
  return prisma.provider.update({
    where: { userId },
    data,
  });
},

  submit(userId: number) {
    return prisma.provider.update({
      where: { userId },
      data: {
        status: "UNDER_REVIEW",
      },
    });
  },

  upsertDocument(
    providerId: number,
    data: {
      type: "AADHAAR" | "PAN" | "LICENSE";
      fileUrl: string;
    }
  ) {
    return prisma.providerDocument.upsert({
      where: {
        providerId_type: {
          providerId,
          type: data.type,
        },
      },
      update: {
        fileUrl: data.fileUrl,
        status: "UPLOADED",
      },
      create: {
        providerId,
        type: data.type,
        fileUrl: data.fileUrl,
      },
    });
  },
};
 