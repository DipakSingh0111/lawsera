"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Scale, ChevronDown } from "lucide-react";
import { site, SectionProps, NavbarData } from "@/data";

export default function Navbar({
  data,
}: SectionProps<NavbarData> = {}) {
  const navbar = data || site.navbar;
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  return (
    <nav className="w-full bg-[#0d3b38] text-white shadow-lg">
      <div className="ls-container">
        <div className="flex items-center justify-between gap-3 lg:gap-4 h-[64px] sm:h-[72px] lg:h-[88px]">
          <Link
            href={navbar.logo.href}
            className="relative flex-shrink-0 h-10 sm:h-12 lg:h-14 w-[130px] sm:w-[168px] lg:w-[190px]"
            onClick={closeMenu}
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

          <div className="hidden lg:flex flex-1 items-center justify-end min-w-0">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {navbar.menuItems.map((item: any, index: number) => (
                <li key={index} className="group relative flex items-center">
                  <Link
                    href={item.href}
                    className="relative inline-flex items-center gap-1 h-10 px-2 xl:px-2.5 text-[13px] xl:text-sm font-semibold whitespace-nowrap text-white transition-colors duration-300 group-hover:text-[#cda872]"
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <ChevronDown
                        size={14}
                        className="flex-shrink-0 opacity-90 transition-transform duration-300 group-hover:text-[#cda872] group-hover:-rotate-180"
                      />
                    )}
                    {/* Animated Underline */}
                    <span className="absolute bottom-1.5 left-2 xl:left-2.5 right-2 xl:right-2.5 h-[2px] bg-[#cda872] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                  </Link>

                  {item.hasDropdown && item.dropdownItems && (
                    <div className="absolute left-0 top-full pt-2 min-w-[220px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      <ul className="bg-white text-[#0a2f2c] shadow-xl rounded-md overflow-hidden py-2 border border-gray-100 transform origin-top scale-y-95 group-hover:scale-y-100 transition-transform duration-300 ease-out">
                        {item.dropdownItems.map((subItem: any, i: number) => (
                          <li key={i}>
                            <Link
                              href={subItem.href}
                              className="block px-4 py-2.5 text-sm font-medium whitespace-nowrap border-l-2 border-transparent hover:border-[#cda872] hover:bg-[#0d3b38]/5 hover:pl-5 hover:text-[#cda872] transition-all duration-200"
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

          <div className="hidden lg:flex flex-shrink-0 items-center">
            <Link
              href={navbar.cta.href}
              className="inline-flex items-center justify-center gap-2 h-11 px-4 xl:px-5 bg-[#cda872] hover:bg-[#b8965f] text-white font-bold rounded-lg transition-colors duration-300 text-[11px] xl:text-xs tracking-wider whitespace-nowrap"
            >
              <Scale size={16} className="flex-shrink-0" />
              {navbar.cta.label}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden flex items-center justify-center w-10 h-10 hover:bg-[#0a2a28] rounded-md transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X size={24} className="text-white" />
            ) : (
              <Menu size={24} className="text-white" />
            )}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden border-t border-[#0a2a28] bg-[#0d3b38] max-h-[calc(100dvh-64px)] overflow-y-auto pb-5 pt-2 space-y-1">
            {navbar.menuItems.map((item: any, index: number) => {
              const hasDropdown = item.hasDropdown && item.dropdownItems?.length;
              const isExpanded = openDropdown === index;

              return (
                <div key={index}>
                  {hasDropdown ? (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(isExpanded ? null : index)
                      }
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-white hover:text-[#cda872] hover:bg-[#0a2a28] transition-colors rounded-md"
                      aria-expanded={isExpanded}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex items-center justify-between px-4 py-3 text-sm font-medium text-white hover:text-[#cda872] hover:bg-[#0a2a28] transition-colors rounded-md"
                      onClick={closeMenu}
                    >
                      <span>{item.label}</span>
                    </Link>
                  )}

                  {hasDropdown && isExpanded && (
                    <div className="pl-4 pb-2 space-y-1">
                      <Link
                        href={item.href}
                        className="block px-4 py-2 text-sm font-medium text-[#cda872] hover:text-white transition-colors"
                        onClick={closeMenu}
                      >
                        View all
                      </Link>
                      {item.dropdownItems.map((subItem: any, i: number) => (
                        <Link
                          key={i}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-[#cda872] transition-colors"
                          onClick={closeMenu}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href={navbar.cta.href}
              className="flex items-center justify-center gap-2 mx-4 mt-4 h-11 px-5 bg-[#cda872] hover:bg-[#b8965f] text-white font-bold rounded-lg transition-colors text-xs tracking-wider"
              onClick={closeMenu}
            >
              <Scale size={16} className="shrink-0" />
              <span className="truncate">{navbar.cta.label}</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
