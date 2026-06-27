"use client";

import { useEffect, useState } from "react";
import StockChart from "../components/StockChart";

export default function Page() {
//const [reliancePrice, setReliancePrice] = useState("Loading...");
   const [search, setSearch] = useState("");
   const [stocks, setStocks] = useState([
  { symbol: "RELIANCE", price: "Loading...", change: "LIVE" },
  { symbol: "TCS", price: "Loading...", change: "LIVE" },
  { symbol: "INFY", price: "Loading...", change: "LIVE" },
  { symbol: "ICICI", price: "Loading...", change: "LIVE" },
  { symbol: "HDFCBANK", price: "Loading...", change: "LIVE" },
]);

  useEffect(() => {
  const symbols = [
    "RELIANCE.NSE",
    "TCS.NSE",
    "INFY.NSE",
    "ICICIBANK.NSE",
    "HDFCBANK.NSE",
  ];
  Promise.all(
    symbols.map((symbol) =>
      fetch(
        `https://api.twelvedata.com/price?symbol=${symbol}&apikey=${process.env.NEXT_PUBLIC_TWELVE_API_KEY}`
      ).then((res) => res.json())
    ))
   .then((results) => {
      setStocks([
        {
          symbol: "RELIANCE",
          price: results[0].price || "N/A",
          change: "LIVE",
        },
        {
          symbol: "TCS",
          price: results[1].price || "N/A",
          change: "LIVE",
        },
        {
          symbol: "INFY",
          price: results[2].price || "N/A",
          change: "LIVE",
        },
        {
          symbol: "ICICI",
          price: results[3].price || "N/A",
          change: "LIVE",
        },
        {
          symbol: "HDFCBANK",
          price: results[4].price || "N/A",
          change: "LIVE",
        },
      ]);
    })
    .catch(console.error);
}, []);

  // const data = [
  //   ["RELIANCE", `₹${reliancePrice}`, "LIVE"],
  //   ["TCS", "₹4120", "-0.4%"],
  //   ["INFY", "₹1790", "+1.2%"],
  //   ["ICICI", "₹1450", "+0.8%"],
  //   ["HDFCBANK", "₹1880", "+0.5%"],
  // ];
 

  return (
    <main className="min-h-screen bg-[#0B1220] text-white">
      <header className="h-16 border-b border-slate-800 px-6">
        <div className="flex h-full items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              Portfolio Analytics Dashboard
            </h1>

            <p className="text-xs text-slate-400">
              Real Time Stock Screener
            </p>
          </div>

         <input
  placeholder="Search Symbol..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="h-10 w-72 rounded-lg bg-[#111827] px-4 outline-none"
/>
        </div>
      </header>

      <div className="flex">
        <aside className="w-[340px] border-r border-slate-800 p-5">
          <div className="mb-6">
            <h2 className="text-lg font-bold">Filters</h2>

            <p className="text-sm text-slate-500">
              30+ Filters
            </p>
          </div>

          <div className="space-y-4">
            <select className="w-full rounded bg-[#111827] p-3">
              <option>Sector</option>
            </select>

            <input
              placeholder="Market Cap"
              className="w-full rounded bg-[#111827] p-3"
            />

            <input
              placeholder="P/E Ratio"
              className="w-full rounded bg-[#111827] p-3"
            />

            <input
              placeholder="RSI > 50"
              className="w-full rounded bg-[#111827] p-3"
            />

            <button className="w-full rounded bg-cyan-600 p-3 font-semibold">
              Apply
            </button>
          </div>

          <div className="mt-6 rounded-xl bg-[#111827] p-4">
            <p>Matching Stocks</p>

            <div className="mt-2 text-4xl font-bold">
              5000
            </div>
          </div>
        </aside>

        <section className="flex-1 p-6">
          <div className="grid grid-cols-4 gap-4">
            <div className="rounded-xl bg-[#111827] p-5">
              <div className="text-slate-400">
                Market Open
              </div>

              <div className="mt-3 text-3xl font-bold text-green-400">
                Open
              </div>
            </div>

<div className="rounded-xl bg-[#111827] p-5">
  <div className="text-slate-400">
    Live Feed
  </div>
  {/* <div className="mt-3 flex items-center justify-center text-2xl font-bold text-cyan-400">
    {reliancePrice === "Loading..."
      ? "Loading..."
      : `₹${reliancePrice}`}
  </div>   */}
</div>
            <div className="rounded-xl bg-[#111827] p-5">
              <div className="text-slate-500">
                Nifty Trend
              </div>

              <div className="mt-3 text-3xl font-bold">
                Bullish
              </div>
            </div>

            <div className="rounded-xl bg-[#111827] p-5">
              <div className="text-slate-400">
                Performance
              </div>

              <div className="mt-3 text-3xl font-bold text-green-400">
                +2.4%
              </div>
            </div>
          </div>

          <div className="mt-6 h-[280px] rounded-xl bg-[#111827] p-6">
            <h2 className="mb-5 text-xl font-bold">
              Live Stock Chart
            </h2>
            <StockChart/>
          </div> 
      <div className="h-[180px] rounded bg-[#0B1220] p-2">
          chart working
</div>
          <div className="mt-6 rounded-xl bg-[#111827] p-5">
            <h2 className="mb-4 text-xl font-bold">
              Stock Grid
            </h2>

            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="p-3 text-left">
                    Symbol
                  </th>

                  <th className="p-3">
                    Price
                  </th>

                  <th className="p-3">
                    Change
                  </th>
                </tr>
              </thead>

              
  <tbody>
  {stocks
    .filter((stock) =>
      stock.symbol
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .map((stock) => (
      <tr
        key={stock.symbol}
        className="border-b border-slate-800"
      >
        <td className="p-4">
          {stock.symbol}
        </td>

        <td className="text-center">
          ₹{stock.price}
        </td>

        <td className="text-center text-green-400">
          {stock.change}
        </td>
      </tr>
    ))}
</tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}