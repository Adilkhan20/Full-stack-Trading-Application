import axios from "axios";


export const getCoinData = async (coinId) => {
  const url = `https://api.coingecko.com/api/v3/coins/markets`;
  const params = {
    vs_currency: "usd",
    ids: coinId,
    sparkline: true,
    price_change_percentage: "1h,24h,7d",
  };

  const response = await axios.get(url, { params });
  return response.data[0];
};
