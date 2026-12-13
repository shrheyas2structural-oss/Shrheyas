import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";
import SectionHeader from "@/components/SectionHeader";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";
import { COMPANY_INFO, KEY_METRICS, LEADERSHIP_TEAM } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Studio",
  description:
    "Learn about Shrheyas Structural Developers—principal-led structural engineering, safety governance, and turnkey construction since 2008.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="overlay" />

      <main className="flex-1">
        <PageBanner
          index="01"
          eyebrow="PRACTICE & ETHOS"
          title="Engineering permanence from foundation pile to skyline."
          subtitle="Founded in 2008, Shrheyas Structural Developers unites analytical structural design with disciplined civil and steel construction."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        />

        {/* Narrative + Studio Photo */}
        <section className="py-20 sm:py-24 arch-grid-light border-b border-black/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative aspect-[4/3] bg-stone border border-black/12 overflow-hidden">
              <Image
                src="/images/studio-workspace.jpg"
                alt="Shrheyas Structural Developers engineering workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-dark">
                SINCE {COMPANY_INFO.founded}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.14]">
                Built on principal-led structural accountability.
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                Most delays and cost overruns on complex builds trace back to a disconnect between
                design consultants and site contractors. Shrheyas bridges that divide—our structural
                engineers model every beam, post-tensioned tendon, and steel gusset alongside our own
                project managers before excavation begins.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  "In-house ETABS, SAFE, and Revit BIM Level 400 modeling unit",
                  "Dedicated QA/QC concrete cube testing & NDT instrumentation",
                  "Transparent open-book BOQ costing and milestone schedule tracking",
                  "Zero-compromise ISO 45001 occupational safety compliance",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink">
                    <CheckIcon className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Metrics Band */}
        <section className="bg-surface border-b border-black/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label} className="p-8 sm:p-10 space-y-2">
                <span className="font-display text-4xl sm:text-5xl font-semibold text-ink">
                  {metric.value}
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-dark font-semibold">
                  {metric.label}
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-20 sm:py-24 arch-grid-light">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <SectionHeader
              index="02"
              eyebrow="LEADERSHIP"
              title="Principals leading design and site operations."
              action={
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:text-accent-dark transition-colors"
                >
                  <span>Meet With Us</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Link>
              }
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {LEADERSHIP_TEAM.map((member) => (
                <div
                  key={member.name}
                  className="bg-surface border border-black/12 p-8 space-y-4"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {member.name}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-dark mt-1">
                        {member.role}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-canvas border border-black/10 font-mono text-xs text-ink-muted shrink-0">
                      {member.experience}
                    </span>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
