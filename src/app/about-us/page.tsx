"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Compass, Target, Award, Eye, HeartHandshake, BookOpen, Clock } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      icon: Clock,
      title: "30+ Years Experience",
      desc: "Navigating all kinds of bull and bear cycles in Indian markets since 1995.",
    },
    {
      icon: Eye,
      title: "Transparent Operations",
      desc: "Clear fee structures, zero hidden margins, and timely contract note dispatches.",
    },
    {
      icon: HeartHandshake,
      title: "Dedicated Support",
      desc: "Direct telephone lines to our trading desk and custom wealth managers.",
    },
    {
      icon: BookOpen,
      title: "Research Backed Decisions",
      desc: "Advisory backed by mathematical equity valuations and thorough technical metrics.",
    },
    {
      icon: Award,
      title: "Long-Term Client Relationships",
      desc: "Serving multi-generational family portfolios with stable risk preservation.",
    },
  ];

  return (
    <div className="bg-gradient-financial min-h-screen text-slate-800">
      
      {/* Hero Banner */}
      <section className="bg-brand-blue text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-teal/10 rounded-full filter blur-2xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight"
          >
            About Rajsons Securities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg"
          >
            Established in 1995, built on a foundation of trust, execution excellence, and client-centric wealth advisory.
          </motion.p>
        </div>
      </section>

      {/* Story, Vision, Mission */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xs font-bold tracking-widest text-brand-teal uppercase">Our Legacy</h2>
            <h3 className="text-3xl font-extrabold text-brand-blue">Company Story</h3>
            <div className="h-1 w-16 bg-brand-gold rounded-full" />
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Rajsons Securities Limited is a trusted financial services company established in 1995. We have spent the last three decades helping individuals, corporate treasuries, and high-net-worth clients navigate the Indian capital markets.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              As a registered member of the National Stock Exchange (NSE) and Securities and Exchange Board of India (SEBI), we adhere to the highest compliance standards, serving thousands of retail investors and franchise associates across Northern India.
            </p>
          </div>
          <div className="lg:col-span-5 bg-white border border-slate-200/60 p-8 rounded-2xl shadow-md space-y-6">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-lg shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-brand-blue text-sm uppercase tracking-wider">SEBI Approved Broker</h4>
                <p className="text-xs text-slate-500 mt-1">Legally authorized to trade and clear client assets on exchanges.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-lg shrink-0">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-brand-blue text-sm uppercase tracking-wider">NSE Member</h4>
                <p className="text-xs text-slate-500 mt-1">Direct exchange connectivity ensuring lightning fast order execution.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Vision */}
          <div className="bg-white border border-slate-200/50 p-8 rounded-2xl shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="p-3 bg-brand-gold/10 text-brand-gold-dark rounded-lg w-fit">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-brand-blue">Our Vision</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              To empower every Indian investor with reliable, transparent, and high-performance financial solutions that drive steady, long-term wealth creation opportunities across generations.
            </p>
          </div>
          {/* Mission */}
          <div className="bg-white border border-slate-200/50 p-8 rounded-2xl shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="p-3 bg-brand-teal/10 text-brand-teal rounded-lg w-fit">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-brand-blue">Our Mission</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              To deliver research-backed, client-focused investment and trading services with absolute transparency, combining human advisory excellence with cutting-edge trading technologies.
            </p>
          </div>
        </div>

      </section>

      {/* Leadership Section */}
      <section className="bg-slate-100 py-20 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2">Our Leadership</h2>
            <p className="text-3xl font-extrabold text-brand-blue">
              Guiding Your Wealth Safely
            </p>
            <div className="h-1 w-16 bg-brand-gold mx-auto mt-4 rounded-full" />
          </div>

          <div className="max-w-4xl mx-auto bg-white border border-slate-200/60 rounded-2xl p-8 md:p-12 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Leadership Image / Avatar Graphic */}
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="w-40 h-40 rounded-2xl bg-brand-blue flex items-center justify-center text-brand-gold border-2 border-slate-200/80 shadow-md overflow-hidden relative">
                {/* Fallback elegant monogram since we generate UI without photos */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-brand-blue-light" />
                <span className="relative z-10 text-4xl font-serif font-bold tracking-wide">KG</span>
              </div>
              <h3 className="font-extrabold text-brand-blue text-lg mt-4">Kamal Goyal</h3>
              <p className="text-brand-teal text-xs font-bold uppercase tracking-wider mt-0.5">Founder & Director</p>
            </div>

            {/* Leadership Text */}
            <div className="md:col-span-8 space-y-4">
              <p className="text-slate-600 leading-relaxed text-sm">
                <strong>Shri Kamal Goyal</strong> is the Promoter and Director of Rajsons Securities Limited. Under his visionary leadership, the company has transformed from a regional broker into a premier wealth management and investment advisory house.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                With over 30 years of firsthand experience in the Indian equity markets, debt offerings, and corporate operations, he advises several multi-million-rupee portfolios. He holds a firm belief in compliance and transparency, ensuring every trade cleared through Rajsons is secure.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
                <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg">
                  <span className="font-bold text-brand-blue block">30+ Years</span>
                  <span className="text-slate-400">Market experience</span>
                </div>
                <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg">
                  <span className="font-bold text-brand-blue block">Direct Advising</span>
                  <span className="text-slate-400">Institutional & HNI Desk</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Clients Trust Us */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2">Our Values</h2>
          <p className="text-3xl font-extrabold text-brand-blue">
            Why Clients Trust Us
          </p>
          <div className="h-1 w-16 bg-brand-gold mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="bg-white border border-slate-200/50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow space-y-4"
              >
                <div className="p-2.5 bg-brand-teal/5 text-brand-teal rounded-lg w-fit">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-brand-blue text-base">{val.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
