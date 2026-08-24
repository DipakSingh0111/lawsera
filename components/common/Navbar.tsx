"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Scale, ChevronDown } from "lucide-react";
import { navbar } from "@/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-[#0d3b38] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center h-20 lg:h-24">
          {/* Logo */}
          <Link
            href={navbar.logo.href}
            className="flex-shrink-0 flex items-center"
          >
            {navbar.logo.image && (
              <div className="relative w-40 sm:w-48 h-12 sm:h-14">
                <Image
                  src={navbar.logo.image}
                  alt={navbar.logo.name}
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            )}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navbar.menuItems.map((item, index) => (
              <div key={index} className="group relative">
                <Link
                  href={item.href}
                  className="px-4 py-2 text-base font-semibold text-white hover:text-[#cda872] transition-colors duration-300 flex items-center gap-1 relative"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <ChevronDown
                      size={14}
                      className="group-hover:text-[#cda872]"
                    />
                  )}
                  <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-[#cda872] transition-all group-hover:w-full"></span>
                </Link>
                {item.hasDropdown && item.dropdownItems && (
                  <div className="absolute left-0 mt-2 min-w-[220px] bg-white text-black shadow-xl rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <ul className="py-2">
                      {item.dropdownItems.map((subItem, i) => (
                        <li key={i}>
                          <Link
                            href={subItem.href}
                            className="block px-4 py-2.5 text-base hover:bg-[#0d3b38]/5 hover:text-[#cda872] transition-colors"
                          >
                            {subItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex">
            <Link
              href={navbar.cta.href}
              className="flex items-center gap-2 px-5 py-3 bg-[#cda872] hover:bg-[#b8965f] text-white font-bold rounded-lg transition-all duration-300 text-xs tracking-wider"
            >
              <Scale size={18} />
              {navbar.cta.label}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 hover:bg-[#0a2a28] rounded-md transition-colors"
          >
            {isOpen ? (
              <X size={24} className="text-white" />
            ) : (
              <Menu size={24} className="text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-[#0a2a28] bg-[#0d3b38] pb-4 space-y-1">
            {navbar.menuItems.map((item, index) => (
              <div key={index}>
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-base font-medium text-white hover:text-[#cda872] hover:bg-[#0a2a28] transition-colors rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex items-center justify-between">
                    <span>{item.label}</span>
                    {item.hasDropdown && <ChevronDown size={16} />}
                  </div>
                </Link>
                {item.hasDropdown && item.dropdownItems && (
                  <div className="pl-6 pb-2 space-y-1">
                    {item.dropdownItems.map((subItem, i) => (
                      <Link
                        key={i}
                        href={subItem.href}
                        className="block px-4 py-2 text-base font-medium text-gray-300 hover:text-[#cda872] transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href={navbar.cta.href}
              className="flex items-center justify-center gap-2 mx-4 mt-4 px-5 py-3 bg-[#cda872] hover:bg-[#b8965f] text-white font-bold rounded-lg transition-all text-xs tracking-wider"
              onClick={() => setIsOpen(false)}
            >
              <Scale size={18} />
              {navbar.cta.label}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
