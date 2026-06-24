"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CheckCircle2, ShieldAlert, ChevronDown, ChevronUp, Download, ExternalLink } from "lucide-react";
import ZyncroBookingInline from "@/components/zyncro-booking-inline";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isMatrixOpen, setIsMatrixOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'message' | 'schedule'>('message');

  const escalationMatrix = [
    {
      level: "Customer Care",
      person: "Mrs. Rosy Goyal",
      address: "306 Ashok Bhawan, 93 Nehru Place, New Delhi – 110019",
      contact: "+91-11-41046861",
      email: "rajsons_securities@rediffmail.com",
      hours: "9:00 AM to 5:00 PM (Mon to Fri)"
    },
    {
      level: "Head of Customer Care",
      person: "Ms. Payal Bhardwaj",
      address: "306 Ashok Bhawan, 93 Nehru Place, New Delhi – 110019",
      contact: "+91-11-41046861",
      email: "rajsons_securities@rediffmail.com",
      hours: "9:00 AM to 5:00 PM (Mon to Fri)"
    },
    {
      level: "Compliance Officer",
      person: "Mr. Kamal Goyal",
      address: "306 Ashok Bhawan, 93 Nehru Place, New Delhi – 110019",
      contact: "+91-9811098315",
      email: "rajsons_securities@rediffmail.com",
      hours: "9:00 AM to 5:00 PM (Mon to Fri)"
    },
    {
      level: "Managing Director",
      person: "Mr. Kamal Goyal",
      address: "306 Ashok Bhawan, 93 Nehru Place, New Delhi – 110019",
      contact: "+91-9811098315",
      email: "kamalrgoyal@gmail.com",
      hours: "9:00 AM to 5:00 PM (Mon to Fri)"
    }
  ];


  const contactDetails = [
    {
      icon: MapPin,
      title: "Registered Office",
      lines: [
        "Rajsons Securities Limited",
        "306 Ashok Bhawan, 93 Nehru Place",
        "New Delhi - 110019, India.",
      ],
    },
    {
      icon: Phone,
      title: "Telephone Desk",
      lines: [
        "Primary Contact: +91-11-41046861",
        "Advisory Desk: +91-11-41046861",
      ],
    },
    {
      icon: Mail,
      title: "Electronic Support",
      lines: [
        "General Info: info@rajsons.online",
        "Corporate: rajsons_securities@rediffmail.com",
      ],
    },
    {
      icon: Clock,
      title: "Market Hours",
      lines: [
        "Trading Desk: Mon - Fri | 9:00 AM - 5:30 PM",
        "Office Admin: Mon - Sat | 9:30 AM - 6:00 PM",
        "Closed on National & Exchange holidays.",
      ],
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitError("Form is not configured yet. Please email us directly at info@rajsons.online.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New website inquiry: ${formData.subject}`,
          from_name: "Rajsons Securities Website",
          name: formData.name,
          mobile: formData.mobile,
          email: formData.email,
          inquiry_subject: formData.subject,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setFormSubmitted(true);
        setFormData({ name: "", mobile: "", email: "", subject: "", message: "" });
      } else {
        setSubmitError(data.message || "Something went wrong. Please try again or email us directly.");
      }
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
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
            Contact Rajsons Securities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg"
          >
            Have queries about demat accounts, advisory solutions, or partner options? Get in touch with our team.
          </motion.p>
        </div>
      </section>

      {/* Main Grid: Details Left, Form Right */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Details & Google Map (Left) */}
          <div className="lg:col-span-6 space-y-12">
            
            {/* Contact details grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;
                return (
                  <div key={detail.title} className="bg-white border border-slate-200/50 p-6 rounded-xl shadow-sm space-y-4">
                    <div className="p-2.5 bg-brand-teal/5 text-brand-teal rounded-lg w-fit">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-brand-blue text-sm uppercase tracking-wider mb-2">{detail.title}</h4>
                      <div className="space-y-1">
                        {detail.lines.map((line, lIdx) => (
                          <p key={lIdx} className="text-xs text-slate-500 leading-relaxed">{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Google Map Embed */}
            <div className="space-y-4">
              <h3 className="text-xl font-extrabold text-brand-blue">Find Our Office</h3>
              <div className="h-1 w-12 bg-brand-gold rounded-full" />
              <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-200 shadow-md relative">
                {/* Embed live map using standard coordinates for Nehru Place */}
                <iframe
                  title="Rajsons Securities Office Location"
                  src="https://maps.google.com/maps?q=306%20Ashok%20Bhawan,%2093%20Nehru%20Place,%20New%20Delhi&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

          </div>

          {/* Form (Right) */}
          <div className="lg:col-span-6 bg-white border border-slate-200/85 rounded-2xl p-8 shadow-lg lg:sticky lg:top-24">
            
            {/* Tab Switcher */}
            <div className="flex border-b border-slate-100 pb-4 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('message')}
                className={`flex-1 pb-3 text-sm font-extrabold border-b-2 text-center transition-all ${
                  activeTab === 'message'
                    ? 'border-brand-teal text-brand-teal'
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                Send Message
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('schedule')}
                className={`flex-1 pb-3 text-sm font-extrabold border-b-2 text-center transition-all ${
                  activeTab === 'schedule'
                    ? 'border-brand-teal text-brand-teal'
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                Book Advisory Call
              </button>
            </div>

            {activeTab === 'message' ? (
              formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-4"
                >
                  <div className="w-16 h-16 bg-brand-teal/10 text-brand-teal rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-brand-blue">Inquiry Submitted!</h3>
                  <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Thank you for contacting Rajsons Securities. Our customer support desk has received your ticket and will reply via email/call shortly.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs text-brand-teal hover:underline font-bold mt-4 block mx-auto"
                  >
                    Submit another inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-brand-blue">Submit An Inquiry</h3>
                    <p className="text-slate-400 text-xs mt-1">Fill out the form below, and we will get back to you as soon as possible.</p>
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
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        placeholder="10-digit mobile"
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
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Subject</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-teal transition-colors"
                      placeholder="Demat opening, advisory, etc."
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-teal transition-colors resize-none"
                      placeholder="Detail your request here..."
                    />
                  </div>

                  {submitError && (
                    <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                      {submitError}
                    </p>
                  )}

                  {/* CTA Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-teal hover:bg-brand-teal-light text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                  </button>
                </form>
              )
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-2xl font-extrabold text-brand-blue">Book Advisory Call</h3>
                  <p className="text-slate-400 text-xs mt-1">Select a convenient date and time to schedule a live Zoom or phone consultation, powered by Zyncro.</p>
                </div>
                <div className="h-0.5 bg-slate-100" />
                <ZyncroBookingInline />
              </motion.div>
            )}
          </div>

        </div>
      </section>

      {/* Compliance escalation contact */}
      <section className="bg-slate-100 py-16 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="flex justify-center text-amber-500">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <h3 className="text-brand-blue font-extrabold text-lg">Grievance Escalation Matrix</h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              For unresolved complaints or queries, clients can view our detailed escalation matrix or contact regulatory bodies. We are committed to resolving your concerns in a time-bound manner.
            </p>
            
            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setIsMatrixOpen(!isMatrixOpen)}
                className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue/90 text-white font-bold px-4 py-2.5 rounded-xl shadow-md transition-all duration-200 text-xs cursor-pointer"
              >
                {isMatrixOpen ? (
                  <>
                    Hide Detailed Matrix <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    View Detailed Matrix <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
              
              <a
                href="/files/INVESTOR GRIEVANCES ESCLATION MATRIX.docx"
                download
                className="inline-flex items-center gap-2 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 hover:bg-slate-50 font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all duration-200 text-xs"
              >
                <Download className="w-3.5 h-3.5 text-brand-teal" /> Download Matrix (.docx)
              </a>
            </div>
          </div>

          {/* Collapsible Grievance Matrix details */}
          <AnimatePresence initial={false}>
            {isMatrixOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden space-y-6"
              >
                {/* Table for larger screens */}
                <div className="hidden md:block overflow-x-auto bg-white rounded-xl border border-slate-200 shadow-sm">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                    <thead className="bg-brand-blue text-white">
                      <tr>
                        <th scope="col" className="px-5 py-3 font-extrabold uppercase">Escalation Level</th>
                        <th scope="col" className="px-5 py-3 font-extrabold uppercase">Contact Person</th>
                        <th scope="col" className="px-5 py-3 font-extrabold uppercase">Address</th>
                        <th scope="col" className="px-5 py-3 font-extrabold uppercase">Contact No.</th>
                        <th scope="col" className="px-5 py-3 font-extrabold uppercase">Email ID</th>
                        <th scope="col" className="px-5 py-3 font-extrabold uppercase">Working Hours</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {escalationMatrix.map((item, index) => (
                        <tr key={index} className="hover:bg-slate-50/80 transition-colors">
                          <td className="px-5 py-3 font-bold text-brand-blue">{item.level}</td>
                          <td className="px-5 py-3 font-semibold text-slate-700">{item.person}</td>
                          <td className="px-5 py-3 text-slate-500 max-w-[180px]">{item.address}</td>
                          <td className="px-5 py-3 font-mono font-semibold text-slate-700">{item.contact}</td>
                          <td className="px-5 py-3 text-brand-teal font-semibold">
                            <a href={`mailto:${item.email}`} className="hover:underline">{item.email}</a>
                          </td>
                          <td className="px-5 py-3 text-slate-500 whitespace-nowrap">{item.hours}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Cards for mobile view */}
                <div className="grid grid-cols-1 gap-4 md:hidden">
                  {escalationMatrix.map((item, index) => (
                    <div key={index} className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-1.5">
                        <span className="text-[10px] font-bold text-brand-teal uppercase">Level {index + 1}</span>
                        <span className="text-xs font-extrabold text-brand-blue">{item.level}</span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-1 text-[11px]">
                        <span className="text-slate-400 font-bold uppercase">Contact:</span>
                        <span className="col-span-2 text-slate-700 font-semibold">{item.person}</span>
                        
                        <span className="text-slate-400 font-bold uppercase">Phone:</span>
                        <span className="col-span-2 font-mono text-slate-700 font-semibold">{item.contact}</span>
                        
                        <span className="text-slate-400 font-bold uppercase">Email:</span>
                        <span className="col-span-2 text-brand-teal font-semibold break-all">
                          <a href={`mailto:${item.email}`} className="hover:underline">{item.email}</a>
                        </span>
                        
                        <span className="text-slate-400 font-bold uppercase">Hours:</span>
                        <span className="col-span-2 text-slate-500">{item.hours}</span>
                        
                        <span className="text-slate-400 font-bold uppercase">Address:</span>
                        <span className="col-span-2 text-slate-500 leading-normal">{item.address}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Regulatory Portals Section */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-xs space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-extrabold text-brand-blue">Regulator Redressal Portals</h4>
                    <p className="text-[11px] text-slate-500">
                      In the absence of a response or if your complaint is not addressed to your satisfaction, you may lodge a complaint directly with the regulatory authorities:
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <a
                      href="https://scores.sebi.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between bg-slate-50 hover:bg-brand-blue hover:text-white p-4 rounded-xl border border-slate-200 transition-all duration-300"
                    >
                      <div className="space-y-1">
                        <div className="text-[11px] font-extrabold text-brand-teal group-hover:text-brand-gold">SEBI SCORES</div>
                        <p className="text-[10px] text-slate-400 group-hover:text-slate-300 leading-relaxed">
                          Lodge complaint on SEBI SCORES portal.
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-brand-blue group-hover:text-white mt-3">
                        Lodge with SEBI <ExternalLink className="w-3 h-3" />
                      </div>
                    </a>

                    <a
                      href="https://investorhelpline.nseindia.com/NICEPLUS/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between bg-slate-50 hover:bg-brand-blue hover:text-white p-4 rounded-xl border border-slate-200 transition-all duration-300"
                    >
                      <div className="space-y-1">
                        <div className="text-[11px] font-extrabold text-brand-teal group-hover:text-brand-gold">NSE NICEPLUS</div>
                        <p className="text-[10px] text-slate-400 group-hover:text-slate-300 leading-relaxed">
                          File grievance directly with NSE Exchange.
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-brand-blue group-hover:text-white mt-3">
                        Lodge with NSE <ExternalLink className="w-3 h-3" />
                      </div>
                    </a>

                    <a
                      href="https://bsecrs.bseindia.com/ecomplaint/frmInvestorHome.aspx"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between bg-slate-50 hover:bg-brand-blue hover:text-white p-4 rounded-xl border border-slate-200 transition-all duration-300"
                    >
                      <div className="space-y-1">
                        <div className="text-[11px] font-extrabold text-brand-teal group-hover:text-brand-gold">BSE e-Complaint</div>
                        <p className="text-[10px] text-slate-400 group-hover:text-slate-300 leading-relaxed">
                          Submit grievance directly with BSE Exchange.
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-brand-blue group-hover:text-white mt-3">
                        Lodge with BSE <ExternalLink className="w-3 h-3" />
                      </div>
                    </a>
                  </div>

                  <div className="bg-amber-50 border border-amber-100 p-3.5 rounded-lg flex gap-2 items-start">
                    <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-amber-800 leading-relaxed font-semibold">
                      Please quote your Service Ticket/Complaint Ref No. while raising your complaint at SEBI SCORES/Exchange portals to expedite routing.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

    </div>
  );
}

