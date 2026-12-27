"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

type Status = "idle" | "sending" | "sent" | "error";

export function RequestPreview({ open, onClose }: Props) {
  const [status, setStatus] = useState<Status>("idle");

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      const timer = setTimeout(() => setStatus("idle"), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      role: (form.elements.namedItem("role") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      projectType: (form.elements.namedItem("projectType") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/request-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-ds-3">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ds-background-default/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal panel */}
      <div className="relative w-full max-w-lg rounded-ds-xl border border-ds-divider bg-ds-background-paper-elevation-1 p-ds-5 text-ds-text-primary shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-ds-full p-ds-1-5 text-ds-text-tertiary transition-colors hover:bg-ds-action-hover hover:text-ds-text-primary"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {status === "sent" ? (
          <div className="flex flex-col items-center py-ds-6 text-center">
            <div className="mb-ds-3 inline-flex h-12 w-12 items-center justify-center rounded-ds-full border border-ds-success-outlined-border bg-ds-success-selected text-2xl">
              ✓
            </div>
            <h2 className="text-ds-title-sm font-semibold text-ds-text-primary">
              Request received
            </h2>
            <p className="mt-ds-2 text-ds-body-2 text-ds-text-tertiary">
              We&apos;ll be in touch within 1–2 business days.
            </p>
            <button
              onClick={onClose}
              className="mt-ds-5 rounded-ds-full border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-4 py-ds-2 text-ds-caption font-medium text-ds-text-secondary transition-colors hover:bg-ds-action-hover hover:text-ds-text-primary"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-ds-title-sm font-semibold text-ds-text-primary">
              Request a Preview
            </h2>
            <p className="mt-ds-1-5 text-ds-body-2 text-ds-text-tertiary">
              Tell us about your project and we&apos;ll set up a personalised demo.
            </p>

            <form onSubmit={handleSubmit} className="mt-ds-4 space-y-ds-3">
              <div className="grid gap-ds-3 sm:grid-cols-2">
                <div>
                  <label className="mb-ds-1-5 block text-ds-caption font-medium text-ds-text-secondary">
                    Full name <span className="text-ds-info-main">*</span>
                  </label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Smith"
                    className="w-full rounded-ds-lg border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-3 py-ds-2-5 text-ds-body-2 text-ds-text-primary placeholder:text-ds-text-tertiary outline-none transition-colors focus:border-ds-info-outlined-border focus:bg-ds-action-hover"
                  />
                </div>
                <div>
                  <label className="mb-ds-1-5 block text-ds-caption font-medium text-ds-text-secondary">
                    Company <span className="text-ds-info-main">*</span>
                  </label>
                  <input
                    name="company"
                    type="text"
                    required
                    placeholder="Acme Development"
                    className="w-full rounded-ds-lg border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-3 py-ds-2-5 text-ds-body-2 text-ds-text-primary placeholder:text-ds-text-tertiary outline-none transition-colors focus:border-ds-info-outlined-border focus:bg-ds-action-hover"
                  />
                </div>
              </div>

              <div className="grid gap-ds-3 sm:grid-cols-2">
                <div>
                  <label className="mb-ds-1-5 block text-ds-caption font-medium text-ds-text-secondary">
                    Role
                  </label>
                  <input
                    name="role"
                    type="text"
                    placeholder="Director of Preconstruction"
                    className="w-full rounded-ds-lg border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-3 py-ds-2-5 text-ds-body-2 text-ds-text-primary placeholder:text-ds-text-tertiary outline-none transition-colors focus:border-ds-info-outlined-border focus:bg-ds-action-hover"
                  />
                </div>
                <div>
                  <label className="mb-ds-1-5 block text-ds-caption font-medium text-ds-text-secondary">
                    Work email <span className="text-ds-info-main">*</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="w-full rounded-ds-lg border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-3 py-ds-2-5 text-ds-body-2 text-ds-text-primary placeholder:text-ds-text-tertiary outline-none transition-colors focus:border-ds-info-outlined-border focus:bg-ds-action-hover"
                  />
                </div>
              </div>

              <div>
                <label className="mb-ds-1-5 block text-ds-caption font-medium text-ds-text-secondary">
                  Project type
                </label>
                <select
                  name="projectType"
                  className="w-full rounded-ds-lg border border-ds-divider bg-ds-background-paper-elevation-2 px-ds-3 py-ds-2-5 text-ds-body-2 text-ds-text-primary outline-none transition-colors focus:border-ds-info-outlined-border"
                >
                  <option value="">Select a type…</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="mixed-use">Mixed-use</option>
                  <option value="hospitality">Hospitality</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-ds-1-5 block text-ds-caption font-medium text-ds-text-secondary">
                  Tell us about your project
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Brief description of your current preconstruction pain points or project scope…"
                  className="w-full resize-none rounded-ds-lg border border-ds-divider bg-ds-background-paper-elevation-1 px-ds-3 py-ds-2-5 text-ds-body-2 text-ds-text-primary placeholder:text-ds-text-tertiary outline-none transition-colors focus:border-ds-info-outlined-border focus:bg-ds-action-hover"
                />
              </div>

              {status === "error" && (
                <p className="text-ds-caption text-ds-error-main">
                  Something went wrong. Please email{" "}
                  <a href="mailto:eric@arqflo.ai" className="underline">
                    eric@arqflo.ai
                  </a>{" "}
                  directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-ds-full bg-ds-primary-main py-ds-2-5 text-ds-body-2 font-medium text-ds-primary-contrast shadow-[0_8px_30px_-8px_color-mix(in_srgb,var(--color-primary-main)_35%,transparent)] transition-all hover:bg-ds-primary-dark disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Submit request"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
