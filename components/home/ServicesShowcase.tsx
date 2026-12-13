"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/data";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";

export default function ServicesShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = SERVICES[activeIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left Interactive Discipline Index */}
      <div className="lg:col-span-6 divide-y divide-black/12 border-y border-black/12">
        {SERVICES.map((service, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={service.slug}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`w-full text-left py-6 sm:py-7 px-2 sm:px-4 transition-colors flex items-start justify-between gap-6 cursor-pointer ${
                isActive ? "bg-surface" : "hover:bg-black/[0.02]"
              }`}
            >
              <div className="flex items-start gap-5">
                <span
                  className={`font-mono text-xs pt-1.5 tracking-widest ${
                    isActive ? "text-accent-dark font-semibold" : "text-ink-subtle"
                  }`}
                >
                  {service.index}
                </span>
                <div>
                  <h3
                    className={`font-display text-xl sm:text-2xl font-medium tracking-tight ${
                      isActive ? "text-ink" : "text-ink/80"
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed max-w-md">
                    {service.tagline}
                  </p>
                </div>
              </div>
              <span
                className={`mt-1 w-8 h-8 border flex items-center justify-center shrink-0 transition-colors ${
                  isActive
                    ? "border-obsidian bg-obsidian text-[#f4f2ee]"
                    : "border-black/15 text-ink-muted"
                }`}
              >
                <ArrowUpRightIcon className="w-4 h-4" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Active Detail Card */}
      <div className="lg:col-span-6 bg-surface border border-black/12 overflow-hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone">
          <Image
            src={activeService.image}
            alt={activeService.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute top-4 left-4 bg-obsidian/90 text-[#f4f2ee] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em]">
            {activeService.index} / {activeService.leadTime}
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap gap-2">
            {activeService.standards.map((std) => (
              <span
                key={std}
                className="px-2.5 py-1 bg-canvas border border-black/10 font-mono text-[11px] uppercase tracking-wider text-ink-muted"
              >
                {std}
              </span>
            ))}
          </div>

          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {activeService.description}
          </p>

          <ul className="space-y-2.5 border-t border-black/10 pt-5">
            {activeService.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ink">
                <CheckIcon className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-black/10">
            <span className="font-mono text-xs text-ink-subtle uppercase tracking-wider">
              Scope & Specifications
            </span>
            <Link
              href={`/services/${activeService.slug}`}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink font-semibold hover:text-accent-dark transition-colors"
            >
              <span>Inspect Capability</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
