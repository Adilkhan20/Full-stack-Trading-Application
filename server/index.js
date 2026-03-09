import { Server } from "socket.io";
import http from "http";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { cryptoSocket } from "./websocket/cryptoSocket.js";
import UserRouter from "./routes/UserRouter.js";
import adminRouter from "./routes/admin.js";
import dotenv from "dotenv";
import Cryptorouter from "./routes/cryptoRoute.js";
import prisma from "./testPrisma.js";
import { NewSocket } from "./NewSocket.js";
import { walletSocket } from "./websocket/walletSocket.js";
import TradeRoutes from "./routes/TradeRoutes.js";

dotenv.config();

const app = express();
const port = 3000;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));
app.use("/api/admin", adminRouter);
app.use("/api/user", UserRouter);
app.use("/api/trading", Cryptorouter);
app.use("/api/trade", TradeRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running fine");
});
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});
cryptoSocket(io);
NewSocket(io);
walletSocket(io);

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
