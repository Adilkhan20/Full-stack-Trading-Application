

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllUser = async (req, res) => {
  try {
    const users = await prisma.user.findMany();

    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch users",
      error,
    });
  }
};
