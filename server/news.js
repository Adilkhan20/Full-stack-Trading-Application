const api =
  "https://gnews.io/api/v4/search?q=Crypto&lang=en&max=15&apikey=405f39e7298a54268e52a3c82b295fbc";

export const fetchingDataNews = async () => {

  try {
    const response = await fetch(api);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Error fetching news data:", error);
   }

};
