"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall, TrendingUp } from "lucide-react";
import Image from "next/image";

export function RajsonsLogo({ className = "h-10 md:h-12" }: { className?: string }) {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <Image
        src="/logo_cropped_full_transparent.png"
        alt="Rajsons Securities Logo"
        width={210}
        height={100}
        className="h-10 md:h-12 w-auto object-contain"
        priority
      />
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Services", path: "/services" },
    { name: "Downloads", path: "/downloads" },
    { name: "Partner With Us", path: "/partner-us" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-slate-200/80 shadow-sm ${
        isScrolled ? "py-2 md:py-2.5" : "py-3.5 md:py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 md:h-14">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <RajsonsLogo />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-brand-teal font-bold"
                      : "text-brand-blue hover:text-brand-teal"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#"
              data-zyncro-popup=""
              data-zyncro-url="zyncro.in/rajsons/quick-meeting"
              data-zyncro-color="#7c3aed"
              data-zyncro-text="Talk To Advisor"
              className="flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wider text-brand-blue-light hover:text-brand-teal transition-colors duration-200"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Talk To Advisor
            </a>
            <Link
              href="https://kyc.rajsons.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-brand-teal hover:bg-brand-teal-light text-white text-xs md:text-sm font-bold px-4 py-2 md:px-5 md:py-2.5 rounded-full shadow-md hover:shadow-brand-teal/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              <TrendingUp className="w-4 h-4" />
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-blue hover:text-brand-teal hover:bg-slate-100 transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-[68px] bg-white border-b border-slate-200 shadow-2xl transition-all duration-300 ease-in-out"
          id="mobile-menu"
        >
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-md text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-slate-100 text-brand-teal"
                      : "text-brand-blue hover:bg-slate-50 hover:text-brand-teal"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 px-4 border-t border-slate-200 flex flex-col gap-3">
              <a
                href="#"
                data-zyncro-popup=""
                data-zyncro-url="zyncro.in/rajsons/quick-meeting"
                data-zyncro-color="#7c3aed"
                data-zyncro-text="Talk To Advisor"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-semibold border border-slate-200 text-brand-blue-light hover:bg-slate-50 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                Talk To Advisor
              </a>
              <Link
                href="https://kyc.rajsons.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal-light text-white text-sm font-bold py-3 rounded-full shadow-lg"
              >
                <TrendingUp className="w-4 h-4" />
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
