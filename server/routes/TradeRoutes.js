import express from "express";
import { executeTrade } from "../controller/TradeController.js";

const TradeRoutes = express.Router();

TradeRoutes.post("/execute", executeTrade);

export default TradeRoutes;
