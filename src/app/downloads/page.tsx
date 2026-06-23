"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, ShieldCheck, UserCheck, AlertTriangle, BookOpen } from "lucide-react";

export default function Downloads() {
  const [activeTab, setActiveTab] = useState<"all" | "account" | "compliance" | "regulatory">("all");

  const categories: { id: "all" | "account" | "compliance" | "regulatory"; name: string }[] = [
    { id: "all", name: "All Resources" },
    { id: "account", name: "Account Opening" },
    { id: "compliance", name: "Compliance & Policies" },
    { id: "regulatory", name: "Regulatory Disclosures" },
  ];

  const documents = [
    // Account Opening Category
    {
      title: "Account Opening Form (KYC)",
      desc: "Standard physical document for individuals to open a new Demat & Trading account.",
      category: "account",
      size: "933 KB",
      format: "PDF",
      icon: UserCheck,
      url: "/files/account opening form.pdf",
    },
    {
      title: "Rights & Obligations of Investors",
      desc: "SEBI mandated guidelines explaining customer rights and broker commitments.",
      category: "account",
      size: "159 KB",
      format: "PDF",
      icon: ShieldCheck,
      url: "/files/Rights & Obligations.pdf",
    },
    {
      title: "Required Documents Checklist",
      desc: "Preparation checklist containing accepted identity, address, and income proofs.",
      category: "account",
      size: "145 KB",
      format: "PDF",
      icon: FileText,
      url: "/files/List of Documents Required For Account Opening.pdf",
    },
    // Compliance Category
    {
      title: "Policies and Procedures",
      desc: "Detailed guidelines about client dealings, margin requirements, and trade settling.",
      category: "compliance",
      size: "1.2 MB",
      format: "RAR",
      icon: BookOpen,
      url: "/files/POLICIES.rar",
    },
    {
      title:"Vernacular Languages",
      desc: "Regulatory documents and disclosures compiled in regional/vernacular Indian languages.",
      category: "compliance",
      size: "9.7 MB",
      format: "RAR",
      icon: BookOpen,
      url: "/files/Vernacular Language.rar",
    },
    {
      title: "Investor Grievance Escalation Matrix",
      desc: "Official hierarchy and contact information for grievance escalations (NSE & SEBI).",
      category: "compliance",
      size: "32 KB",
      format: "DOCX",
      icon: ShieldCheck,
      url: "/files/INVESTOR GRIEVANCES ESCLATION MATRIX.docx",
    },

    // Regulatory Category
    {
      title: "Advisory for Investors",
      desc: "Official regulatory advisory warning notice issued by SEBI and Exchanges for investor protection.",
      category: "regulatory",
      size: "121 KB",
      format: "PDF",
      icon: AlertTriangle,
      url: "/files/Advisory for Investors.pdf",
    },
    {
      title: "Jago Grahak Jago (Investor Awareness)",
      desc: "SEBI approved investor protection guidelines and consumer awareness documentation.",
      category: "regulatory",
      size: "443 KB",
      format: "PDF",
      icon: ShieldCheck,
      url: "/files/JagoGrahakJago.pdf",
    },
  ];

  const filteredDocs = activeTab === "all" ? documents : documents.filter((doc) => doc.category === activeTab);

  const handleDownload = (title: string) => {
    alert(`Resource offline: ${title} is currently only available at physical office branch.`);
  };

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
            Downloads & Resources
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg"
          >
            Access official KYC forms, compliance protocols, and exchange registration certs.
          </motion.p>
        </div>
      </section>

      {/* Tabs list & content */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Navigation Categories */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-slate-200 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide uppercase transition-all duration-200 ${
                activeTab === cat.id
                  ? "bg-brand-teal text-white shadow-md shadow-brand-teal/20"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Downloads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocs.map((doc, idx) => {
            const Icon = doc.icon;
            return (
              <motion.div
                key={doc.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white border border-slate-200/60 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="p-2.5 bg-brand-blue/5 text-brand-teal rounded-lg w-fit">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded">
                      {doc.format}
                    </span>
                  </div>
                  
                  <h3 className="font-extrabold text-brand-blue text-base mt-4 mb-2">
                    {doc.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">
                    {doc.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                  <span className="text-[10px] text-slate-400 font-medium font-mono uppercase">
                    File Size: {doc.size}
                  </span>
                  
                  {doc.url !== "#" ? (
                    <a
                      href={doc.url}
                      download
                      className="inline-flex items-center gap-1.5 bg-brand-teal hover:bg-brand-teal-light text-white text-xs font-bold px-4 py-2 rounded-full transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </a>
                  ) : (
                    <button
                      onClick={() => handleDownload(doc.title)}
                      className="inline-flex items-center gap-1.5 bg-brand-teal hover:bg-brand-teal-light text-white text-xs font-bold px-4 py-2 rounded-full transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </section>

      {/* Compliance / Risk banner */}
      <section className="bg-slate-100 py-16 border-t border-slate-200/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h3 className="text-brand-blue font-extrabold text-lg">Looking for SEBI SCORES or Grievance Redressal?</h3>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            In compliance with SEBI guidelines, client grievance filings are resolved on SCORES. Visit our official grievance channels or contact our Compliance Officer, Shri Kamal Goyal, at <span className="font-semibold text-brand-blue">info@rajsons.online</span>.
          </p>
        </div>
      </section>

    </div>
  );
}
