import axios from "axios";
import { getCoinData } from "../services/cryptoService.js";


  export const fetchCoin = async (req, res) => {

  try {
    const { id } = req.params;

    const data = await getCoinData(id);

    if (!data) {
      return res.status(404).json({ message: "Coin not found" });
    }

    res.status(200).json({
      success: true,
      coin: data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
export const fetchCryptoData = async () => {
  try {
    console.log("Fetching crypto data...");
    const url =
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=1h,24h,7d";

    const response = await axios.get(url);
    console.log(response);

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Crypto Fetch Error:", error.message);

    return {
      success: false,
      error: error.message,
    };
  }}
