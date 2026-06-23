"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, UserCheck, ShieldCheck, HeartHandshake, BookOpen, Laptop, Landmark } from "lucide-react";

export default function PartnerUs() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    city: "",
    experience: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const partners = [
    "Financial Advisors",
    "Mutual Fund Distributors",
    "Insurance Advisors",
    "Students & Young Professionals",
    "Entrepreneurs",
    "Authorized Persons (Sub-Brokers)",
  ];

  const benefits = [
    { icon: Landmark, title: "Attractive Revenue Sharing", desc: "Best-in-industry payout ratios paid monthly without delay." },
    { icon: BookOpen, title: "Training Support", desc: "Regular webinars and modules explaining products, F&O, and compliance." },
    { icon: HeartHandshake, title: "Dedicated RM Support", desc: "A direct Relationship Manager to clear operational bottlenecks for your clients." },
    { icon: UserCheck, title: "Marketing Assistance", desc: "Co-branded digital pamphlets, social graphics, and physical banners." },
    { icon: Laptop, title: "Technology Support", desc: "Access to partner dashboard to track client onboarding, volumes, and brokerage payouts." },
  ];

  const eligibility = [
    "Good reputation in the local community.",
    "Prior client network or sales experience is preferred.",
    "Deep passion for financial markets and equity advisory.",
    "A continuous growth mindset and compliance orientation.",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API posting
    setFormSubmitted(true);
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
            Partner With Rajsons
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg"
          >
            Convert Your Network Into Income. Build your financial business with an established, SEBI-registered partner.
          </motion.p>
        </div>
      </section>

      {/* Main Grid: Info Left, Form Right */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Info Section (Left) */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Who Can Partner? */}
            <div className="space-y-6">
              <h2 className="text-xs font-bold tracking-widest text-brand-teal uppercase">Collaborate</h2>
              <h3 className="text-3xl font-extrabold text-brand-blue">Who Can Partner?</h3>
              <div className="h-1 w-16 bg-brand-gold rounded-full" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {partners.map((partner) => (
                  <div key={partner} className="flex items-center gap-3 bg-white border border-slate-200/50 p-4 rounded-xl shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                    <span className="text-sm font-bold text-slate-700">{partner}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-6">
              <h3 className="text-3xl font-extrabold text-brand-blue">Partner Benefits</h3>
              <div className="h-1 w-16 bg-brand-gold rounded-full" />
              <div className="space-y-4">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={benefit.title} className="flex gap-4 items-start bg-white border border-slate-200/50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="p-2.5 bg-brand-teal/5 text-brand-teal rounded-lg shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-brand-blue text-sm uppercase tracking-wider">{benefit.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{benefit.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Eligibility */}
            <div className="space-y-6">
              <h3 className="text-3xl font-extrabold text-brand-blue">Eligibility Requirements</h3>
              <div className="h-1 w-16 bg-brand-gold rounded-full" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {eligibility.map((el, index) => (
                  <div key={index} className="flex gap-2.5 items-start text-sm text-slate-600">
                    <ShieldCheck className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                    <span>{el}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Lead Generation Form (Right) */}
          <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-8 shadow-lg lg:sticky lg:top-24">
            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-4"
              >
                <div className="w-16 h-16 bg-brand-teal/10 text-brand-teal rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-extrabold text-brand-blue">Application Received!</h3>
                <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Thank you for applying. A dedicated relationship manager will call you within 24 business hours to finalize your franchise onboarding.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs text-brand-teal hover:underline font-bold mt-4 block mx-auto"
                >
                  Submit another application
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-extrabold text-brand-blue">Become A Partner</h3>
                  <p className="text-slate-400 text-xs mt-1">Submit your details and start your franchise process today.</p>
                </div>

                <div className="h-0.5 bg-slate-100" />

                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-teal transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Mobile */}
                <div className="space-y-2">
                  <label htmlFor="mobile" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Mobile Number</label>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-teal transition-colors"
                    placeholder="10-digit mobile number"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-teal transition-colors"
                    placeholder="name@email.com"
                  />
                </div>

                {/* City */}
                <div className="space-y-2">
                  <label htmlFor="city" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">City</label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-teal transition-colors"
                    placeholder="Your city"
                  />
                </div>

                {/* Experience */}
                <div className="space-y-2">
                  <label htmlFor="experience" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Prior Finance Experience</label>
                  <select
                    id="experience"
                    name="experience"
                    required
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-teal transition-colors"
                  >
                    <option value="" disabled>Select experience level</option>
                    <option value="none">No prior experience</option>
                    <option value="1-3">1 - 3 years</option>
                    <option value="3-5">3 - 5 years</option>
                    <option value="5+">5+ years</option>
                  </select>
                </div>

                {/* CTA Button */}
                <button
                  type="submit"
                  className="w-full bg-brand-teal hover:bg-brand-teal-light text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all duration-200"
                >
                  Become A Partner
                </button>

                <p className="text-[10px] text-slate-400 text-center leading-relaxed">
                  By clicking, you authorize Rajsons Securities to call/SMS you regarding the franchise partnership. Standard compliance checks apply.
                </p>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
