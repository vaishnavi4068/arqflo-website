"use client";

import { motion } from "framer-motion";

const CAUSES = [
  {
    number: "01",
    title: "Data is siloed",
    description:
      "Zoning records, permit history, and code documents live in separate municipal systems with no shared format or API.",
  },
  {
    number: "02",
    title: "Expertise is scarce",
    description:
      "Experienced preconstruction analysts are expensive and hard to retain. Knowledge walks out the door with every departure.",
  },
  {
    number: "03",
    title: "Iteration is manual",
    description:
      "Each design change triggers a new compliance review cycle, done by hand, prone to error, with no audit trail.",
  },
  {
    number: "04",
    title: "Decisions lack provenance",
    description:
      "Teams can't trace why a design constraint was applied. Disputes in construction often originate here.",
  },
];

export function RootCause() {
  return (
    <section className="relative py-ds-13 sm:py-32">
      <div className="relative mx-auto max-w-5xl px-ds-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-ds-3 text-ds-overline font-semibold uppercase text-ds-warning-main">
            Root cause
          </p>
          <h2 className="max-w-3xl text-balance text-ds-title-lg font-semibold tracking-tight text-ds-text-primary sm:text-ds-display-sm">
            It's not a people problem. It's an information architecture problem.
          </h2>
          <p className="mt-ds-4 max-w-2xl text-ds-body-2 leading-relaxed text-ds-text-tertiary sm:text-ds-body-1">
            The construction industry runs on institutional knowledge passed
            person-to-person. There is no intelligence layer that aggregates,
            reasons, and applies that knowledge at scale.
          </p>
        </motion.div>

        <div className="mt-ds-8 grid gap-ds-4 sm:grid-cols-2">
          {CAUSES.map((cause, i) => (
            <motion.div
              key={cause.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-ds-xl border border-ds-divider bg-ds-background-paper-elevation-1 p-ds-4"
            >
              <span className="mb-ds-3 block text-ds-overline font-semibold text-ds-text-tertiary">
                {cause.number}
              </span>
              <h3 className="mb-ds-2 text-ds-body-2 font-semibold text-ds-text-primary">
                {cause.title}
              </h3>
              <p className="text-ds-body-2 leading-relaxed text-ds-text-tertiary">
                {cause.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
