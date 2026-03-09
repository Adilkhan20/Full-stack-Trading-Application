import express from "express";
import { isAuthenticated } from "../middleware/auth.js";
import multer from "multer";

import {
  login,
  logout,
  getMyProfile,
  register,
  ImageUpload,
} from "../controller/UserController.js";
const upload = multer({ dest: "uploads/" });
const UserRouter = express.Router();

UserRouter.post("/register", register);
UserRouter.post("/login", login);
UserRouter.get("/logout", isAuthenticated, logout);
UserRouter.post("/GetUserDetail/:id", isAuthenticated, getMyProfile);
UserRouter.post(
  "/uploadprofileimage",
  isAuthenticated,
  upload.single("image"),
  ImageUpload
);

export default UserRouter;

