"use client";

import { useEffect } from "react";

// Declare Zyncro property on window to prevent TypeScript compilation errors
declare global {
  interface Window {
    Zyncro?: {
      floating: (config: { url: string; text: string; color: string }) => void;
      popup: (config: { url: string }) => void;
    };
  }
}

export default function ZyncroBooking() {
  useEffect(() => {
    const mount = () => {
      if (window.Zyncro) {
        window.Zyncro.floating({ 
          url: "zyncro.in/rajsons/contact-us", 
          text: "Book a call", 
          color: "#7c3aed" 
        });
      }
    };

    if (window.Zyncro) {
      mount();
      return;
    }

    const s = document.createElement("script");
    s.src = "https://zyncro.in/embed.js";
    s.async = true;
    s.onload = mount;
    document.body.appendChild(s);

    return () => {
      // Clean up script if component unmounts (optional, but good practice)
      if (document.body.contains(s)) {
        document.body.removeChild(s);
      }
    };
  }, []);

  return null;
}
