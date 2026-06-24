import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import { RajsonsLogo } from "@/components/navbar";

export default function NotFound() {
  return (
    <div className="bg-gradient-financial min-h-[70vh] flex items-center justify-center px-4 py-20 text-slate-800">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="flex justify-center">
          <RajsonsLogo />
        </div>

        <p className="text-7xl sm:text-8xl font-extrabold text-brand-blue tracking-tight font-mono">
          404
        </p>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-blue">
          Page Not Found
        </h1>

        <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
          The page you are looking for may have been moved, removed, or never existed. Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal-light text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-brand-teal/20 transition-all duration-200 hover:-translate-y-0.5"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/contact-us"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent border border-slate-300 hover:border-brand-teal hover:text-brand-teal text-slate-600 font-bold px-7 py-3.5 rounded-full transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
