import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import { COMPANY_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Consultation",
  description:
    "Request a BOQ estimate, structural design review, or turnkey construction consultation from Shrheyas Structural Developers.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header variant="overlay" />

      <main className="flex-1">
        <PageBanner
          index="07"
          eyebrow="PROJECT DESK"
          title="Initiate a structural review or turnkey tender."
          subtitle="Share your plot location, drawings, or target timeline. Our principals respond within one business day."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <section className="py-20 sm:py-24 arch-grid-light">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-surface border border-black/12 p-8 space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-dark mb-2">
                    Head Office
                  </p>
                  <p className="text-base text-ink leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle mb-2">
                    Engineering & Tender Desk
                  </p>
                  <p className="text-base font-medium text-ink">{COMPANY_INFO.phone}</p>
                  <p className="text-sm text-accent-dark mt-1">{COMPANY_INFO.email}</p>
                </div>

                <div className="pt-4 border-t border-black/10">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle mb-2">
                    Office Hours
                  </p>
                  <p className="text-sm text-ink-muted">{COMPANY_INFO.hours}</p>
                  <p className="font-mono text-xs text-ink-subtle mt-2">
                    {COMPANY_INFO.coordinates}
                  </p>
                </div>
              </div>

              <div className="bg-obsidian text-[#f4f2ee] p-8 space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  Tender & Architect Partnerships
                </p>
                <p className="text-sm text-[#d5d2ca] leading-relaxed">
                  For architectural firms seeking pre-tender structural feasibility, PT slab
                  optimization, or fair-faced concrete mockups, include your schematic DWG/PDF
                  reference in the brief.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
