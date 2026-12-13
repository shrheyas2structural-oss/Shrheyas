"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_SLIDES } from "@/lib/data";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Featured Structural Works"
      className="relative min-h-[88vh] lg:min-h-[94vh] bg-obsidian text-[#f4f2ee] flex flex-col justify-end overflow-hidden"
    >
      {/* Background Image Slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === activeIndex ? "opacity-100 z-0" : "opacity-0 -z-10"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={idx === 0}
            sizes="100vw"
            className={`object-cover object-center ${
              idx === activeIndex ? "animate-slow-zoom" : ""
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/40" />
          <div className="absolute inset-0 arch-grid-dark opacity-50" />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-3 border border-white/20 bg-obsidian/50 backdrop-blur-sm px-3.5 py-1.5">
              <span className="w-2 h-2 bg-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e6e3dc]">
                {current.eyebrow}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium tracking-[-0.02em] leading-[1.03] max-w-4xl">
              {current.title}
            </h1>

            <p className="text-base sm:text-lg text-[#d5d2ca] max-w-2xl leading-relaxed">
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={current.href}
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-accent text-obsidian font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#c8a273] transition-colors"
              >
                <span>Explore Project</span>
                <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-6 py-3.5 border border-white/30 bg-obsidian/40 backdrop-blur-sm text-[#f4f2ee] font-mono text-xs uppercase tracking-[0.16em] hover:border-white hover:bg-white/10 transition-colors"
              >
                <span>Request Consultation</span>
              </Link>
            </div>
          </div>

          {/* Right Slide Controls */}
          <div className="lg:col-span-4 flex flex-col lg:items-end justify-end gap-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured project"
                className="w-11 h-11 border border-white/25 bg-obsidian/50 backdrop-blur-sm flex items-center justify-center hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                <ArrowLeftIcon className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs tracking-[0.2em] px-2 text-[#d5d2ca]">
                {current.index} / 0{HERO_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured project"
                className="w-11 h-11 border border-white/25 bg-obsidian/50 backdrop-blur-sm flex items-center justify-center hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Telemetry Strip */}
        <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center text-xs font-mono uppercase tracking-[0.16em]">
          <div className="flex items-center gap-3 text-[#d5d2ca]">
            <span className="text-accent">LOC</span>
            <span>{current.location}</span>
          </div>
          <div className="flex items-center gap-3 text-[#d5d2ca]">
            <span className="text-accent">SPEC</span>
            <span>{current.spec}</span>
          </div>
          <div className="flex items-center sm:justify-end gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select slide ${slide.index}`}
                className={`h-1.5 transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-10 bg-accent"
                    : "w-4 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
