"use client";

import React from "react";
import Script from "next/script";

export default function ZyncroBookingInline() {
  return (
    <div className="w-full bg-white rounded-xl overflow-hidden min-h-[550px]">
      <div 
        data-zyncro-inline="" 
        data-zyncro-url="zyncro.in/rajsons/quick-meeting" 
        data-zyncro-color="#7c3aed" 
      />
      <Script 
        src="https://zyncro.in/embed.js" 
        strategy="lazyOnload" 
      />
    </div>
  );
}
