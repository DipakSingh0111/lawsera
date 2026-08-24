"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="w-full min-h-[80vh] bg-[#fdfcfb] relative flex items-center justify-center overflow-hidden font-sans">
      {/* Subtle Background Plant (Left) */}
      <div className="absolute left-0 bottom-0 top-0 w-1/3 opacity-30 pointer-events-none z-0">
        {/* <Image 
          src="https://images.unsplash.com/photo-1505051508008-923feaf90263?q=80&w=800&auto=format&fit=crop"
          alt="Background Plant"
          fill
          className="object-cover object-left blur-sm"
        /> */}
      </div>

      {/* Main Content (Center) */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-2xl mt-12 md:mt-0">
        {/* Large 404 */}
        <h1 className="text-[120px] md:text-[160px] font-serif font-bold leading-none tracking-tight mb-2">
          <span className="text-[#0a2f2c]">4</span>
          <span className="text-[#cda872]">0</span>
          <span className="text-[#0a2f2c]">4</span>
        </h1>

        {/* Diamond Divider */}
        <div className="flex items-center gap-2 w-24 justify-center mb-6">
          <div className="h-[1px] bg-[#cda872] flex-1"></div>
          <div className="w-2 h-2 bg-[#cda872] rotate-45"></div>
          <div className="h-[1px] bg-[#cda872] flex-1"></div>
        </div>

        {/* Subtitle */}
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0a2f2c] mb-6">
          Page <span className="text-[#cda872]">Not</span> Found
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-[16px] font-medium leading-relaxed max-w-md mx-auto mb-6">
          The page you're looking for doesn't exist
          <br className="hidden sm:block" /> or has been moved.
        </p>

        {/* Small line */}
        <div className="w-12 h-[2px] bg-[#cda872] mb-8"></div>

        {/* Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 px-8 py-4 bg-[#0a2f2c] text-white text-[13px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#0d3b38] transition-colors shadow-lg"
        >
          <ArrowLeft size={18} />
          BACK TO HOMEPAGE
        </Link>
      </div>
    </div>
  );
}
