"use client";

import React, { useState } from "react";
import { TESTIMONIALS } from "@/lib/data";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <div className="bg-surface border border-black/12 p-8 sm:p-12 lg:p-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-9 space-y-6">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent-dark">
            Project Reference · {current.project}
          </div>
          <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight leading-[1.24] text-ink">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <div className="pt-2">
            <p className="font-display text-base font-semibold text-ink">
              {current.author}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted mt-1">
              {current.role} — {current.company}
            </p>
          </div>
        </div>

        <div className="lg:col-span-3 flex items-center lg:justify-end gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-11 h-11 border border-black/15 flex items-center justify-center hover:bg-obsidian hover:text-[#f4f2ee] hover:border-obsidian transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs tracking-[0.2em] px-2 text-ink-muted">
            0{index + 1} / 0{TESTIMONIALS.length}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="w-11 h-11 border border-black/15 flex items-center justify-center hover:bg-obsidian hover:text-[#f4f2ee] hover:border-obsidian transition-colors cursor-pointer"
          >
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
