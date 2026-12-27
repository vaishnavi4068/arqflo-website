"use client";

import { motion } from "framer-motion";
import { Database, Scale, Cpu, FileSearch } from "lucide-react";

const PILLARS = [
  {
    icon: Database,
    title: "Jurisdictional adapters",
    description:
      "Purpose-built connectors for municipal zoning databases, building codes, and permit systems across every supported jurisdiction.",
    color: "text-ds-info-main",
    bg: "bg-ds-primary-selected",
    border: "border-ds-info-outlined-border",
  },
  {
    icon: Scale,
    title: "Compliance reasoning",
    description:
      "Agents that apply zoning envelopes, use tables, and setback rules, then flag conflicts before they reach design development.",
    color: "text-ds-success-main",
    bg: "bg-ds-primary-selected",
    border: "border-ds-success-outlined-border",
  },
  {
    icon: Cpu,
    title: "Scheme generation",
    description:
      "From validated parameters to buildable massing schemes, generated in minutes, with constraints baked in from the start.",
    color: "text-ds-success-main",
    bg: "bg-ds-success-selected",
    border: "border-ds-success-outlined-border",
  },
  {
    icon: FileSearch,
    title: "Citation-level provenance",
    description:
      "Every constraint, every recommendation traces back to a specific code section or data source. Full audit trail by design.",
    color: "text-ds-accent-main",
    bg: "bg-ds-accent-selected",
    border: "border-ds-accent-outlined-border",
  },
];

export function IntelligencePillars() {
  return (
    <section id="pillars" className="relative py-ds-13 sm:py-32">
      <div className="relative mx-auto max-w-5xl px-ds-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-ds-3 text-ds-overline font-semibold uppercase text-ds-accent-main">
            Intelligence pillars
          </p>
          <h2 className="max-w-3xl text-balance text-ds-title-lg font-semibold tracking-tight text-ds-text-primary sm:text-ds-display-sm">
            Four layers that make preconstruction defensible.
          </h2>
          <p className="mt-ds-4 max-w-xl text-ds-body-2 leading-relaxed text-ds-text-tertiary sm:text-ds-body-1">
            Each pillar is a distinct capability. Together they form a system
            that replaces guesswork with grounded intelligence.
          </p>
        </motion.div>

        <div className="mt-ds-8 grid gap-ds-4 sm:grid-cols-2">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.09 }}
              className={`rounded-ds-xl border ${pillar.border} bg-ds-background-paper-elevation-1 p-ds-4`}
            >
              <div
                className={`mb-ds-3 inline-flex h-9 w-9 items-center justify-center rounded-ds-lg ${pillar.bg} border ${pillar.border}`}
              >
                <pillar.icon className={`h-4 w-4 ${pillar.color}`} />
              </div>
              <h3 className="mb-ds-2 text-ds-body-2 font-semibold text-ds-text-primary">
                {pillar.title}
              </h3>
              <p className="text-ds-body-2 leading-relaxed text-ds-text-tertiary">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
