import { fetchCryptoData, fetchCoin } from "../controller/cryptoController.js";
import { getCoinData } from "../services/cryptoService.js";

 export const cryptoSocket = (io) => {
  let globalInterval = null;
  let cachedCryptoData = null;

  const startGlobalInterval = () => {
    if (!globalInterval) {
      globalInterval = setInterval(async () => {
        try {
          console.log("Fetching crypto data for all clients...");
          const result = await fetchCryptoData();
          cachedCryptoData = result;
          io.emit("crypto-data", result);
        } catch (error) {
          console.error("Error fetching crypto data:", error.message);
        }
      }, 60000);
    }
  };

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    startGlobalInterval();
    if (cachedCryptoData) {
      socket.emit("crypto-data", cachedCryptoData);
    }
    const clientIntervals = new Map();

    socket.on("get-coin-data", async (coinId) => {
      console.log("User subscribed to:", coinId);
      if (clientIntervals.has(coinId)) {
        clearInterval(clientIntervals.get(coinId));
      }
      try {
        const initialData = await getCoinData(coinId);
        console.log("Sending initial data for", coinId, ":", initialData);

        socket.emit("coin-update", initialData);
      } catch (error) {
        console.error(
          `Error fetching initial data for ${coinId}:`,
          error.message
        );
      }
      const interval = setInterval(async () => {
        try {
          const data = await getCoinData(coinId);
          socket.emit("coin-update", data);
        } catch (error) {
          console.error(`Error updating ${coinId}:`, error.message);
        }
      }, 60000);
      clientIntervals.set(coinId, interval);
    });

    socket.on("unsubscribe-coin", (coinId) => {
      console.log("User unsubscribed from:", coinId);
      if (clientIntervals.has(coinId)) {
        clearInterval(clientIntervals.get(coinId));
        clientIntervals.delete(coinId);
      }
    });
    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);

      clientIntervals.forEach((interval, coinId) => {
        clearInterval(interval);
        console.log(`Cleared interval for coin: ${coinId}`);
      });
      clientIntervals.clear();
    });
  });
  process.on("SIGTERM", () => {
    if (globalInterval) {
      clearInterval(globalInterval);
      console.log("Cleared global interval");
    }
  });
};



