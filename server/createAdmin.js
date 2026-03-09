import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

(async () => {
  try {
    const userExisted = await prisma.user.findUnique({
      where: {
        email: "admin@gmail.com",
      },
    });

    if (userExisted) {
      console.log("User is already created");
      return;
    }

    const hash = await bcrypt.hash("AdilKhan2299", 10);

    await prisma.user.create({
      data: {
        name: "adilKhan",
        email: "admin@gmail.com",
        password: "admin",
        role: "admin",
      },
    });

    console.log("Admin user created successfully ✅");
  } catch (error) {
    console.log("Error:", error);
  } finally {
    await prisma.$disconnect();
  }
})();
