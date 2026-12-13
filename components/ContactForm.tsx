"use client";

import React, { useState } from "react";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("Commercial High-Rise / EPC");
  const [area, setArea] = useState("25,000 – 100,000 sq. ft.");
  const [brief, setBrief] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-surface border border-black/12 p-8 sm:p-12 space-y-6">
        <div className="w-12 h-12 bg-obsidian text-accent flex items-center justify-center">
          <CheckIcon className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-dark">
            INQUIRY LOGGED
          </p>
          <h3 className="font-display text-3xl font-medium text-ink">
            Thank you, {name}. Our structural desk has received your brief.
          </h3>
          <p className="text-base text-ink-muted leading-relaxed">
            A principal structural engineer will review your scope ({projectType} · {area}) and
            respond to <span className="text-ink font-medium">{email}</span> within one business day.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setBrief("");
          }}
          className="px-6 py-3 border border-obsidian font-mono text-xs uppercase tracking-[0.16em] text-ink hover:bg-obsidian hover:text-[#f4f2ee] transition-colors cursor-pointer"
        >
          Submit Another Brief
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface border border-black/12 p-8 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Full Name *
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Siddharth Sharma"
            className="w-full bg-canvas border border-black/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-obsidian"
          />
        </label>

        <label className="block space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Organization / Studio
          </span>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Developer or Architecture Firm"
            className="w-full bg-canvas border border-black/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-obsidian"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Work Email *
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full bg-canvas border border-black/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-obsidian"
          />
        </label>

        <label className="block space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Phone Number
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full bg-canvas border border-black/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-obsidian"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Project Typology
          </span>
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full bg-canvas border border-black/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-obsidian"
          >
            <option>Commercial High-Rise / EPC</option>
            <option>Industrial / Steel Campus</option>
            <option>Turnkey Architectural Residence</option>
            <option>Structural Engineering & BIM Only</option>
            <option>Seismic Audit & Retrofitting</option>
          </select>
        </label>

        <label className="block space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Estimated Built-Up Area
          </span>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full bg-canvas border border-black/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-obsidian"
          >
            <option>Under 25,000 sq. ft.</option>
            <option>25,000 – 100,000 sq. ft.</option>
            <option>100,000 – 350,000 sq. ft.</option>
            <option>350,000+ sq. ft. / Infrastructure</option>
          </select>
        </label>
      </div>

      <label className="block space-y-2">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          Site Location & Project Brief
        </span>
        <textarea
          rows={5}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Share plot city, target floors/basements, soil condition notes, or expected mobilization window..."
          className="w-full bg-canvas border border-black/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-obsidian"
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center gap-3 px-8 py-4 bg-obsidian text-[#f4f2ee] font-mono text-xs uppercase tracking-[0.18em] hover:bg-accent hover:text-obsidian transition-colors cursor-pointer"
      >
        <span>Submit Project Inquiry</span>
        <ArrowUpRightIcon className="w-4 h-4" />
      </button>
    </form>
  );
}
