import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeftIcon, ArrowUpRightIcon, CheckIcon } from "@/components/Icons";
import { PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="overlay" />

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 bg-obsidian text-[#f4f2ee] arch-grid-dark border-b border-white/12">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#a6a79f] hover:text-accent transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {project.index} / {project.category} · {project.status}
                </div>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.06]">
                  {project.title}
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-base text-[#d5d2ca] leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Image & Structural Spec Sheet */}
        <section className="py-16 sm:py-24 arch-grid-light border-b border-black/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
            <div className="relative aspect-[16/9] w-full bg-stone border border-black/12 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black/12 bg-surface divide-y sm:divide-y-0 sm:divide-x divide-black/12">
              {[
                { label: "Location & Year", value: `${project.location} (${project.year})` },
                { label: "Built-Up Scale", value: project.area },
                { label: "Structural System", value: project.structuralSystem },
                { label: "Maximum Clear Span", value: project.clearSpan },
              ].map((spec) => (
                <div key={spec.label} className="p-6 space-y-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle block">
                    {spec.label}
                  </span>
                  <span className="font-display text-lg font-medium text-ink block">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Technical Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-3">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-dark">
                    01 / SITE & STRUCTURAL CHALLENGE
                  </h2>
                  <p className="text-base sm:text-lg text-ink leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div className="space-y-3 pt-6 border-t border-black/12">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-dark">
                    02 / ENGINEERED SOLUTION
                  </h2>
                  <p className="text-base sm:text-lg text-ink leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                <div className="space-y-4 pt-6 border-t border-black/12">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent-dark">
                    03 / KEY OUTCOMES
                  </h2>
                  <ul className="space-y-3">
                    {project.highlights.map((item) => (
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
                    Structural Material Schedule
                  </h3>
                  <dl className="divide-y divide-black/10 text-sm">
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-ink-muted">Foundation</dt>
                      <dd className="font-medium text-ink text-right">{project.foundationType}</dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-ink-muted">Concrete Grade</dt>
                      <dd className="font-medium text-ink text-right">{project.concreteGrade}</dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-ink-muted">Delivery Status</dt>
                      <dd className="font-medium text-accent-dark text-right">{project.status}</dd>
                    </div>
                  </dl>
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-obsidian text-[#f4f2ee] font-mono text-xs uppercase tracking-[0.16em] hover:bg-accent hover:text-obsidian transition-colors"
                  >
                    <span>Discuss a Similar Build</span>
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Projects */}
        <section className="py-16 sm:py-20 bg-stone/40">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
            <h2 className="font-display text-2xl sm:text-3xl font-medium">
              More Built Structures
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group bg-surface border border-black/12 p-6 flex flex-col sm:flex-row gap-6 items-center hover:border-obsidian transition-colors"
                >
                  <div className="relative w-full sm:w-44 aspect-[4/3] shrink-0 bg-stone overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="200px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-2 flex-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-dark">
                      {item.category} · {item.year}
                    </span>
                    <h3 className="font-display text-xl font-medium group-hover:text-accent-dark transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono text-ink-muted">{item.location}</p>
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
