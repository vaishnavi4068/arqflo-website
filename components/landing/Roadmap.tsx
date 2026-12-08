"use client";

import { motion } from "framer-motion";

const MILESTONES = [
  {
    period: "Now",
    status: "live",
    title: "Miami + Miami Beach + New York",
    description:
      "Full zoning envelope analysis, permit history, and compliance checking live for residential and commercial projects.",
  },
  {
    period: "Q3 2025",
    status: "soon",
    title: "Los Angeles + Chicago",
    description:
      "West Coast and Midwest expansion with updated jurisdictional adapters for complex mixed-use zoning.",
  },
  {
    period: "Q4 2025",
    status: "planned",
    title: "Houston + Austin + Denver",
    description:
      "Sun Belt coverage including Texas-specific municipal data feeds and Colorado building code integration.",
  },
  {
    period: "2026",
    status: "planned",
    title: "National coverage + API access",
    description:
      "Programmatic access to ArqFlo's intelligence layer for integration with your existing design and PM tools.",
  },
];

const STATUS_STYLES: Record<string, { dot: string; label: string; badge: string }> = {
  live: {
    dot: "bg-ds-success-main shadow-[0_0_10px_color-mix(in_srgb,var(--color-success-main)_70%,transparent)]",
    label: "Live",
    badge: "border-ds-success-outlined-border bg-ds-success-selected text-ds-success-main",
  },
  soon: {
    dot: "bg-ds-warning-main shadow-[0_0_8px_color-mix(in_srgb,var(--color-warning-main)_60%,transparent)]",
    label: "Coming soon",
    badge: "border-ds-warning-outlined-border bg-ds-warning-selected text-ds-warning-main",
  },
  planned: {
    dot: "bg-ds-action-selected",
    label: "Planned",
    badge: "border-ds-divider bg-ds-background-paper-elevation-1 text-ds-text-tertiary",
  },
};

export function Roadmap() {
  return (
    <section id="roadmap" className="relative py-ds-13 sm:py-32">
      <div className="relative mx-auto max-w-5xl px-ds-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-ds-3 text-ds-overline font-semibold uppercase text-ds-text-tertiary">
            Roadmap
          </p>
          <h2 className="max-w-3xl text-balance text-ds-title-lg font-semibold tracking-tight text-ds-text-primary sm:text-ds-display-sm">
            Where we are and where we're going.
          </h2>
          <p className="mt-ds-4 max-w-xl text-ds-body-2 leading-relaxed text-ds-text-tertiary sm:text-ds-body-1">
            We expand jurisdiction by jurisdiction, deliberately, so the
            intelligence is right before we scale it.
          </p>
        </motion.div>

        <div className="relative mt-ds-8">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px bg-ds-action-hover sm:left-[11px]" />

          <div className="space-y-ds-5">
            {MILESTONES.map((milestone, i) => {
              const style = STATUS_STYLES[milestone.status];
              return (
                <motion.div
                  key={milestone.period}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="relative pl-ds-5 sm:pl-ds-6"
                >
                  {/* Dot */}
                  <span
                    className={`absolute left-0 top-1.5 h-ds-icon-xs w-ds-icon-xs rounded-ds-full border border-ds-background-default sm:h-[18px] sm:w-[18px] ${style.dot}`}
                  />

                  <div className="flex flex-wrap items-center gap-ds-2-5">
                    <span className="text-ds-caption font-semibold text-ds-text-tertiary">
                      {milestone.period}
                    </span>
                    <span
                      className={`rounded-ds-full border px-ds-2-5 py-ds-0-5 text-ds-caption font-medium ${style.badge}`}
                    >
                      {style.label}
                    </span>
                  </div>
                  <h3 className="mt-ds-1 text-ds-body-2 font-semibold text-ds-text-primary">
                    {milestone.title}
                  </h3>
                  <p className="mt-ds-1-5 max-w-xl text-ds-body-2 leading-relaxed text-ds-text-tertiary">
                    {milestone.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
