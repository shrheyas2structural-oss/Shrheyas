import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeftIcon, ArrowUpRightIcon, CheckIcon } from "@/components/Icons";
import { SERVICES } from "@/lib/data";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.tagline,
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="overlay" />

      <main className="flex-1">
        <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 bg-obsidian text-[#f4f2ee] arch-grid-dark border-b border-white/12">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#a6a79f] hover:text-accent transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span>All Capabilities</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {service.index} / CAPABILITY SPECIFICATION
                </div>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.06]">
                  {service.title}
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-base text-[#d5d2ca] leading-relaxed">{service.tagline}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 arch-grid-light">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div className="relative aspect-[16/10] bg-stone border border-black/12 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-dark">
                  PRACTICE OVERVIEW
                </h2>
                <p className="text-base sm:text-lg text-ink leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-black/12">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-dark">
                  ENGINEERING DELIVERABLES
                </h2>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-ink">
                      <CheckIcon className="w-5 h-5 text-accent-dark shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface border border-black/12 p-8 space-y-6 sticky top-28">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-subtle">
                  Technical Compliance & Scope
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.standards.map((std) => (
                    <span
                      key={std}
                      className="px-3 py-1.5 bg-canvas border border-black/10 font-mono text-xs uppercase text-ink"
                    >
                      {std}
                    </span>
                  ))}
                </div>
                <dl className="divide-y divide-black/10 text-sm">
                  <div className="py-3.5 space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      Typical Engagement Window
                    </dt>
                    <dd className="font-medium text-ink">{service.leadTime}</dd>
                  </div>
                  <div className="py-3.5 space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      Optimal Application
                    </dt>
                    <dd className="text-ink-muted leading-relaxed">{service.idealFor}</dd>
                  </div>
                </dl>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-obsidian text-[#f4f2ee] font-mono text-xs uppercase tracking-[0.16em] hover:bg-accent hover:text-obsidian transition-colors"
                >
                  <span>Request Scope Proposal</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
