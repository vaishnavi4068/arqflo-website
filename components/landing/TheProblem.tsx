"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "30%", label: "of construction costs are waste from rework" },
  { value: "80%", label: "of rework originates in the preconstruction phase" },
  { value: "6–12 wks", label: "average time to validate a single site" },
];

export function TheProblem() {
  return (
    <section className="relative py-ds-13 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(50% 40% at 50% 0%, color-mix(in srgb, var(--color-error-main) 5%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-ds-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-ds-3 text-ds-overline font-semibold uppercase text-ds-error-main">
            The problem
          </p>
          <h2 className="max-w-3xl text-balance text-ds-title-lg font-semibold tracking-tight text-ds-text-primary sm:text-ds-display-sm">
            Preconstruction decisions are made on incomplete information, and
            the industry pays for it.
          </h2>
          <p className="mt-ds-4 max-w-2xl text-ds-body-2 leading-relaxed text-ds-text-tertiary sm:text-ds-body-1">
            Architects, developers, and GCs spend weeks gathering data that
            should take hours. Zoning codes, permit history, site constraints,
            and code compliance are spread across dozens of siloed sources,
            none of which talk to each other.
          </p>
        </motion.div>

        <div className="mt-ds-8 grid gap-ds-4 sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="rounded-ds-xl border border-ds-divider bg-ds-background-paper-elevation-1 p-ds-4"
            >
              <p className="text-ds-display-sm font-semibold leading-none tracking-tight text-ds-text-primary">
                {stat.value}
              </p>
              <p className="mt-ds-2-5 text-ds-body-2 leading-snug text-ds-text-tertiary">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
