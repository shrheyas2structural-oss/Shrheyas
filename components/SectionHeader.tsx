import React from "react";

export default function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  dark = false,
  action,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-current/12">
      <div className="lg:col-span-8 space-y-4">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
          <span className="text-accent">{index}</span>
          <span className={dark ? "text-[#a6a79f]" : "text-ink-subtle"}>/</span>
          <span className={dark ? "text-[#d5d2ca]" : "text-ink-muted"}>{eyebrow}</span>
        </div>
        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.08] ${
            dark ? "text-[#f4f2ee]" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </div>

      <div className="lg:col-span-4 flex flex-col lg:items-end gap-4">
        {description && (
          <p
            className={`text-sm sm:text-base leading-relaxed lg:text-right max-w-md ${
              dark ? "text-[#a6a79f]" : "text-ink-muted"
            }`}
          >
            {description}
          </p>
        )}
        {action}
      </div>
    </div>
  );
}
