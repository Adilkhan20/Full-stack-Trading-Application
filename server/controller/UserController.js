import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { sendCookie } from "../utils/features.js";
import path from "path";
import fs, { renameSync } from "fs";
import { getUserWallet } from "../testPrisma.js";
import { sendBalanceUpdate } from "../websocket/walletSocket.js";
const prisma = new PrismaClient();

// export const register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     const existingUser = await prisma.user.findUnique({
//       where: { email },
//     });

//     if (existingUser) {
//       return res.json({ success: false, message: "User already registered" });
//     }
//     console.log(name, email, password);
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = await prisma.user.create({
//       data: {
//         name,
//         email,
//         password: hashedPassword,
//         role: "user",
//       },
//     });

//     sendCookie(newUser, res, "You are registered successfully!");
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Registration failed", error });
//   }
// };

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.json({ success: false, message: "User already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "user",
        wallet: {
          create: {
            usdtBalance: 1000, // 👈 yahan 1000 set kar rahe hain
          },
        },
      },
      include: {
        wallet: true, // optional (response me wallet dekhne ke liye)
      },
    });

    sendCookie(newUser, res, "You are registered successfully!");
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Registration failed", error });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body.form;
    console.log("Login attempt for email:", email);
    console.log("Password received:", password);
    const user = await prisma.user.findUnique({
      where: { email },
    });
    console.log(user);
    if (!user) {
      return res.json({ message: "First you need to register yourself" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password match result:", isMatch);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Your email or password is incorrect",
      });
    }
    //yeh logic men ny user ky wallet ko fetch krny ky liye likha hy
    const GetUser = await getUserWallet(user.id);
    console.log("Fetched user wallet:", GetUser);

    console.log("User wallet data:", GetUser.usdtBalance);

    setInterval(() => {
      sendBalanceUpdate(user.id, GetUser.usdtBalance);
    }, 3000);

    // sendBalanceUpdate(user.id, GetUser.usdtBalance); // Real-time balance update bhejna
    sendCookie(user, res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login failed", error });
  }
};

export const getMyProfile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to get profile", error });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res.status(500).json({ message: "Logout failed", error });
  }
};

export const ImageUpload = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("userId in ImageUpload:", userId);
    console.log("imageUrl working");

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    const uploadFolder = path.join("uploads");
    const fileName = `${Date.now()}-${req.file.originalname}`;
    const finalPath = path.join(uploadFolder, fileName);
    console.log("Final path:", finalPath);
    renameSync(req.file.path, finalPath);

    console.log("image url is the ", finalPath);

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        avatar: finalPath,
      },
    });
    console.log("updated user:", updatedUser);
    return res.status(200).json({
      success: true,
      message: "Image uploaded successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.log("Error during image upload:", error);
    return res.status(500).json({
      message: "Image upload failed",
      error: error.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const userId = Number(req.params.id);
    await prisma.user.delete({
      where: { id: userId },
    });
    res
      .status(200)
      .json({ success: true, message: "User deleted successfully" });
    console.log("Deleting user with ID:", userId);
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Failed to delete user", error });
  }
};
