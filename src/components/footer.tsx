import React from "react";
import Link from "next/link";
import { RajsonsLogo } from "./navbar";
import { Facebook, Twitter, Linkedin, Youtube, Instagram, ShieldCheck, ArrowRight } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Services", path: "/services" },
    { name: "Downloads", path: "/downloads" },
    { name: "Partner With Us", path: "/partner-us" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  const usefulLinks = [
    { name: "National Stock Exchange (NSE)", url: "https://www.nseindia.com" },
    { name: "Bombay Stock Exchange (BSE)", url: "https://www.bseindia.com" },
    { name: "Securities & Exchange Board of India (SEBI)", url: "https://www.sebi.gov.in" },
    { name: "National Securities Depository Limited (NSDL)", url: "https://www.nsdl.co.in" },
    { name: "Central Depository Services Limited (CDSL)", url: "https://www.cdslindia.com" },
    { name: "Reserve Bank of India (RBI)", url: "https://www.rbi.org.in" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, url: "https://facebook.com/rajsons" },
    { name: "Twitter", icon: Twitter, url: "https://twitter.com/rajsons" },
    { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/company/rajsons" },
    { name: "YouTube", icon: Youtube, url: "https://youtube.com/@rajsons" },
    { name: "Instagram", icon: Instagram, url: "https://instagram.com/rajsons" },
  ];

  return (
    <footer className="bg-[#DDE2E5] text-slate-700 pt-16 pb-8 border-t border-slate-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-300">
          
          {/* Column 1: Company Profile & Reg Details */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-block">
              <RajsonsLogo />
            </Link>
            <p className="text-xs text-slate-600 leading-relaxed mt-2">
              Empowering Indian investors to build and sustain long-term wealth since 1995. Professional broking and wealth management solutions.
            </p>
            <div className="space-y-1.5 text-xs border-l-2 border-brand-teal pl-3 mt-2">
              <div className="font-bold text-brand-blue">Company Identifiers:</div>
              <div>SEBI Reg. No.: <span className="text-brand-blue font-mono font-bold">INZ000217932</span></div>
              <div>NSE Member Code: <span className="text-brand-blue font-mono font-bold">08118</span></div>
              <div>CIN: <span className="text-brand-blue font-mono font-bold">U74899DL1995PLC064658</span></div>
            </div>
            
            {/* Jago Grahak Jago Trust Banner */}
            <div className="mt-1 pl-3">
              <a
                href="/files/JagoGrahakJago.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:opacity-90 transition-opacity"
                title="View SEBI Jago Grahak Jago Investor Awareness PDF"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/JAGO_GRAHAK_JAGO.gif"
                  alt="Jago Grahak Jago - Investor Awareness"
                  className="h-16 md:h-20 w-auto object-contain rounded-lg border border-slate-300 bg-white p-1"
                />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-brand-blue font-extrabold tracking-wide uppercase text-xs border-b border-slate-300 pb-2">
              Site Map
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="hover:text-brand-teal transition-colors flex items-center gap-1 group font-bold text-slate-700"
                  >
                    <ArrowRight className="w-3 h-3 text-brand-teal opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Useful Regulatory Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-brand-blue font-extrabold tracking-wide uppercase text-xs border-b border-slate-300 pb-2">
              Useful Links
            </h3>
            <ul className="space-y-2 text-xs">
              {usefulLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-teal transition-colors block font-semibold text-slate-700"
                  >
                    • {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact summary & Social */}
          <div className="flex flex-col gap-5">
            <h3 className="text-brand-blue font-extrabold tracking-wide uppercase text-xs border-b border-slate-300 pb-2">
              Follow Us
            </h3>
            <div className="text-xs space-y-2 text-slate-600">
              <p>
                <strong className="text-brand-blue">Office Address:</strong><br />
                306 Ashok Bhawan, 93 Nehru Place,<br />
                New Delhi - 110019, India.
              </p>
              <p>
                <strong className="text-brand-blue">Phone:</strong> +91-11-41046861<br />
                <strong className="text-brand-blue">Email:</strong> info@rajsons.online<br />
                <span className="text-[10px] text-slate-500">rajsons_securities@rediffmail.com</span>
              </p>
            </div>
            
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-slate-300/40 text-brand-blue hover:bg-brand-teal hover:text-white flex items-center justify-center transition-all duration-200"
                    aria-label={social.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Regulatory Disclaimers & Copyright */}
        <div className="pt-8 text-xs text-slate-600 space-y-6">
          <div className="flex gap-2 items-start bg-slate-300/20 p-4 rounded-lg border border-slate-300/60">
            <ShieldCheck className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-brand-blue block">Disclaimer:</span>
              <p className="leading-relaxed">
                Investment in securities market are subject to market risks. Read all related documents carefully before investing. Brokerage will not exceed SEBI prescribed limits. Please refer to the Risk Disclosure Document issued by SEBI before trading.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left border-t border-slate-300 pt-6 text-[10px]">
            <p>
              Copyright &copy; {new Date().getFullYear()}. Rajsons Securities Limited (All Rights Reserved)
            </p>
            <p className="font-semibold">
              SEBI Registered Broker • NSE Member
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
