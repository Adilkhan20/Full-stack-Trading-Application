const fetchingData = async () => {
  const response = await fetch(
    `https://api.binance.com/api/v3/depth?symbol=BTCUSDT&limit=20`
  );
  const data = await response.json();
  console.log("Fetched Order Book Data:", data);
  const formattedBids = data.bids
    .slice(0, 10)
    .map(([price, quantity]) => ({
      price: parseFloat(price),
      quantity: parseFloat(quantity),
      total: parseFloat(price) * parseFloat(quantity),
    }))
    .sort((a, b) => b.price - a.price);
    console.log("Formatted Bids:", formattedBids);    
};

fetchingData();
