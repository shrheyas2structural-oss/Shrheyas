import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeftIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="solid" />

      <main className="flex-1 flex items-center justify-center px-5 py-36 arch-grid-light">
        <div className="max-w-xl w-full bg-surface border border-black/12 p-10 sm:p-14 space-y-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-dark">
            ERROR 404 · STRUCTURAL GRID NOT FOUND
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight">
            This drawing reference does not exist.
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            The requested route may have been moved or archived. Return to the main site or explore
            our active structural portfolio.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-obsidian text-[#f4f2ee] font-mono text-xs uppercase tracking-[0.16em] hover:bg-accent hover:text-obsidian transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-black/20 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:border-obsidian transition-colors"
            >
              <span>View Projects</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
