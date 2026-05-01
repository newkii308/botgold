const axios = require("axios");

async function fetchFromGoldApi() {
  const apiKey = process.env.GOLD_API_KEY;
  if (!apiKey) throw new Error("GOLD_API_KEY is required");

  const response = await axios.get("https://www.goldapi.io/api/XAU/USD", {
    headers: { "x-access-token": apiKey },
    timeout: 10000,
  });

  return {
    price: response.data.price,
    currency: "USD",
    timestamp: new Date(response.data.timestamp * 1000),
    source: "Gold API",
  };
}

function fetchMock() {
  const base = 3300;
  const fluctuation = (Math.random() - 0.5) * 40;
  const price = Math.round((base + fluctuation) * 100) / 100;
  return {
    price,
    currency: "USD",
    timestamp: new Date(),
    source: "Mock (ข้อมูลจำลอง)",
  };
}

async function getGoldPrice() {
  const provider = (process.env.GOLD_API_PROVIDER || "mock").toLowerCase();
  if (provider === "goldapi") return await fetchFromGoldApi();
  return fetchMock();
}

module.exports = { getGoldPrice };
