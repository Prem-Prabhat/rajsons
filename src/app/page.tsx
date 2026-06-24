"use client";

import React from "react";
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
  Wallet,
} from "lucide-react";
import Link from "next/link";
import LiveDashboard from "@/components/live-dashboard";

const trustMetrics = [
  { icon: Calendar, title: "Established", value: "1995", desc: "Over 30 years of trust" },
  { icon: ShieldCheck, title: "Compliance Status", value: "SEBI Registered", desc: "Strict adherence to rules" },
  { icon: Award, title: "Exchange Membership", value: "NSE Member", desc: "Direct trading access" },
  { icon: Users, title: "Experience", value: "30+ Years", desc: "Navigating market cycles" },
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

// Regulatory scroller messages (rendered twice for a seamless marquee loop)
const tickerItems = [
  { highlight: true, text: "★ ATTENTION INVESTORS ★" },
  { highlight: false, text: "Running Account Authorization can be revoked by the client at any time." },
  { highlight: true, text: "★ Prevent Unauthorized Transactions ★" },
  {
    highlight: false,
    text: "Prevent Unauthorized Transactions in your demat/trading account → Update your Mobile Number/email ID with your stock broker/Depository Participant. Receive information of your transactions directly from Exchanges on your mobile/email at the end of day and alerts on your registered mobile for all debits and other important transactions in your demat account directly from NSDL/CDSL on the same day. - Issued in the interest of investors.",
  },
  { highlight: true, text: "★ KYC Alert ★" },
  {
    highlight: false,
    text: "KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary.",
  },
  { highlight: true, text: "★ IPO Bidding Alert ★" },
  {
    highlight: false,
    text: "No need to issue cheques by investors while subscribing for IPO. Just write the bank account number and sign-in the application form to authorise your bank to make payment in case of allotment. No worries of refund as the money remain in the investor's account.",
  },
];

export default function Home() {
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
                  href="/contact-us"
                  className="w-full sm:w-auto text-center bg-brand-teal hover:bg-brand-teal-light text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-brand-teal/20 transition-all duration-200 hover:-translate-y-0.5"
                >
                  Get Started
                </Link>
                <button
                  type="button"
                  data-zyncro-popup=""
                  data-zyncro-url="zyncro.in/rajsons/quick-meeting"
                  data-zyncro-color="#7c3aed"
                  data-zyncro-text="Talk To Advisor"
                  className="w-full sm:w-auto text-center bg-transparent border border-white/30 hover:border-white hover:bg-white/5 text-white font-bold px-8 py-4 rounded-full transition-all duration-200 cursor-pointer"
                >
                  Talk To Advisor
                </button>
              </motion.div>
            </div>

            {/* Hero Right Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <LiveDashboard />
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
                  <div className="text-xs font-bold text-slate-600 uppercase tracking-wider mt-1">{item.title}</div>
                  <div className="text-[10px] text-slate-500 mt-1">{item.desc}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2">Our Offerings</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue">
            Comprehensive Financial Solutions
          </h2>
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
              <p className="text-xs font-bold tracking-widest text-brand-gold uppercase">Why Choose Rajsons?</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                Decades of Market Integrity &amp; Strategic Advisory
              </h2>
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
                    <h3 className="font-bold text-white mb-2">{feature.title}</h3>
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
          <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2">Step-by-Step Flow</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue">
            Your Wealth Creation Journey
          </h2>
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
            <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2">Success Stories</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue">
              What Our Clients Say
            </h2>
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
                  <h3 className="font-extrabold text-brand-blue text-sm">{t.name}</h3>
                  <p className="text-slate-500 text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[11px] text-slate-500 italic max-w-2xl mx-auto mt-10">
            Testimonials are for illustrative purposes and represent individual experiences. They do not guarantee future performance or assured returns. Investments in securities market are subject to market risks.
          </p>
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
                href="/contact-us"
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
          <div className="inline-block animate-marquee hover:[animation-play-state:paused] font-bold text-[10px] text-slate-600 uppercase tracking-wide">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <span
                key={idx}
                className={item.highlight ? "mx-8 text-brand-teal" : "mx-4"}
              >
                {item.text}
              </span>
            ))}
          </div>
        </div>

        {/* Disclaimer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-slate-600 text-[10px] sm:text-[11px] leading-relaxed">

          {/* Main Broker and Bank Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8 border-b border-slate-200">

            {/* Column 1: Registration Details */}
            <div className="space-y-2">
              <h3 className="font-extrabold text-brand-blue uppercase text-xs">Broker Registration</h3>
              <p>
                <strong className="text-slate-700">Rajsons Securities Ltd</strong><br />
                CIN: U74899DL1995PLC064658 | SEBI Reg. No. <span className="font-mono font-bold">INZ000217932</span><br />
                Member: NSE Cash, F&amp;O, Currency (Member Code: 08118)<br />
                Registered Office: 306 Ashok Bhawan, 93 Nehru Place, New Delhi - 110019<br />
                Tel: +91-11-41046861 | Website: <a href="https://rajsons.online/" target="_blank" rel="noopener noreferrer" className="text-brand-teal hover:underline font-semibold">rajsons.online</a>
              </p>
              <div className="bg-white p-2.5 border border-slate-200 rounded font-bold text-brand-blue text-[10px]">
                Disclosure: Rajsons Securities Ltd. is doing Proprietary Trading.
              </div>
            </div>

            {/* Column 2: Compliance Pointers */}
            <div className="space-y-2">
              <h3 className="font-extrabold text-brand-blue uppercase text-xs">Compliance &amp; Grievance desk</h3>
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
              <h3 className="font-extrabold text-brand-blue uppercase text-xs">Mandated Client Bank Account</h3>
              <p className="bg-white p-3 border border-slate-200 rounded-lg space-y-1">
                <span className="block font-bold text-slate-700">Axis Bank Ltd. (Client Account)</span>
                <span className="block">Account Number: <span className="font-mono font-bold text-slate-800">913020033404380</span></span>
                <span className="block">IFSC Code: <span className="font-mono font-bold text-slate-800">UTIB0000593</span></span>
                <span className="block text-[9px] text-slate-500 mt-1 leading-normal italic">
                  Note: Investors are requested to transfer funds only to this designated bank account for trading dealings.
                </span>
              </p>
            </div>

          </div>

          {/* Upfront Margins & Pledge (Attention Investors 1-5 list) */}
          <div className="space-y-3 pb-8 border-b border-slate-200">
            <h3 className="font-extrabold text-brand-blue text-xs uppercase">Attention Investors</h3>
            <ul className="space-y-2 list-decimal pl-4 text-slate-600">
              <li>
                Stock Brokers can accept securities as margin from clients only by way of pledge in the depository system w.e.f. September 1, 2020.
              </li>
              <li>
                Update your mobile number &amp; email Id with your stock broker/depository participant and receive OTP directly from depository on your email id and/or mobile number to create pledge.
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
            <p className="text-[9px] text-slate-500 italic text-right mt-1">
              — Issued in the interest of Investors
            </p>
          </div>

          {/* Legal Risk Disclaimers */}
          <div className="space-y-3 pb-8 bg-white/50 p-4 rounded-xl border border-slate-200/50">
            <h3 className="font-extrabold text-brand-blue text-xs uppercase">Regulatory Risk Disclaimers</h3>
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
              <span className="text-slate-500 font-bold uppercase mr-1">Useful Regulator Links:</span>
              <a href="https://www.nseindia.com" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">NSE</a>
              <a href="https://www.bseindia.com" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">BSE</a>
              <a href="https://www.nsdl.co.in" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">NSDL</a>
              <a href="https://www.cdslindia.com" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">CDSL</a>
              <a href="https://www.sebi.gov.in" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">SEBI</a>
              <a href="https://www.rbi.org.in" target="_blank" rel="noopener noreferrer" className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-2 py-0.5 rounded transition-colors">RBI</a>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
