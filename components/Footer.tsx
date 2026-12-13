"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COMPANY_INFO, SERVICES } from "@/lib/data";
import { ArrowUpRightIcon, BrandMark, CheckIcon } from "./Icons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-obsidian text-[#f4f2ee] arch-grid-dark border-t border-white/10">
      {/* Top Architectural CTA Strip */}
      <div className="border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-4">
              09 / INITIATE A BUILD
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.06]">
              Have a structural vision?{" "}
              <span className="text-[#a6a79f]">Let&apos;s engineer it cleanly.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-4 px-7 py-4 bg-accent text-obsidian font-mono text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#c8a273] transition-colors"
            >
              <span>Request BOQ / Consultation</span>
              <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-6">
          <Link href="/" className="inline-flex items-center gap-3.5">
            <BrandMark className="w-8 h-8 text-[#f4f2ee]" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold tracking-[0.14em] uppercase">
                {COMPANY_INFO.shortName}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#a6a79f] mt-1">
                Structural Developers
              </span>
            </div>
          </Link>
          <p className="text-sm text-[#a6a79f] leading-relaxed max-w-sm">
            Structural engineering consultancy and turnkey construction firm delivering
            post-tensioned commercial towers, industrial campuses, and architectural concrete residences.
          </p>
          <div className="pt-2 space-y-1.5 text-xs font-mono text-[#d5d2ca]">
            <p>{COMPANY_INFO.address}</p>
            <p className="text-accent">{COMPANY_INFO.email}</p>
            <p>{COMPANY_INFO.phone}</p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a6a79f]">
            Navigation
          </p>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: "Home", href: "/" },
              { label: "About Studio", href: "/about" },
              { label: "Projects", href: "/projects" },
              { label: "Services", href: "/services" },
              { label: "Journal", href: "/journal" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[#d5d2ca] hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a6a79f]">
            Capabilities
          </p>
          <ul className="space-y-2.5 text-sm">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-[#d5d2ca] hover:text-accent transition-colors"
                >
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a6a79f]">
            Technical Dispatch
          </p>
          <p className="text-sm text-[#a6a79f] leading-relaxed">
            Quarterly structural briefs, project milestones, and material notes.
          </p>
          {subscribed ? (
            <div className="flex items-center gap-2.5 border border-accent/40 bg-accent/10 px-4 py-3 text-xs font-mono text-accent">
              <CheckIcon className="w-4 h-4 shrink-0" />
              <span>Subscribed to Shrheyas Technical Dispatch.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email address"
                aria-label="Work email address"
                className="w-full bg-obsidian-light border border-white/15 px-4 py-3 text-sm text-[#f4f2ee] placeholder:text-[#7a7b73] focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="w-full py-3 bg-white/8 border border-white/15 font-mono text-xs uppercase tracking-[0.18em] text-[#f4f2ee] hover:bg-accent hover:text-obsidian hover:border-accent transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#898a82]">
          <p>© 2026 {COMPANY_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>ISO 9001:2015</span>
            <span>IGBC MEMBER</span>
            <span>{COMPANY_INFO.coordinates}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
