"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { RequestPreview } from "@/components/landing/RequestPreview";

export function HeroSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-28 sm:pt-44 sm:pb-36">
        {/* Background glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 motion-reduce:hidden"
          style={{
            backgroundImage: `
              radial-gradient(60% 55% at 20% 18%, color-mix(in srgb, var(--color-primary-main) 10%, transparent) 0%, transparent 65%),
              radial-gradient(45% 45% at 80% 72%, color-mix(in srgb, var(--color-primary-main) 8%, transparent) 0%, transparent 70%),
              radial-gradient(40% 40% at 50% 110%, color-mix(in srgb, var(--color-success-main) 7%, transparent) 0%, transparent 70%)
            `,
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ds-divider to-transparent"
        />

        <div className="relative mx-auto max-w-5xl px-ds-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            {/* Eyebrow badge */}
            <div className="mb-ds-5 inline-flex items-center gap-ds-2 rounded-ds-full border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-3 py-ds-1 text-ds-caption font-medium text-ds-text-secondary backdrop-blur-sm">
              <span className="inline-flex h-1.5 w-1.5 rounded-ds-full bg-ds-success-main shadow-[0_0_10px_color-mix(in_srgb,var(--color-success-main)_70%,transparent)]" />
              Decision Intelligence for the Built World
            </div>

            {/* Headline */}
            <h1 className="max-w-4xl text-balance text-ds-display-sm font-semibold tracking-tight text-ds-text-primary sm:text-ds-display-md md:text-ds-display-lg">
              From concept to construction,{" "}
              <span className="bg-gradient-to-br from-ds-primary-main via-ds-primary-main to-ds-success-main bg-clip-text text-transparent">
                with intelligence.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-ds-5 max-w-2xl text-balance text-ds-body-2 leading-relaxed text-ds-text-secondary sm:text-ds-title-sm">
              ArqFlo is the decision-intelligence layer for the built world. AI
              agents that understand zoning, jurisdiction, and project complexity
              so your team can move from brief to scheme without the
              bottleneck.
            </p>

            {/* CTAs */}
            <div className="mt-ds-6 flex flex-col items-center gap-ds-2-5 sm:flex-row">
              <button
                onClick={() => setPreviewOpen(true)}
                className="group inline-flex items-center gap-ds-2 rounded-ds-full bg-ds-primary-main px-ds-4 py-ds-2-5 text-ds-body-2 font-medium text-ds-primary-contrast shadow-[0_10px_40px_-10px_color-mix(in_srgb,var(--color-primary-main)_40%,transparent)] transition-all hover:bg-ds-primary-dark hover:shadow-[0_15px_50px_-10px_color-mix(in_srgb,var(--color-primary-main)_55%,transparent)]"
              >
                Request Preview
                <ArrowRight className="h-ds-icon-xs w-ds-icon-xs transition-transform group-hover:translate-x-0.5" />
              </button>
              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-ds-2 rounded-ds-full border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-4 py-ds-2-5 text-ds-body-2 font-medium text-ds-text-secondary transition-colors hover:bg-ds-background-paper-elevation-2 hover:text-ds-text-primary"
              >
                See how it works
                <ChevronDown className="h-ds-icon-xs w-ds-icon-xs text-ds-text-tertiary transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <RequestPreview open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </>
  );
}
