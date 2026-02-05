import { prisma } from "../../database/prisma";

export const authRepository = {
  findByMobile(mobile: string) {
    return prisma.user.findUnique({
      where: { mobile },
    });
  },

  createUser(mobile: string) {
    return prisma.user.create({
      data: { mobile },
    });
  },

 
};
