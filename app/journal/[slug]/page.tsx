import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeftIcon } from "@/components/Icons";
import { JOURNAL_POSTS } from "@/lib/data";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="overlay" />

      <main className="flex-1">
        <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 bg-obsidian text-[#f4f2ee] arch-grid-dark border-b border-white/12">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-8 space-y-6">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#a6a79f] hover:text-accent transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span>All Technical Briefs</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">
              <span>{post.category}</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.08]">
              {post.title}
            </h1>

            <p className="text-sm font-mono text-[#d5d2ca]">
              By {post.author} — {post.authorRole}
            </p>
          </div>
        </section>

        <article className="py-16 sm:py-20 arch-grid-light">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="relative aspect-[16/9] bg-stone border border-black/12 overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
                className="object-cover"
              />
            </div>

            <p className="font-display text-xl sm:text-2xl text-ink leading-relaxed border-l-2 border-accent pl-6">
              {post.excerpt}
            </p>

            <div className="space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-display text-2xl font-medium text-ink">
                    {section.heading}
                  </h2>
                  <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
