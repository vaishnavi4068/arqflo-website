"use client";

import { motion } from "framer-motion";
import { MapPin, Box, ShieldCheck, LayoutGrid } from "lucide-react";

const AGENTS = [
  {
    icon: MapPin,
    name: "Site Intake Agent",
    tagline: "Parcel, jurisdiction, constraints.",
    bullets: [
      "Geometry extraction from GIS, DXF, LandXML, PDF",
      "Jurisdictional adapter registry (Miami-Dade, NYC, …)",
      "Provenanced field overrides with versioned history",
    ],
    tone: "from-ds-primary-selected to-ds-info-selected",
    iconTone: "text-ds-info-main",
  },
  {
    icon: Box,
    name: "Zoning Envelope Agent",
    tagline: "FAR, height, setbacks, uses.",
    bullets: [
      "Computes bulk under the adopted zoning code",
      "Live 3D mass with cite-back to the governing section",
      "Use-permission table by category with appeal notes",
    ],
    tone: "from-ds-primary-selected to-ds-success-selected",
    iconTone: "text-ds-success-main",
  },
  {
    icon: ShieldCheck,
    name: "Code Compliance Agent",
    tagline: "IBC occupancy & feasibility.",
    bullets: [
      "Primary / secondary occupancy + special-use triggers",
      "Construction-type feasibility with cost sensitivity",
      "Height-area verdict with sprinkler & frontage bonuses",
    ],
    tone: "from-ds-success-selected to-ds-success-selected",
    iconTone: "text-ds-success-main",
  },
  {
    icon: LayoutGrid,
    name: "Scheme Generation Agent",
    tagline: "Massing & residential yield.",
    bullets: [
      "Envelope-aware massing options with efficiency scoring",
      "Residential scheme generator with sanity filter",
      "Comparison grid against program targets",
    ],
    tone: "from-ds-warning-selected to-ds-warning-selected",
    iconTone: "text-ds-warning-main",
  },
];

export function AgentsShowcase() {
  return (
    <section className="relative border-t border-ds-divider py-ds-13">
      <div className="mx-auto max-w-6xl px-ds-4">
        <div className="mb-ds-8 max-w-2xl">
          <div className="mb-ds-2 text-ds-overline font-medium uppercase text-ds-success-main">
            Agents
          </div>
          <h2 className="text-balance text-ds-title-lg font-semibold leading-tight tracking-tight text-ds-text-primary sm:text-ds-display-sm">
            Specialists, not a generalist chatbot.
          </h2>
          <p className="mt-ds-2-5 text-ds-body-2 leading-relaxed text-ds-text-tertiary">
            Each agent owns a discipline, cites its sources, and hands off
            clean context. You stay in the loop at every review gate.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-ds-3 md:grid-cols-2">
          {AGENTS.map((agent, idx) => {
            const Icon = agent.icon;
            return (
              <motion.div
                key={agent.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-ds-xl border border-ds-divider bg-ds-background-paper-elevation-1 p-ds-4"
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-ds-full bg-gradient-to-br opacity-60 blur-3xl transition-opacity group-hover:opacity-90 ${agent.tone}`}
                />
                <div className="relative flex items-start gap-ds-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-ds-lg border border-ds-divider bg-ds-background-paper-elevation-1">
                    <Icon className={`h-4 w-4 ${agent.iconTone}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-ds-2">
                      <h3 className="text-ds-body-2 font-semibold tracking-tight text-ds-text-primary">
                        {agent.name}
                      </h3>
                    </div>
                    <div className="mt-ds-0-5 text-ds-caption text-ds-text-tertiary">
                      {agent.tagline}
                    </div>
                    <ul className="mt-ds-3 space-y-ds-1-5">
                      {agent.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-ds-2 text-ds-caption leading-relaxed text-ds-text-secondary"
                        >
                          <span className="mt-ds-1-5 h-1 w-1 shrink-0 rounded-ds-full bg-ds-action-selected" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
