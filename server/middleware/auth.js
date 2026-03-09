import prisma  from "../testPrisma.js";
import jwt from "jsonwebtoken";

export const isAuthenticated = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    console.log("Cookies received:", token);

    if (!token) {
      return res.status(404).json({
        success: false,
        message: "Login first",
      });
    }

    const decoded = jwt.verify(token, "Adilkhan");

    const user = await prisma.user.findUnique({
      where: { id: Number(decoded.id) },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    req.user = user;
    console.log("Authenticated user:", user);

    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};
