"use client";

import { motion } from "framer-motion";
import { MapPin, Check } from "lucide-react";

const CITIES = [
  {
    name: "Miami",
    region: "Florida",
    code: "Miami 21",
    notes: [
      "T3 – T6 transect zones",
      "Historic & special districts",
      "Miami-Dade parcel adapter",
    ],
    accent: "from-ds-primary-selected to-ds-primary-selected",
  },
  {
    name: "Miami Beach",
    region: "Florida",
    code: "Miami Beach LDR",
    notes: [
      "RM-1/RM-2/RM-3 residential",
      "CD/MXE commercial",
      "Historic overlay handling",
    ],
    accent: "from-ds-primary-selected to-ds-success-selected",
  },
  {
    name: "New York",
    region: "New York",
    code: "NYC Zoning Resolution",
    notes: [
      "R1 – R10 residence districts",
      "C & M mixed districts",
      "Inclusionary housing awareness",
    ],
    accent: "from-ds-success-selected to-ds-primary-selected",
  },
];

export function CitiesCoverage() {
  return (
    <section id="coverage" className="relative border-t border-ds-divider bg-ds-background-paper-elevation-0 py-ds-13">
      <div className="mx-auto max-w-6xl px-ds-4">
        <div className="mb-ds-8 flex flex-col items-start justify-between gap-ds-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-ds-2 flex items-center gap-ds-2 text-ds-overline font-medium uppercase text-ds-info-main">
              <MapPin className="h-3 w-3" />
              Jurisdictional coverage
            </div>
            <h2 className="text-balance text-ds-title-lg font-semibold leading-tight tracking-tight text-ds-text-primary sm:text-ds-display-sm">
              Adapters built for real codes.
            </h2>
            <p className="mt-ds-2-5 text-ds-body-2 leading-relaxed text-ds-text-tertiary">
              Each city ships with a curated zoning knowledge base, parcel
              adapter, and GIS integration. Everything cites back to the
              governing document.
            </p>
          </div>
          <div className="rounded-ds-full border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-3 py-ds-1-5 text-ds-caption font-medium text-ds-text-secondary">
            <span className="tabular-nums text-ds-text-primary">3</span> cities live ·{" "}
            <span className="tabular-nums text-ds-text-primary">4</span> in evaluation
          </div>
        </div>

        <div className="grid grid-cols-1 gap-ds-3 md:grid-cols-3">
          {CITIES.map((city, idx) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-ds-xl border border-ds-divider bg-ds-background-paper-elevation-1 p-ds-4"
            >
              <div
                aria-hidden
                className={`pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-ds-full bg-gradient-to-br opacity-50 blur-3xl transition-opacity group-hover:opacity-80 ${city.accent}`}
              />
              <div className="relative">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-ds-title-md font-semibold tracking-tight text-ds-text-primary">
                    {city.name}
                  </h3>
                  <span className="text-ds-caption font-medium uppercase tracking-wider text-ds-text-tertiary">
                    {city.region}
                  </span>
                </div>
                <div className="mt-ds-1 text-ds-caption text-ds-info-main">
                  {city.code}
                </div>
                <ul className="mt-ds-4 space-y-ds-1-5">
                  {city.notes.map((n) => (
                    <li
                      key={n}
                      className="flex items-start gap-ds-2 text-ds-caption leading-relaxed text-ds-text-secondary"
                    >
                      <Check className="mt-ds-0-5 h-3 w-3 shrink-0 text-ds-success-main" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
