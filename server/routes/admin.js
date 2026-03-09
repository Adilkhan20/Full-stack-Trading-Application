import { isAuthenticated } from "../middleware/auth.js";
import { isAdmin } from "../middleware/verifyAdmin.js";
import { getAllUser } from "../controller/adminController.js";
import express from "express";
import { deleteUser } from "../controller/UserController.js";

const adminRouter = express.Router();

adminRouter.get("/getAlluser", isAuthenticated, isAdmin, getAllUser);
adminRouter.delete("/deleteUser/:id", isAuthenticated, isAdmin, deleteUser);

export default adminRouter;
