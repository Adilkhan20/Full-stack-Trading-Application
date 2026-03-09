import { fetchCoin, fetchCryptoData } from "../controller/cryptoController.js";

import express from "express";
const Cryptorouter = express.Router();

Cryptorouter.get("/getCoinsData", fetchCryptoData);

Cryptorouter.get("/:id", fetchCoin);

export default Cryptorouter;
