import { fetchingDataNews } from "./news.js";
export const NewSocket = async (io) => {
  setInterval(async () => {
    try {
      const dataNews = await fetchingDataNews();

      console.log("Fetched News Data:", dataNews);

      io.emit("breaking-news", dataNews);
    } catch (error) {
      console.log("News fetch error:", error);
    }
  }, 100000);

  io.on("connection", (socket) => {
    console.log("NewSocket: Client connected:", socket.id);
  });
};

