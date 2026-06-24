"use client";

import { useEffect, useRef, useState } from "react";

const NIFTY_PREV_CLOSE = 23168.7;
const NIFTY_BASE = 23456.8;
// Rolling window of recent prices for the live sparkline (max 15 points)
const INITIAL_PRICES = [
  23380, 23395, 23390, 23410, 23405, 23420, 23412, 23430, 23422, 23445, 23438, 23456.8,
];

export default function LiveDashboard() {
  const [niftyPrice, setNiftyPrice] = useState(NIFTY_BASE);
  const [priceTrend, setPriceTrend] = useState<"up" | "down" | "neutral">("neutral");
  const [portfolioValue, setPortfolioValue] = useState(4567890);
  const [chartPrices, setChartPrices] = useState<number[]>(INITIAL_PRICES);

  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.49) * 12; // Slight upward bias

      setPriceTrend(change > 0 ? "up" : "down");

      // Reset the momentary flash highlight after a short delay
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setPriceTrend("neutral"), 600);

      setNiftyPrice((prevPrice) => {
        const nextPrice = prevPrice + change;
        setChartPrices((prevHistory) => {
          const newHistory = [...prevHistory, nextPrice];
          if (newHistory.length > 15) newHistory.shift();
          return newHistory;
        });
        return nextPrice;
      });

      // Synchronize portfolio value fluctuations
      setPortfolioValue((prevVal) => {
        const pctChange = (change / NIFTY_BASE) * 0.5;
        return prevVal * (1 + pctChange);
      });
    }, 2000);

    return () => {
      clearInterval(interval);
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const getChartPaths = () => {
    if (chartPrices.length === 0) {
      return { linePath: "", areaPath: "", lastCoord: { x: 360, y: 70 } };
    }

    const width = 360;
    const height = 140;

    const minP = Math.min(...chartPrices);
    const maxP = Math.max(...chartPrices);
    const range = maxP - minP || 1;

    const coords = chartPrices.map((price, idx) => {
      const x = (idx / (chartPrices.length - 1)) * width;
      const y = height - 15 - ((price - minP) / range) * (height - 30);
      return { x, y };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ");
    const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
    const lastCoord = coords[coords.length - 1];

    return { linePath, areaPath, lastCoord };
  };

  const { linePath, areaPath, lastCoord } = getChartPaths();

  const niftyChangeAbs = niftyPrice - NIFTY_PREV_CLOSE;
  const niftyChangePct = (niftyChangeAbs / NIFTY_PREV_CLOSE) * 100;

  return (
    <div className="w-full bg-brand-blue-light/50 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-teal via-brand-gold to-brand-teal" />

      {/* Dashboard Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
          RAJSONS TERMINAL v4.0
        </span>
      </div>

      {/* Dashboard Metrics */}
      <div className="grid grid-cols-2 gap-4 pt-4">
        {/* Nifty 50 box with momentary flash styling */}
        <div
          className={`transition-all duration-300 p-3.5 rounded-xl border ${
            priceTrend === "up"
              ? "bg-emerald-950/20 border-emerald-500/30 shadow-lg shadow-emerald-500/5"
              : priceTrend === "down"
              ? "bg-red-950/20 border-red-500/30 shadow-lg shadow-red-500/5"
              : "bg-brand-blue-dark/50 border-white/5"
          }`}
        >
          <span className="text-[10px] text-slate-400 font-bold block uppercase">NIFTY 50</span>
          <span
            className={`text-lg font-extrabold font-mono transition-all duration-300 ${
              priceTrend === "up"
                ? "text-emerald-300 scale-[1.02]"
                : priceTrend === "down"
                ? "text-red-400 scale-[1.02]"
                : "text-emerald-400"
            }`}
          >
            {niftyPrice.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
          <span
            className={`text-[10px] font-semibold block mt-0.5 transition-all duration-300 ${
              niftyChangeAbs >= 0 ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {niftyChangePct >= 0 ? "+" : ""}
            {niftyChangePct.toFixed(2)}% ({niftyChangeAbs >= 0 ? "+" : ""}
            {niftyChangeAbs.toFixed(2)})
          </span>
        </div>

        {/* Portfolio box with momentary flash styling */}
        <div
          className={`transition-all duration-300 p-3.5 rounded-xl border ${
            priceTrend === "up"
              ? "bg-emerald-950/20 border-emerald-500/20"
              : priceTrend === "down"
              ? "bg-red-950/20 border-red-500/20"
              : "bg-brand-blue-dark/50 border-white/5"
          }`}
        >
          <span className="text-[10px] text-slate-400 font-bold block uppercase">PORTFOLIO</span>
          <span className="text-lg font-extrabold text-white font-mono block">
            ₹{Math.round(portfolioValue).toLocaleString("en-IN")}
          </span>
          <span className="text-[10px] text-brand-gold font-semibold block mt-0.5">
            Gold Tier Advisory
          </span>
        </div>
      </div>

      {/* Vector Stock Chart Mock */}
      <div className="pt-6">
        <span className="text-[10px] text-slate-400 font-bold block uppercase mb-2">
          Sample Equity Trend
        </span>
        <div className="h-44 w-full flex items-end justify-between relative bg-brand-blue-dark/80 rounded-xl p-3 border border-white/5">
          {/* SVG Line Chart with viewBox for scaling */}
          <svg
            className="absolute inset-0 w-full h-full p-3 overflow-visible"
            viewBox="0 0 360 140"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d9488" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Grid Lines */}
            <line x1="0" y1="20%" x2="100%" y2="20%" stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />
            <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />
            <line x1="0" y1="80%" x2="100%" y2="80%" stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />

            {areaPath && (
              <path d={areaPath} fill="url(#chart-grad)" className="transition-all duration-500" />
            )}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="#14b8a6"
                strokeWidth="3"
                className="transition-all duration-500"
              />
            )}
            <circle
              cx={lastCoord.x}
              cy={lastCoord.y}
              r="5"
              fill={priceTrend === "up" ? "#10b981" : priceTrend === "down" ? "#ef4444" : "#14b8a6"}
              stroke="#fff"
              strokeWidth="2"
              className="transition-all duration-500"
            />
          </svg>

          <div className="absolute top-2 left-6 bg-brand-teal/20 border border-brand-teal/40 text-[9px] text-brand-teal-light font-bold px-2 py-0.5 rounded">
            Bullish Trend
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] text-slate-400 pt-4 border-t border-white/5 mt-4">
        <span className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Illustrative demo &mdash; not live market data
        </span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> For illustration only
        </span>
      </div>
    </div>
  );
}
