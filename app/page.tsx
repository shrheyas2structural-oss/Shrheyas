import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import HeroSlider from "@/components/home/HeroSlider";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import { ArrowUpRightIcon } from "@/components/Icons";
import {
  DISCIPLINE_MARQUEE,
  JOURNAL_POSTS,
  KEY_METRICS,
  PROCESS_STEPS,
} from "@/lib/data";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="overlay" />

      <main className="flex-1">
        {/* 00 / Full-Bleed Architectural Hero Slider */}
        <HeroSlider />

        {/* Architectural Discipline Ticker */}
        <div className="bg-obsidian text-[#f4f2ee] border-y border-white/12 py-4 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...DISCIPLINE_MARQUEE, ...DISCIPLINE_MARQUEE].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-10 shrink-0 font-mono text-xs uppercase tracking-[0.22em] text-[#d5d2ca]"
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 bg-accent" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        {/* 01 / Studio & Philosophy */}
        <section className="py-20 sm:py-28 arch-grid-light border-b border-black/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
            <SectionHeader
              index="01"
              eyebrow="WHO WE ARE"
              title="Where structural rigor meets architectural permanence."
              action={
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:text-accent-dark transition-colors"
                >
                  <span>About Shrheyas</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Link>
              }
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 relative">
                <div className="relative aspect-[4/3] bg-stone border border-black/12 overflow-hidden">
                  <Image
                    src="/images/studio-workspace.jpg"
                    alt="Shrheyas Structural Developers engineering studio and scale models"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-5 -right-5 bg-obsidian text-[#f4f2ee] px-6 py-4 border border-white/15">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Practice Established
                  </span>
                  <span className="font-display text-2xl font-medium">
                    Est. 2008 · Puducherry
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-8">
                <p className="font-display text-2xl sm:text-3xl font-normal leading-[1.3] tracking-tight text-ink">
                  Shrheyas Structural Developers bridges principal-led structural engineering with
                  disciplined site execution—turning complex commercial, industrial, and residential
                  blueprints into enduring built landmarks.
                </p>
                <p className="text-base text-ink-muted leading-relaxed">
                  Unlike conventional general contractors who treat structural drawings as static
                  paperwork, our engineers lead every pour, weld, and post-tensioning sequence in-house.
                  The result is leaner concrete framing, faster shell schedules, and zero compromises on
                  seismic safety or architectural finish.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-black/12">
                  {KEY_METRICS.map((metric) => (
                    <div key={metric.label} className="space-y-1.5">
                      <span className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                        {metric.value}
                      </span>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-dark font-medium">
                        {metric.label}
                      </p>
                      <p className="text-xs text-ink-muted leading-relaxed">
                        {metric.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / Core Capabilities */}
        <section className="py-20 sm:py-28 bg-stone/45 border-b border-black/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <SectionHeader
              index="02"
              eyebrow="CAPABILITIES"
              title="Integrated structural design and turnkey build disciplines."
              description="Select a practice area to review applicable engineering codes, deliverables, and typical project timelines."
              action={
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:text-accent-dark transition-colors"
                >
                  <span>All Services</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Link>
              }
            />

            <ServicesShowcase />
          </div>
        </section>

        {/* 03 / Selected Projects Portfolio */}
        <section className="py-20 sm:py-28 arch-grid-light border-b border-black/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <SectionHeader
              index="03"
              eyebrow="SELECTED WORKS"
              title="Built structures engineered for span, load, and longevity."
              action={
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-obsidian text-[#f4f2ee] font-mono text-xs uppercase tracking-[0.16em] hover:bg-accent hover:text-obsidian transition-colors"
                >
                  <span>View Full Portfolio</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Link>
              }
            />

            <ProjectsShowcase limit={4} showFilter={true} />
          </div>
        </section>

        {/* 04 / Engineering & Build Process (Dark Contrast Band) */}
        <section className="py-20 sm:py-28 bg-obsidian text-[#f4f2ee] arch-grid-dark border-b border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
            <SectionHeader
              index="04"
              eyebrow="EXECUTION METHODOLOGY"
              title="Four-stage engineering governance from soil core to handover."
              description="Predictable cost, structural transparency, and daily QA/QC sign-offs across every milestone."
              dark
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.index}
                  className="p-7 sm:p-8 flex flex-col justify-between gap-8 bg-obsidian/60 hover:bg-obsidian-light transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-medium text-accent">
                      {step.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a6a79f]">
                      {step.phase}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-display text-xl font-medium tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#a6a79f] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / Client Perspectives & Compliance */}
        <section className="py-20 sm:py-28 bg-stone/40 border-b border-black/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <SectionHeader
              index="05"
              eyebrow="CLIENT & ARCHITECT FEEDBACK"
              title="Trusted by institutional developers and design studios."
            />

            <TestimonialsCarousel />

            <div className="grid grid-cols-2 md:grid-cols-4 border border-black/12 bg-surface divide-y md:divide-y-0 md:divide-x divide-black/12">
              {[
                { code: "ISO 9001:2015", label: "Quality Management Certified" },
                { code: "IGBC PLATINUM", label: "Sustainable Green Construction" },
                { code: "IS 456 / EUROCODE 2", label: "Proof-Checked Structural Design" },
                { code: "ISO 45001", label: "Zero-Incident Site Safety" },
              ].map((badge) => (
                <div key={badge.code} className="p-6 text-center space-y-1">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink">
                    {badge.code}
                  </p>
                  <p className="text-xs text-ink-muted">{badge.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 / Technical Journal */}
        <section className="py-20 sm:py-28 arch-grid-light">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <SectionHeader
              index="06"
              eyebrow="STRUCTURAL JOURNAL"
              title="Field notes on engineering systems, concrete, and build speed."
              action={
                <Link
                  href="/journal"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:text-accent-dark transition-colors"
                >
                  <span>Read All Briefs</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Link>
              }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {JOURNAL_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/journal/${post.slug}`}
                  className="group bg-surface border border-black/12 flex flex-col overflow-hidden hover:border-obsidian transition-colors"
                >
                  <div className="relative aspect-[16/10] bg-stone overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                        <span className="text-accent-dark">{post.category}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="font-display text-xl font-medium tracking-tight group-hover:text-accent-dark transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-black/10 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-ink">
                      <span>{post.date}</span>
                      <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
