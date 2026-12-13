import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";
import { ArrowUpRightIcon } from "@/components/Icons";
import { JOURNAL_POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Structural Journal",
  description:
    "Technical essays, concrete material research, and structural construction field notes from Shrheyas Structural Developers.",
};

export default function JournalPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="overlay" />

      <main className="flex-1">
        <PageBanner
          index="06"
          eyebrow="TECHNICAL JOURNAL"
          title="Field notes on structural engineering, concrete, and build velocity."
          subtitle="Insights authored by our structural principals, BIM leads, and site QA/QC specialists."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
        />

        <section className="py-20 sm:py-24 arch-grid-light">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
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
                <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
                      <span className="text-accent-dark">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="font-display text-2xl font-medium tracking-tight group-hover:text-accent-dark transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-ink-muted leading-relaxed">{post.excerpt}</p>
                  </div>
                  <div className="pt-4 border-t border-black/10 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em]">
                    <span className="text-ink-muted">
                      {post.author} · {post.date}
                    </span>
                    <ArrowUpRightIcon className="w-4 h-4 text-ink group-hover:text-accent-dark" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
