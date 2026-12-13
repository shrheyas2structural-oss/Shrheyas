"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY_INFO } from "@/lib/data";
import { ArrowUpRightIcon, BrandMark } from "./Icons";

const NAV_LINKS = [
  { index: "01", label: "Home", href: "/" },
  { index: "02", label: "About", href: "/about" },
  { index: "03", label: "Services", href: "/services" },
  { index: "04", label: "Projects", href: "/projects" },
  { index: "05", label: "Journal", href: "/journal" },
  { index: "06", label: "Contact", href: "/contact" },
];

export default function Header({
  variant = "overlay",
}: {
  variant?: "overlay" | "solid";
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const drawerOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const useLightText = variant === "overlay" && !scrolled && !drawerOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || variant === "solid"
            ? "bg-canvas/92 backdrop-blur-md border-b border-black/10 text-ink"
            : "bg-transparent border-b border-white/15 text-[#f4f2ee]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-center gap-3.5 group focus:outline-none"
            aria-label="Shrheyas Structural Developers Home"
          >
            <BrandMark
              className={`w-8 h-8 transition-transform duration-300 group-hover:scale-95 ${
                useLightText ? "text-[#f4f2ee]" : "text-ink"
              }`}
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-base sm:text-lg font-semibold tracking-[0.14em] uppercase">
                {COMPANY_INFO.shortName}
              </span>
              <span
                className={`font-mono text-[10px] tracking-[0.2em] uppercase mt-1 ${
                  useLightText ? "text-[#d5d2ca]" : "text-ink-muted"
                }`}
              >
                Structural Developers
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-xs font-mono uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "text-accent"
                      : useLightText
                        ? "text-[#f4f2ee]/85 hover:text-white"
                        : "text-ink/80 hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/contact"
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-[0.14em] border transition-colors ${
                useLightText
                  ? "border-white/30 text-[#f4f2ee] hover:bg-accent hover:border-accent hover:text-obsidian"
                  : "border-ink/25 text-ink hover:bg-obsidian hover:border-obsidian hover:text-[#f4f2ee]"
              }`}
            >
              <span>Request Quote</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setOpenPathname((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 border text-xs font-mono uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                drawerOpen
                  ? "border-white/25 text-[#f4f2ee] bg-obsidian"
                  : useLightText
                    ? "border-white/30 text-[#f4f2ee] hover:border-white"
                    : "border-ink/20 text-ink hover:border-ink"
              }`}
            >
              <span className="hidden md:inline">{drawerOpen ? "Close" : "Menu"}</span>
              <span className="flex flex-col gap-1.5 w-4" aria-hidden="true">
                <span
                  className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    drawerOpen ? "translate-y-[3.75px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    drawerOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Moork-style Full-Screen Editorial Drawer Menu */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-40 bg-obsidian text-[#f4f2ee] arch-grid-dark transition-all duration-500 ${
          drawerOpen
            ? "opacity-100 pointer-events-auto visible"
            : "opacity-0 pointer-events-none invisible"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-12 h-full flex flex-col justify-between overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start my-auto">
            <div className="lg:col-span-7 flex flex-col divide-y divide-white/10 border-y border-white/10">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenPathname(null)}
                    className="group flex items-baseline justify-between py-4 sm:py-5 transition-colors"
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="font-mono text-xs text-accent tracking-widest">
                        {item.index}
                      </span>
                      <span
                        className={`font-display text-3xl sm:text-5xl font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-3 ${
                          active ? "text-accent" : "text-[#f4f2ee]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRightIcon className="w-6 h-6 text-[#a6a79f] group-hover:text-accent transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                );
              })}
            </div>

            <div className="lg:col-span-5 lg:pl-10 flex flex-col gap-8">
              <div className="border border-white/15 bg-obsidian-light p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">
                  Engineering Desk
                </p>
                <p className="text-lg sm:text-xl font-display text-[#f4f2ee] leading-snug mb-6">
                  Planning a commercial tower, industrial plant, or custom architectural residence?
                </p>
                <Link
                  href="/contact"
                  onClick={() => setOpenPathname(null)}
                  className="inline-flex items-center gap-3 px-5 py-3 bg-accent text-obsidian font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#c8a273] transition-colors"
                >
                  <span>Schedule Consultation</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a6a79f] mb-2">
                    Headquarters
                  </p>
                  <p className="text-[#f4f2ee]/90 leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a6a79f] mb-2">
                    Direct Contact
                  </p>
                  <p className="text-[#f4f2ee]/90">{COMPANY_INFO.phone}</p>
                  <p className="text-accent mt-1">{COMPANY_INFO.email}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-xs font-mono uppercase tracking-[0.16em] text-[#a6a79f]">
            <span>{COMPANY_INFO.name}</span>
            <span>{COMPANY_INFO.coordinates}</span>
          </div>
        </div>
      </div>
    </>
  );
}
