"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

const COMPARISONS = [
  {
    dimension: "Data freshness",
    others: "Manual research, often outdated",
    arqflo: "Live municipal feeds + structured ingestion",
  },
  {
    dimension: "Compliance checking",
    others: "Senior analyst review, 1–3 weeks",
    arqflo: "Automated agents, hours",
  },
  {
    dimension: "Scheme iteration",
    others: "Architect redlines each version",
    arqflo: "Constraint-aware generation on demand",
  },
  {
    dimension: "Audit trail",
    others: "Email threads and meeting notes",
    arqflo: "Citation-level provenance, every decision",
  },
  {
    dimension: "Knowledge retention",
    others: "Leaves with the analyst",
    arqflo: "Encoded in adapters and agent memory",
  },
];

export function WhyArqFlo() {
  return (
    <section className="relative py-ds-13 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(45% 35% at 80% 50%, color-mix(in srgb, var(--color-primary-main) 5%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-ds-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-ds-3 text-ds-overline font-semibold uppercase text-ds-info-main">
            Why ArqFlo
          </p>
          <h2 className="max-w-3xl text-balance text-ds-title-lg font-semibold tracking-tight text-ds-text-primary sm:text-ds-display-sm">
            Built for the complexity of real projects, not demos.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-ds-7 overflow-hidden rounded-ds-xl border border-ds-divider"
        >
          {/* Header row */}
          <div className="grid grid-cols-[1fr_1fr_1fr] border-b border-ds-divider bg-ds-background-paper-elevation-1 px-ds-4 py-ds-2-5 text-ds-overline font-semibold uppercase text-ds-text-tertiary">
            <span>Dimension</span>
            <span>Others</span>
            <span className="text-ds-info-main">ArqFlo</span>
          </div>

          {COMPARISONS.map((row, i) => (
            <div
              key={row.dimension}
              className={`grid grid-cols-[1fr_1fr_1fr] px-ds-4 py-ds-3 text-ds-body-2 ${
                i % 2 === 0 ? "bg-ds-background-paper-elevation-1" : "bg-transparent"
              } border-b border-ds-divider last:border-0`}
            >
              <span className="font-medium text-ds-text-primary">{row.dimension}</span>
              <span className="flex items-start gap-ds-2 text-ds-text-tertiary">
                <XCircle className="mt-ds-0-5 h-ds-icon-xs w-ds-icon-xs shrink-0 text-ds-error-main" />
                {row.others}
              </span>
              <span className="flex items-start gap-ds-2 text-ds-text-secondary">
                <CheckCircle2 className="mt-ds-0-5 h-ds-icon-xs w-ds-icon-xs shrink-0 text-ds-success-main" />
                {row.arqflo}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
