"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const PERKS = [
  "Unlimited site intake runs during preview",
  "Full zoning + code agent access",
  "Provenance-tracked revision history",
  "Priority support from the ArqFlo team",
];

export function PricingTeaser() {
  return (
    <section className="relative border-t border-ds-divider py-ds-13">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(50% 60% at 50% 50%, color-mix(in srgb, var(--color-primary-main) 8%, transparent) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-ds-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-ds-xl border border-ds-divider bg-ds-background-paper-elevation-1 p-ds-5 backdrop-blur-xl sm:p-ds-7"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-ds-full bg-gradient-to-br from-ds-primary-selected to-ds-success-selected blur-3xl"
          />
          <div className="relative grid grid-cols-1 gap-ds-6 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="mb-ds-2-5 inline-flex items-center gap-ds-2 rounded-ds-full border border-ds-success-outlined-border bg-ds-success-selected px-ds-2-5 py-ds-1 text-ds-caption font-medium uppercase tracking-wider text-ds-success-main">
                <span className="h-1.5 w-1.5 rounded-ds-full bg-ds-success-main shadow-[0_0_8px_color-mix(in_srgb,var(--color-success-main)_70%,transparent)]" />
                Public preview
              </div>
              <h2 className="text-balance text-ds-title-lg font-semibold leading-tight tracking-tight text-ds-text-primary sm:text-ds-display-sm">
                Free during preview.
                <br />
                Get ahead of your competitors.
              </h2>
              <p className="mt-ds-2-5 text-ds-body-2 leading-relaxed text-ds-text-secondary">
                Teams onboarded during preview keep early pricing when we move
                to general availability. No credit card required.
              </p>
              <div className="mt-ds-5 flex flex-col gap-ds-2-5 sm:flex-row">
                <Link
                  href="/signup"
                  className="group inline-flex items-center justify-center gap-ds-2 rounded-ds-full bg-ds-primary-main px-ds-4 py-ds-2-5 text-ds-body-2 font-medium text-ds-primary-contrast transition-colors hover:bg-ds-primary-dark"
                >
                  Create free account
                  <ArrowRight className="h-ds-icon-xs w-ds-icon-xs transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/signin"
                  className="inline-flex items-center justify-center gap-ds-2 rounded-ds-full border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-4 py-ds-2-5 text-ds-body-2 font-medium text-ds-text-secondary transition-colors hover:bg-ds-background-paper-elevation-2 hover:text-ds-text-primary"
                >
                  I already have an account
                </Link>
              </div>
            </div>

            <ul className="grid content-center gap-ds-2-5 rounded-ds-xl border border-ds-divider bg-ds-background-paper-elevation-1 p-ds-4">
              {PERKS.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-ds-2-5 text-ds-caption leading-relaxed text-ds-text-primary"
                >
                  <span className="mt-ds-0-5 grid h-4 w-4 shrink-0 place-items-center rounded-ds-full bg-ds-success-selected text-ds-success-main">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
