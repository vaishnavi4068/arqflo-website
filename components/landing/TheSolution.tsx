"use client";

import { motion } from "framer-motion";

export function TheSolution() {
  return (
    <section className="relative py-ds-13 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(55% 45% at 50% 50%, color-mix(in srgb, var(--color-primary-main) 6%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-ds-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="mb-ds-3 text-ds-overline font-semibold uppercase text-ds-info-main">
            The solution
          </p>
          <h2 className="mx-auto max-w-3xl text-balance text-ds-title-lg font-semibold tracking-tight text-ds-text-primary sm:text-ds-display-sm">
            A decision-intelligence layer built for the built world.
          </h2>
          <p className="mx-auto mt-ds-4 max-w-2xl text-ds-body-2 leading-relaxed text-ds-text-tertiary sm:text-ds-body-1">
            ArqFlo's AI agents ingest site data, parse jurisdictional codes,
            and generate compliance-aware schemes, with citation-level
            provenance at every step. Teams get answers in hours, not weeks,
            with a full audit trail they can stand behind.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-ds-8 overflow-hidden rounded-ds-xl border border-ds-divider bg-ds-background-paper-elevation-1"
        >
          <div className="grid divide-y divide-ds-divider sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              {
                label: "Ingest",
                text: "Site data, zoning envelopes, and permit history are pulled and structured automatically.",
              },
              {
                label: "Reason",
                text: "Specialist agents apply jurisdictional rules, flag constraints, and surface precedent.",
              },
              {
                label: "Deliver",
                text: "Compliance-aware schemes with provenance links, ready for design development.",
              },
            ].map((item) => (
              <div key={item.label} className="p-ds-5">
                <p className="mb-ds-2-5 text-ds-overline font-semibold uppercase text-ds-info-main">
                  {item.label}
                </p>
                <p className="text-ds-body-2 leading-relaxed text-ds-text-secondary">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
