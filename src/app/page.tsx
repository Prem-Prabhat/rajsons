"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  Globe,
  Laptop,
  LineChart,
  ShieldCheck,
  Star,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Users2,
  Wallet
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  // Nifty 50 states
  const [niftyPrice, setNiftyPrice] = useState(23456.80);
  const [priceTrend, setPriceTrend] = useState<'up' | 'down' | 'neutral'>('neutral');
  const niftyPrevClose = 23168.70;

  // Portfolio states
  const [portfolioValue, setPortfolioValue] = useState(4567890);

  // Sparkline chart data (15 prices for rolling live view)
  const [chartPrices, setChartPrices] = useState<number[]>([
    23380, 23395, 23390, 23410, 23405, 23420, 23412, 23430, 23422, 23445, 23438, 23456.80
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.49) * 12; // Slight upward bias
      
      setNiftyPrice((prevPrice) => {
        const nextPrice = prevPrice + change;
        
        setPriceTrend(change > 0 ? 'up' : 'down');
        
        const resetTimeout = setTimeout(() => {
          setPriceTrend('neutral');
        }, 600);

        setChartPrices((prevHistory) => {
          const newHistory = [...prevHistory, nextPrice];
          if (newHistory.length > 15) {
            newHistory.shift();
          }
          return newHistory;
        });

        return nextPrice;
      });

      // Synchronize portfolio value fluctuations
      setPortfolioValue((prevVal) => {
        const pctChange = (change / 23456.80) * 0.5;
        return prevVal * (1 + pctChange);
      });

    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getChartPaths = () => {
    if (chartPrices.length === 0) return { linePath: "", areaPath: "", lastCoord: { x: 360, y: 70 } };
    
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
    
    const linePath = coords.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
    const lastCoord = coords[coords.length - 1];
    
    return { linePath, areaPath, lastCoord };
  };

  const { linePath, areaPath, lastCoord } = getChartPaths();

  const niftyChangeAbs = niftyPrice - niftyPrevClose;
  const niftyChangePct = (niftyChangeAbs / niftyPrevClose) * 100;

  const trustMetrics = [
    { icon: Calendar, title: "Established", value: "1995", desc: "Over 30 years of trust" },
    { icon: ShieldCheck, title: "Compliance Status", value: "SEBI Registered", desc: "Strict adherence to rules" },
    { icon: Award, title: "Exchange Membership", value: "NSE Member", desc: "Direct trading access" },
    { icon: Users, title: "Experience", value: "25+ Years", desc: "Navigating market cycles" },
    { icon: Users2, title: "Clients Served", value: "Thousands", desc: "Satisfied Indian investors" },
  ];

  const services = [
    {
      icon: Briefcase,
      title: "Wealth Management",
      desc: "Customized portfolio structures and asset allocation strategies aligned to your long-term wealth creation goals.",
    },
    {
      icon: LineChart,
      title: "Online Trading",
      desc: "High-speed, multi-platform trading terminal supporting Equity, Derivatives (F&O), Commodities, and Currency.",
    },
    {
      icon: Users,
      title: "Retail Broking",
      desc: "Personalized assistance, margin financing, and advisory support for retail market participants.",
    },
    {
      icon: Globe,
      title: "Institutional Broking",
      desc: "Comprehensive research support, large block execution, and corporate access for institutional desks.",
    },
    {
      icon: UserCheck,
      title: "Offline Trading",
      desc: "Dedicated dealers, telephone ordering, and branch relationship managers for personalized execution support.",
    },
    {
      icon: TrendingUp,
      title: "IPO Investments",
      desc: "Streamlined, paperless application support to apply for upcoming high-potential Initial Public Offerings.",
    },
  ];

  const whyChooseUs = [
    {
      icon: ShieldCheck,
      title: "Trusted Since 1995",
      desc: "A rich legacy of navigating Indian financial markets across decades of bull and bear cycles with integrity.",
    },
    {
      icon: LineChart,
      title: "Expert Research Team",
      desc: "Deep technical studies, fundamental company reports, and macro-economic research to back your decisions.",
    },
    {
      icon: UserCheck,
      title: "Personalized Advisory",
      desc: "No one-size-fits-all. Get custom-tailored investment options built for your target risk profile.",
    },
    {
      icon: Laptop,
      title: "Multi-Platform Trading",
      desc: "Trade from anywhere via advanced desktop software, responsive web portals, or fast mobile applications.",
    },
  ];

  const journeySteps = [
    {
      step: "01",
      icon: UserPlus,
      title: "Open Account",
      desc: "Complete your paperless e-KYC online in under 10 minutes with Aadhar-linked signature.",
    },
    {
      step: "02",
      icon: Wallet,
      title: "Fund Account",
      desc: "Securely link your bank account and transfer investment capital instantly via UPI or Net Banking.",
    },
    {
      step: "03",
      icon: LineChart,
      title: "Start Investing",
      desc: "Access equities, derivatives, IPOs, or customized portfolios based on research recommendations.",
    },
    {
      step: "04",
      icon: TrendingUp,
      title: "Track Growth",
      desc: "Monitor your holdings with real-time portfolio dashboards, heatmaps, and consolidated reports.",
    },
  ];

  const testimonials = [
    {
      name: "Sanjay Sharma",
      role: "HNI Client, New Delhi",
      quote: "Rajsons Securities has managed my family portfolio since 2012. Their research-driven approach and personal attention sets them apart from discount brokers. They focus on wealth preservation and steady growth.",
      rating: 5,
    },
    {
      name: "Priyanjali Gupta",
      role: "Active Trader, Gurugram",
      quote: "The speed of their online trading portal combined with direct call-and-trade relationship desk is fantastic. Offline trading support is a huge savior during high-volatility market events.",
      rating: 5,
    },
    {
      name: "Ramanathan Iyer",
      role: "Retired Corporate executive, Mumbai",
      quote: "As a senior citizen seeking steady retirement cash flows, their wealth managers structured my debt and equity mix beautifully. Transparency is 100%, and compliance is rock solid.",
      rating: 5,
    },
  ];

  return (
    <div className="bg-gradient-financial min-h-screen text-slate-800">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-36 bg-brand-blue text-white">
        {/* Background blobs */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-teal/10 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/10 w-[500px] h-[500px] bg-brand-gold/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider text-brand-gold"
              >
                <ShieldCheck className="w-4 h-4 text-brand-teal" />
                Member - National Stock Exchange of India Limited
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight"
              >
                Invest Smarter.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-gold">
                  Grow Wealth Confidently.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                We make your money grow with evolving technology and long-lasting relationship.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <Link
                  href="https://kyc.rajsons.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center bg-brand-teal hover:bg-brand-teal-light text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-brand-teal/20 transition-all duration-200 hover:-translate-y-0.5"
                >
                  Get Started
                </Link>
                <a
                  href="#"
                  data-zyncro-popup=""
                  data-zyncro-url="zyncro.in/rajsons/quick-meeting"
                  data-zyncro-color="#7c3aed"
                  data-zyncro-text="Talk To Advisor"
                  className="w-full sm:w-auto text-center bg-transparent border border-white/30 hover:border-white hover:bg-white/5 text-white font-bold px-8 py-4 rounded-full transition-all duration-200 cursor-pointer"
                >
                  Talk To Advisor
                </a>
              </motion.div>
            </div>

            {/* Hero Right Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              {/* Premium Dashboard Graphic Mockup using SVG & CSS */}
              <div className="w-full bg-brand-blue-light/50 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-teal via-brand-gold to-brand-teal" />
                
                {/* Dashboard Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">RAJSONS TERMINAL v4.0</span>
                </div>

                {/* Dashboard Metrics */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  {/* Nifty 50 box with momentary flash styling */}
                  <div className={`transition-all duration-300 p-3.5 rounded-xl border ${
                    priceTrend === 'up'
                      ? 'bg-emerald-950/20 border-emerald-500/30 shadow-lg shadow-emerald-500/5'
                      : priceTrend === 'down'
                      ? 'bg-red-950/20 border-red-500/30 shadow-lg shadow-red-500/5'
                      : 'bg-brand-blue-dark/50 border-white/5'
                  }`}>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase">NIFTY 50</span>
                    <span className={`text-lg font-extrabold font-mono transition-all duration-300 ${
                      priceTrend === 'up'
                        ? 'text-emerald-300 scale-[1.02]'
                        : priceTrend === 'down'
                        ? 'text-red-400 scale-[1.02]'
                        : 'text-emerald-400'
                    }`}>
                      {niftyPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className={`text-[10px] font-semibold block mt-0.5 transition-all duration-300 ${
                      niftyChangeAbs >= 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {niftyChangePct >= 0 ? '+' : ''}{niftyChangePct.toFixed(2)}% ({niftyChangeAbs >= 0 ? '+' : ''}{niftyChangeAbs.toFixed(2)})
                    </span>
                  </div>

                  {/* Portfolio box with momentary flash styling */}
                  <div className={`transition-all duration-300 p-3.5 rounded-xl border ${
                    priceTrend === 'up'
                      ? 'bg-emerald-950/20 border-emerald-500/20'
                      : priceTrend === 'down'
                      ? 'bg-red-950/20 border-red-500/20'
                      : 'bg-brand-blue-dark/50 border-white/5'
                  }`}>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase">PORTFOLIO</span>
                    <span className="text-lg font-extrabold text-white font-mono block">
                      ₹{Math.round(portfolioValue).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-brand-gold font-semibold block mt-0.5">Gold Tier Advisory</span>
                  </div>
                </div>

                {/* Vector Stock Chart Mock */}
                <div className="pt-6">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase mb-2">Live Equity Trend</span>
                  <div className="h-44 w-full flex items-end justify-between relative bg-brand-blue-dark/80 rounded-xl p-3 border border-white/5">
                    {/* SVG Line Chart with viewBox for scaling */}
                    <svg className="absolute inset-0 w-full h-full p-3 overflow-visible" viewBox="0 0 360 140" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0d9488" stopOpacity="0.4"/>
                          <stop offset="100%" stopColor="#0d9488" stopOpacity="0"/>
                        </linearGradient>
                      </defs>
                      {/* Grid Lines */}
                      <line x1="0" y1="20%" x2="100%" y2="20%" stroke="rgba(255,255,255,0.05)" strokeDasharray="3"/>
                      <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(255,255,255,0.05)" strokeDasharray="3"/>
                      <line x1="0" y1="80%" x2="100%" y2="80%" stroke="rgba(255,255,255,0.05)" strokeDasharray="3"/>
                      
                      {/* Dynamic Area Fill */}
                      {areaPath && (
                        <path d={areaPath} fill="url(#chart-grad)" className="transition-all duration-500" />
                      )}
                      {/* Dynamic Line Path */}
                      {linePath && (
                        <path d={linePath} fill="none" stroke="#14b8a6" strokeWidth="3" className="transition-all duration-500" />
                      )}
                      {/* Glowing Tracker Dot at the latest coordinate */}
                      <circle
                        cx={lastCoord.x}
                        cy={lastCoord.y}
                        r="5"
                        fill={priceTrend === 'up' ? '#10b981' : priceTrend === 'down' ? '#ef4444' : '#14b8a6'}
                        stroke="#fff"
                        strokeWidth="2"
                        className="transition-all duration-500"
                      />
                    </svg>
                    
                    {/* Interactive label */}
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
                    Data feeds live from NSE
                  </span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Connection secure</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section className="-mt-10 relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {trustMetrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white border border-slate-200/80 rounded-xl p-5 shadow-lg flex flex-col justify-between"
              >
                <div className="p-2 bg-brand-blue/5 rounded-lg w-fit text-brand-teal mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-brand-blue tracking-tight font-mono">{item.value}</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">{item.title}</div>
                  <div className="text-[10px] text-slate-400 mt-1">{item.desc}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2">Our Offerings</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-brand-blue">
            Comprehensive Financial Solutions
          </p>
          <div className="h-1 w-20 bg-brand-gold mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 mt-4 text-base">
            From direct execution on stock exchanges to personalized long-term financial structures, we cover every avenue of wealth creation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                whileHover={{ y: -6 }}
                className="bg-white border border-slate-200/60 rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-teal transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                <div>
                  <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-lg w-fit mb-6 group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-blue mb-3 group-hover:text-brand-teal transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>
                <Link
                  href="/services"
                  className="text-xs font-extrabold uppercase tracking-wider text-brand-gold hover:text-brand-gold-dark flex items-center gap-1.5 mt-auto"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="bg-brand-blue text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left side info */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-xs font-bold tracking-widest text-brand-gold uppercase">Why Choose Rajsons?</h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold">
                Decades of Market Integrity & Strategic Advisory
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Stock markets are volatile, but our process is not. Over the past 30+ years, we have prioritised client alignment above transaction volumes, ensuring sustainable capital growth.
              </p>
              <div className="pt-4">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-teal hover:text-brand-teal-light transition-colors group"
                >
                  Read Our Full Story
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right side cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChooseUs.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="p-2.5 bg-brand-teal/20 text-brand-teal rounded-lg w-fit mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-white mb-2">{feature.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{feature.desc}</p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* 5. INVESTMENT JOURNEY SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2">Step-by-Step Flow</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-brand-blue">
            Your Wealth Creation Journey
          </p>
          <div className="h-1 w-20 bg-brand-gold mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline UI */}
        <div className="relative">
          {/* Horizontal Line for Desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[12%] right-[12%] h-0.5 bg-slate-200" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {journeySteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="text-center group flex flex-col items-center">
                  <div className="relative">
                    {/* Circle icon container */}
                    <div className="w-20 h-20 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center text-brand-blue shadow-md group-hover:border-brand-teal group-hover:shadow-lg transition-all duration-300">
                      <Icon className="w-8 h-8 group-hover:text-brand-teal transition-colors" />
                    </div>
                    {/* Step indicator badge */}
                    <span className="absolute -top-1 -right-1 w-7 h-7 bg-brand-teal text-white text-xs font-bold rounded-full flex items-center justify-center font-mono">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-blue mt-6 mb-2 group-hover:text-brand-teal transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="bg-slate-100/80 border-y border-slate-200/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2">Success Stories</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-brand-blue">
              What Our Clients Say
            </p>
            <div className="h-1 w-20 bg-brand-gold mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-slate-200/40 p-8 rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  {/* Rating stars */}
                  <div className="flex items-center gap-1 mb-5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                  <p className="text-slate-600 italic text-sm leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div>
                  <h4 className="font-extrabold text-brand-blue text-sm">{t.name}</h4>
                  <p className="text-slate-400 text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PARTNER PROGRAM BANNER */}
      <section className="bg-brand-teal text-white py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full filter blur-2xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold">Become a Rajsons Partner</h2>
              <p className="text-teal-50 max-w-2xl text-sm sm:text-base">
                Earn attractive commissions by referring investors and building your financial distribution business with Rajsons&apos; technology and support.
              </p>
            </div>
            <Link
              href="/partner-us"
              className="bg-white hover:bg-slate-100 text-brand-teal font-extrabold px-8 py-3.5 rounded-full shadow-lg transition-all duration-200 shrink-0"
            >
              Become Partner
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto bg-brand-blue text-white rounded-3xl p-12 md:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle background details */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/10 rounded-full filter blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/5 rounded-full filter blur-2xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Ready to Start Your Investment Journey?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
              Get direct access to Indian markets and institutional-grade portfolio advisors to grow your capital with peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="https://kyc.rajsons.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-brand-teal hover:bg-brand-teal-light text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-brand-teal/20 transition-all duration-200 hover:-translate-y-0.5"
              >
                Open Account
              </Link>
              <Link
                href="/contact-us"
                className="w-full sm:w-auto bg-transparent border border-white/20 hover:bg-white/5 hover:border-white text-white font-bold px-8 py-4 rounded-full transition-colors duration-200"
              >
                Contact Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. REGULATORY DISCLOSURES & TICKER SECTION */}
      <section className="bg-slate-100 border-t border-slate-200">
        
        {/* Horizontal Ticker */}
        <div className="bg-slate-200 border-b border-slate-300 py-2.5 overflow-hidden whitespace-nowrap relative select-none">
          <div className="inline-block animate-marquee font-bold text-[10px] text-slate-600 uppercase tracking-wide">
            {/* Copy 1 */}
            <span className="mx-8 text-brand-teal">★ ATTENTION INVESTORS ★</span>
            <span className="mx-4">Running Account Authorization can be revoked by the client at any time.</span>
            <span className="mx-8 text-brand-teal">★ Prevent Unauthorized Transactions ★</span>
            <span className="mx-4">Prevent Unauthorized Transactions in your demat/trading account &rarr; Update your Mobile Number/email ID with your stock broker/Depository Participant. Receive information of your transactions directly from Exchanges on your mobile/email at the end of day and alerts on your registered mobile for all debits and other important transactions in your demat account directly from NSDL/CDSL on the same day. - Issued in the interest of investors.</span>
            <span className="mx-8 text-brand-teal">★ KYC Alert ★</span>
            <span className="mx-4">KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary.</span>
            <span className="mx-8 text-brand-teal">★ IPO Bidding Alert ★</span>
            <span className="mx-4">No need to issue cheques by investors while subscribing for IPO. Just write the bank account number and sign-in the application form to authorise your bank to make payment in case of allotment. No worries of refund as the money remain in the investor's account.</span>
            
            {/* Copy 2 (Seamless loop) */}
            <span className="mx-8 text-brand-teal">★ ATTENTION INVESTORS ★</span>
            <span className="mx-4">Running Account Authorization can be revoked by the client at any time.</span>
            <span className="mx-8 text-brand-teal">★ Prevent Unauthorized Transactions ★</span>
            <span className="mx-4">Prevent Unauthorized Transactions in your demat/trading account &rarr; Update your Mobile Number/email ID with your stock broker/Depository Participant. Receive information of your transactions directly from Exchanges on your mobile/email at the end of day and alerts on your registered mobile for all debits and other important transactions in your demat account directly from NSDL/CDSL on the same day. - Issued in the interest of investors.</span>
            <span className="mx-8 text-brand-teal">★ KYC Alert ★</span>
            <span className="mx-4">KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary.</span>
            <span className="mx-8 text-brand-teal">★ IPO Bidding Alert ★</span>
            <span className="mx-4">No need to issue cheques by investors while subscribing for IPO. Just write the bank account number and sign-in the application form to authorise your bank to make payment in case of allotment. No worries of refund as the money remain in the investor's account.</span>
          </div>
        </div>

        {/* Disclaimer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-slate-500 text-[10px] sm:text-[11px] leading-relaxed">
          
          {/* Main Broker and Bank Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8 border-b border-slate-200">
            
            {/* Column 1: Registration Details */}
            <div className="space-y-2">
              <h4 className="font-extrabold text-brand-blue uppercase text-xs">Broker Registration</h4>
              <p>
                <strong className="text-slate-700">Rajsons Securities Ltd</strong><br />
                CIN: U74899DL1995PLC064658 | SEBI Reg. No. <span className="font-mono font-bold">INZ000217932</span><br />
                Member: NSE Cash, F&O, Currency (Member Code: 08118)<br />
                Registered Office: 306 Ashok Bhawan, 93 Nehru Place, New Delhi - 110019<br />
                Tel: +91-11-41046861 | Website: <a href="https://rajsons.online/" target="_blank" rel="noopener noreferrer" className="text-brand-teal hover:underline font-semibold">rajsons.online</a>
              </p>
              <div className="bg-white p-2.5 border border-slate-200 rounded font-bold text-brand-blue text-[10px]">
                Disclosure: Rajsons Securities Ltd. is doing Proprietary Trading.
              </div>
            </div>

            {/* Column 2: Compliance Pointers */}
            <div className="space-y-2">
              <h4 className="font-extrabold text-brand-blue uppercase text-xs">Compliance & Grievance desk</h4>
              <p>
                <strong className="text-slate-700">Compliance Officer:</strong> Mr. Kamal Goyal<br />
                Tel: +91-11-41046861 | Email: <a href="mailto:rajsons_securities@rediffmail.com" className="text-brand-teal hover:underline">rajsons_securities@rediffmail.com</a>
              </p>
              <p className="mt-2">
                <strong className="text-slate-700">Investor Grievance Desk:</strong><br />
                Customer Care Email: <a href="mailto:rajsons_securities@rediffmail.com" className="text-brand-teal hover:underline">rajsons_securities@rediffmail.com</a><br />
                Grievance/Complaint Email: <a href="mailto:rajsons_securities@rediffmail.com" className="text-brand-teal hover:underline">rajsons_securities@rediffmail.com</a><br />
                Investor can also lodge investor Grievances on Exchange at: <a href="https://investorhelpline.nseindia.com/NICEPLUS/" target="_blank" rel="noopener noreferrer" className="text-brand-teal hover:underline">NSE NICEPLUS</a> or SEBI at: <a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener noreferrer" className="text-brand-teal hover:underline">SEBI SCORES</a>. Refer SEBI Circular No.: SEBI/HO/OIAE/IGRD/CIR/P/2018/58 Dated 26th March 2018.
              </p>
            </div>

            {/* Column 3: Mandated Bank Accounts */}
            <div className="space-y-2">
              <h4 className="font-extrabold text-brand-blue uppercase text-xs">Mandated Client Bank Account</h4>
              <p className="bg-white p-3 border border-slate-200 rounded-lg space-y-1">
                <span className="block font-bold text-slate-700">Axis Bank Ltd. (Client Account)</span>
                <span className="block">Account Number: <span className="font-mono font-bold text-slate-800">913020033404380</span></span>
                <span className="block">IFSC Code: <span className="font-mono font-bold text-slate-800">UTIB0000593</span></span>
                <span className="block text-[9px] text-slate-400 mt-1 leading-normal italic">
                  Note: Investors are requested to transfer funds only to this designated bank account for trading dealings.
                </span>
              </p>
            </div>

          </div>

          {/* Upfront Margins & Pledge (Attention Investors 1-5 list) */}
          <div className="space-y-3 pb-8 border-b border-slate-200">
            <h4 className="font-extrabold text-brand-blue text-xs uppercase">Attention Investors</h4>
            <ul className="space-y-2 list-decimal pl-4 text-slate-500">
              <li>
                Stock Brokers can accept securities as margin from clients only by way of pledge in the depository system w.e.f. September 1, 2020.
              </li>
              <li>
                Update your mobile number & email Id with your stock broker/depository participant and receive OTP directly from depository on your email id and/or mobile number to create pledge.
              </li>
              <li>
                Pay minimum 20% upfront margin of the transaction value to trade in cash market segment.
              </li>
              <li>
                Investors may please refer to the Exchange&apos;s Frequently Asked Questions (FAQs) issued vide circular reference NSE/INSP/45191 dated July 31, 2020 and NSE/INSP/45534 dated August 31, 2020 and other guidelines issued from time to time in this regard.
              </li>
              <li>
                Check your Securities/MF/Bonds in the consolidated account statement issued by NSDL/CDSL every month directly to your email ID.
              </li>
            </ul>
            <p className="text-[9px] text-slate-400 italic text-right mt-1">
              — Issued in the interest of Investors
            </p>
          </div>

          {/* Legal Risk Disclaimers */}
          <div className="space-y-3 pb-8 border-b border-slate-200 bg-white/50 p-4 rounded-xl border border-slate-200/50">
            <h4 className="font-extrabold text-brand-blue text-xs uppercase">Regulatory Risk Disclaimers</h4>
            <p>
              Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Mutual Fund investments are subject to market risks. Read all scheme related documents carefully. PMS is not offered in commodity derivative segment. Insurance is the subject matter of solicitation.
            </p>
            <p>
              Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors. Past performance should not be taken as an indication or guarantee of future performance, and no representation or warranty, express or implied, is made regarding future performance. The price, value of and income from any of the securities or financial instruments mentioned in this report can fall as well as rise.
            </p>
            <p className="font-semibold text-slate-600">
              Consent: By submitting your details to Rajsons, you are authorizing us to send promotional communication through Call/Email/SMS/Whatsapp even though you may be registered under DND.
            </p>
          </div>

          {/* External Pointers & Vernacular Links */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
            <div>
              <Link
                href="/downloads"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-teal hover:underline"
              >
                For Rights and Obligations, RDD, Guidance Note in Vernacular Language Click Here &rarr;
              </Link>
            </div>
            
            {/* Quick Action Badges for Regulators */}
            <div className="flex flex-wrap items-center gap-2 text-[10px]">
              <span className="text-slate-400 font-bold uppercase mr-1">Useful Regulator Links:</span>
              <a href="https://www.nseindia.com" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">NSE</a>
              <a href="https://www.bseindia.com" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">BSE</a>
              <a href="https://www.nsdl.co.in" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">NSDL</a>
              <a href="https://www.cdslindia.com" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">CDSL</a>
              <a href="https://www.sebi.gov.in" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">SEBI</a>
              <a href="https://www.rbi.org.in" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">RBI</a>
            </div>
          </div>

        </div>

        {/* Self-contained CSS Marquee Animation Styles */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: inline-block;
            animation: marquee 45s linear infinite;
            will-change: transform;
          }
        `}</style>
      </section>

    </div>
  );
}
