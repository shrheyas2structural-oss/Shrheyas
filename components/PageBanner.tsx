import React from "react";
import Link from "next/link";

export default function PageBanner({
  index,
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}: {
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 bg-obsidian text-[#f4f2ee] arch-grid-dark border-b border-white/12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#a6a79f]">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <span>/</span>}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-accent transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-accent">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              {index} / {eyebrow}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05]">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base text-[#d5d2ca] leading-relaxed">{subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
