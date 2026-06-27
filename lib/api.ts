export async function getStockPrice(symbol: string) {
  const res = await fetch(
    `https://api.twelvedata.com/price?symbol=${symbol}.NSE&apikey=${process.env.TWELVE_DATA_API_KEY}`
  );

  return res.json();
}