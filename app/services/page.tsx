import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";
import { PROCESS_STEPS, SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Structural RCC engineering, commercial EPC construction, luxury architectural residences, and seismic retrofitting services.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="overlay" />

      <main className="flex-1">
        <PageBanner
          index="02"
          eyebrow="PRACTICE DISCIPLINES"
          title="End-to-end structural engineering and build capabilities."
          subtitle="From borehole feasibility and post-tensioned finite-element modeling to full-scale turnkey execution."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        />

        <section className="py-20 sm:py-24 arch-grid-light border-b border-black/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="bg-surface border border-black/12 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto bg-stone">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-dark">
                      {service.index} / {service.leadTime}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {service.standards.map((std) => (
                        <span
                          key={std}
                          className="px-2.5 py-1 bg-canvas border border-black/10 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                        >
                          {std}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                        <CheckIcon className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-ink-muted max-w-md">
                      <span className="font-mono uppercase text-ink mr-1.5">Ideal For:</span>
                      {service.idealFor}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-obsidian text-[#f4f2ee] font-mono text-xs uppercase tracking-[0.16em] hover:bg-accent hover:text-obsidian transition-colors"
                    >
                      <span>View Scope</span>
                      <ArrowUpRightIcon className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Execution Workflow */}
        <section className="py-20 sm:py-24 bg-stone/40">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight">
              Standard Engineering & Site Governance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step) => (
                <div key={step.index} className="bg-surface border border-black/12 p-7 space-y-4">
                  <span className="font-display text-3xl font-medium text-accent-dark block">
                    {step.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{step.description}</p>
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
