"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Briefcase,
  LineChart,
  Users,
  Globe,
  UserCheck,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      id: "wealth",
      icon: Briefcase,
      title: "Wealth Management",
      desc: "Customized portfolio structures and asset allocation strategies aligned to your long-term wealth creation goals.",
      details: [
        "Structured investment planning based on risk profile and liquidity needs.",
        "Diversified multi-asset allocations including debt, equity, and gold funds.",
        "Periodic portfolio review and rebalancing by senior managers.",
        "Comprehensive wealth preservation advisory for HNIs and trusts.",
      ],
      tag: "Advisory"
    },
    {
      id: "online",
      icon: LineChart,
      title: "Online Trading",
      desc: "High-speed, multi-platform trading terminal supporting Equity, Derivatives (F&O), Commodities, and Currency.",
      details: [
        "Advanced desktop terminal, web client, and mobile application support.",
        "Super low latency routing to NSE and BSE matching systems.",
        "Advanced charts with 100+ technical indicators and drawing tools.",
        "Secure funding gateway supporting instant transfers (UPI & Net Banking).",
      ],
      tag: "Technology"
    },
    {
      id: "retail",
      icon: Users,
      title: "Retail Broking",
      desc: "Personalized assistance, margin financing, and advisory support for retail market participants.",
      details: [
        "Attractive margin structures with strict risk control measures.",
        "Experienced relationship managers guiding first-time investors.",
        "Regular SMS and email stock research updates.",
        "Zero hidden fees with standard industry-best brokerage schedules.",
      ],
      tag: "Execution"
    },
    {
      id: "institutional",
      icon: Globe,
      title: "Institutional Broking",
      desc: "Comprehensive research support, large block execution, and corporate access for institutional desks.",
      details: [
        "Block-deal execution with minimal impact cost and complete confidentiality.",
        "Thorough corporate governance analysis and stock valuation audits.",
        "Tailored algorithmic execution configurations.",
        "Experienced institutional dealers specialized in volume handling.",
      ],
      tag: "Corporate Desk"
    },
    {
      id: "offline",
      icon: UserCheck,
      title: "Offline Trading",
      desc: "Dedicated dealers, telephone ordering, and branch relationship managers for personalized execution support.",
      details: [
        "Direct phone call desk connectivity during standard trading hours.",
        "Safe and authenticated telephone verification checks.",
        "Branch support with physical document processing options.",
        "Dedicated dealer mapping for high-turnover traders.",
      ],
      tag: "Relationship"
    },
    {
      id: "ipo",
      icon: TrendingUp,
      title: "IPO Investments",
      desc: "Streamlined, paperless application support to apply for upcoming high-potential Initial Public Offerings.",
      details: [
        "Instant online IPO application through UPI mandate systems.",
        "Expert analysis detailing financials and risk factors of listing firms.",
        "Consolidated ledger and allotment status notifications.",
        "Specialized advice for HNI IPO bid structures.",
      ],
      tag: "Capital Markets"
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
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg"
          >
            Comprehensive Investment Solutions Under One Roof
          </motion.p>
        </div>
      </section>

      {/* Services Detailed Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {servicesList.map((service, idx) => {
            const Icon = service.icon;
            // Alternating layout for premium editorial feel
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`bg-white border border-slate-200/60 rounded-2xl p-8 md:p-12 shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
              >
                
                {/* Info Part */}
                <div className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-lg w-fit">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="bg-brand-gold/10 text-brand-gold-dark font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded">
                      {service.tag}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-blue">
                    {service.title}
                  </h2>
                  
                  <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                    {service.desc}
                  </p>

                  <div className="h-0.5 bg-slate-100" />

                  {/* Bullet features */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Styled Graphic Card representing service */}
                <div className={`lg:col-span-5 bg-slate-50 border border-slate-200/40 rounded-xl p-8 flex flex-col justify-center gap-6 h-72 relative overflow-hidden ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  {/* Background overlay */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full filter blur-xl" />
                  
                  <div className="z-10 text-center space-y-4">
                    <div className="text-5xl font-extrabold text-brand-blue/10 uppercase tracking-widest pointer-events-none font-mono">
                      {service.id}
                    </div>
                    <p className="text-xs font-bold text-slate-400">
                      Fully SEBI & Exchange Compliant Execution
                    </p>
                    <div className="flex justify-center">
                      <Link
                        href="/contact-us"
                        className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-light text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full shadow-md transition-colors"
                      >
                        Inquire Now
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-brand-blue text-white rounded-2xl p-12 relative overflow-hidden shadow-xl max-w-4xl mx-auto">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-teal/10 rounded-full filter blur-3xl" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Talk To Investment Expert</h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              Schedule a personalized virtual consultation or physical branch visit with our investment committee to review your existing assets.
            </p>
            <div className="flex justify-center">
              <Link
                href="/contact-us"
                className="bg-brand-teal hover:bg-brand-teal-light text-white font-extrabold px-8 py-3.5 rounded-full shadow-lg transition-all duration-200"
              >
                Schedule Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
