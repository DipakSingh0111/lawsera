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
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 lg:gap-4 h-[72px] lg:h-[88px]">
          {/* Logo */}
          <Link
            href={navbar.logo.href}
            className="relative flex-shrink-0 h-11 sm:h-12 lg:h-14 w-[140px] sm:w-[168px] lg:w-[190px]"
          >
            {navbar.logo.image && (
              <Image
                src={navbar.logo.image}
                alt={navbar.logo.name}
                fill
                priority
                className="object-contain object-left"
                sizes="190px"
              />
            )}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex flex-1 items-center justify-end min-w-0">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {navbar.menuItems.map((item, index) => (
                <li key={index} className="group relative flex items-center">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 h-10 px-2 xl:px-2.5 text-[13px] xl:text-sm font-semibold whitespace-nowrap text-white hover:text-[#cda872] transition-colors duration-300"
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <ChevronDown
                        size={14}
                        className="flex-shrink-0 opacity-90 group-hover:text-[#cda872]"
                      />
                    )}
                  </Link>

                  {item.hasDropdown && item.dropdownItems && (
                    <div className="absolute left-0 top-full pt-2 min-w-[220px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <ul className="bg-white text-[#0a2f2c] shadow-xl rounded-md overflow-hidden py-2 border border-gray-100">
                        {item.dropdownItems.map((subItem, i) => (
                          <li key={i}>
                            <Link
                              href={subItem.href}
                              className="block px-4 py-2.5 text-sm font-medium whitespace-nowrap hover:bg-[#0d3b38]/5 hover:text-[#cda872] transition-colors"
                            >
                              {subItem.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex flex-shrink-0 items-center">
            <Link
              href={navbar.cta.href}
              className="inline-flex items-center justify-center gap-2 h-11 px-4 xl:px-5 bg-[#cda872] hover:bg-[#b8965f] text-white font-bold rounded-lg transition-colors duration-300 text-[11px] xl:text-xs tracking-wider whitespace-nowrap"
            >
              <Scale size={16} className="flex-shrink-0" />
              {navbar.cta.label}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 hover:bg-[#0a2a28] rounded-md transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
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
          <div className="lg:hidden border-t border-[#0a2a28] bg-[#0d3b38] pb-4 pt-2 space-y-1">
            {navbar.menuItems.map((item, index) => (
              <div key={index}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between px-4 py-3 text-sm font-medium text-white hover:text-[#cda872] hover:bg-[#0a2a28] transition-colors rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown size={16} />}
                </Link>
                {item.hasDropdown && item.dropdownItems && (
                  <div className="pl-6 pb-2 space-y-1">
                    {item.dropdownItems.map((subItem, i) => (
                      <Link
                        key={i}
                        href={subItem.href}
                        className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-[#cda872] transition-colors"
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
              className="flex items-center justify-center gap-2 mx-4 mt-4 h-11 px-5 bg-[#cda872] hover:bg-[#b8965f] text-white font-bold rounded-lg transition-colors text-xs tracking-wider whitespace-nowrap"
              onClick={() => setIsOpen(false)}
            >
              <Scale size={16} />
              {navbar.cta.label}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
