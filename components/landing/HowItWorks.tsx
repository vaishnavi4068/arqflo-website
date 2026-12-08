"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Box,
  ShieldCheck,
  LayoutGrid,
  FileCheck2,
} from "lucide-react";

const PHASES = [
  {
    step: "01",
    icon: MapPin,
    title: "Site Intake",
    body: "Parcel geometry, jurisdiction, zoning district, and constraints resolved from public GIS, uploads, and jurisdictional adapters.",
  },
  {
    step: "02",
    icon: Box,
    title: "Zoning Envelope",
    body: "FAR, height, setbacks, parking minimums, and use permissions computed against the adopted zoning code with full citations.",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Code Compliance",
    body: "IBC occupancy, construction type feasibility, height-area allowances, and special-use triggers, with rule-card-level reasoning.",
  },
  {
    step: "04",
    icon: LayoutGrid,
    title: "Scheme Generation",
    body: "Massing options and residential unit schemes generated against the envelope, with sanity-filtered efficiency and yield metrics.",
  },
  {
    step: "05",
    icon: FileCheck2,
    title: "Decision-Ready Report",
    body: "Export a reviewer-ready dossier: provenance chips, citations, disciplinary impacts, and a reversible revision history.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative border-t border-ds-divider bg-ds-background-paper-elevation-0 py-ds-13">
      <div className="mx-auto max-w-6xl px-ds-4">
        <div className="mb-ds-8 max-w-2xl">
          <div className="mb-ds-2 text-ds-overline font-medium uppercase text-ds-info-main">
            How it works
          </div>
          <h2 className="text-balance text-ds-title-lg font-semibold leading-tight tracking-tight text-ds-text-primary sm:text-ds-display-sm">
            Five phases, one continuous context.
          </h2>
          <p className="mt-ds-2-5 text-ds-body-2 leading-relaxed text-ds-text-tertiary">
            Every agent shares provenance and writes back to a single project
            graph. No re-entering data. No lost context between disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-ds-2-5 md:grid-cols-2 lg:grid-cols-5">
          {PHASES.map((phase, idx) => {
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col rounded-ds-xl border border-ds-divider bg-ds-background-paper-elevation-1 p-ds-4 transition-colors hover:border-ds-divider hover:bg-ds-background-paper-elevation-2"
              >
                <div className="mb-ds-3 flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-ds-lg border border-ds-divider bg-ds-background-paper-elevation-1 text-ds-info-main">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-ds-caption font-medium tabular-nums text-ds-text-tertiary">
                    {phase.step}
                  </span>
                </div>
                <h3 className="text-ds-body-2 font-semibold tracking-tight text-ds-text-primary">
                  {phase.title}
                </h3>
                <p className="mt-ds-1-5 text-ds-caption leading-relaxed text-ds-text-tertiary">
                  {phase.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
