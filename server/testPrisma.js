import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

prisma
  .$connect()
  .then(() => console.log("Prisma connected to MySQL"))
  .catch((err) => console.error("Prisma connection error:", err));

export default prisma;

// import prisma from "../prismaClient.js";

export const getUserWallet = async (userId) => {
  const userWithWallet = await prisma.user.findUnique({
    where: { id: userId },
    include: { wallet: true }, // Wallet relation include kar li
  });

  if (!userWithWallet) return null; // User nahi mila

  return userWithWallet.wallet; // wallet object return karega
};
