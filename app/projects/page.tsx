import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description:
    "Explore commercial high-rises, architectural residences, industrial campuses, and infrastructure projects built by Shrheyas Structural Developers.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="overlay" />

      <main className="flex-1">
        <PageBanner
          index="03"
          eyebrow="PORTFOLIO"
          title="Engineered landmarks across commercial, civic, and private sectors."
          subtitle="Filter by structural typology or open any case study to inspect concrete grades, clear spans, and foundation systems."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        />

        <section className="py-20 sm:py-24 arch-grid-light">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <ProjectsShowcase showFilter={true} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
