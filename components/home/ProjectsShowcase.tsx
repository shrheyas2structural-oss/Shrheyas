"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS, type ProjectCategory } from "@/lib/data";
import { ArrowUpRightIcon } from "@/components/Icons";

const FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Commercial",
  "Residential",
  "Infrastructure",
  "Industrial",
];

export default function ProjectsShowcase({
  limit,
  showFilter = true,
}: {
  limit?: number;
  showFilter?: boolean;
}) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selected);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="space-y-10">
      {showFilter && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/12 pb-5">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by sector">
            {FILTERS.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    active
                      ? "bg-obsidian text-[#f4f2ee] border-obsidian"
                      : "bg-transparent text-ink-muted border-black/15 hover:border-ink hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-subtle">
            Showing {visibleProjects.length} {visibleProjects.length === 1 ? "Structure" : "Structures"}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {visibleProjects.map((project, idx) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className={`group block bg-surface border border-black/12 overflow-hidden transition-colors hover:border-obsidian ${
              idx % 2 === 1 && !limit ? "md:translate-y-6" : ""
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-stone">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 bg-obsidian/88 text-[#f4f2ee] font-mono text-[11px] uppercase tracking-[0.16em]">
                  {project.index} · {project.category}
                </span>
                <span className="px-3 py-1 bg-canvas/92 text-ink font-mono text-[11px] uppercase tracking-[0.14em]">
                  {project.year}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-medium tracking-tight group-hover:text-accent-dark transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle mt-1">
                    {project.location} · {project.area}
                  </p>
                </div>
                <span className="w-10 h-10 border border-black/15 flex items-center justify-center shrink-0 group-hover:bg-obsidian group-hover:text-[#f4f2ee] group-hover:border-obsidian transition-colors">
                  <ArrowUpRightIcon className="w-4 h-4" />
                </span>
              </div>

              <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
                {project.summary}
              </p>

              <div className="pt-4 border-t border-black/10 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                    Structural System
                  </span>
                  <span className="font-medium text-ink mt-0.5 block truncate">
                    {project.structuralSystem}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                    Clear Span
                  </span>
                  <span className="font-medium text-ink mt-0.5 block truncate">
                    {project.clearSpan}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
