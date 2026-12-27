"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ArqLogo } from "@/components/brand/arq-logo";
import { ThemeSwitch } from "@/components/site/theme-switch";
import { cn } from "@/lib/utils";
import { RequestPreview } from "@/components/landing/RequestPreview";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "";

const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Pillars", href: "#pillars" },
  { label: "Coverage", href: "#coverage" },
  { label: "Roadmap", href: "#roadmap" },
];

export function MarketingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // the section on screen, so its link in the header reads as where you are
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const seen = new Map<string, number>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
      const best = Array.from(seen.entries()).sort((a, b) => b[1] - a[1])[0];
      setActive(best && best[1] > 0 ? best[0] : null);
    }, { rootMargin: "-80px 0px -40% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
          scrolled || menuOpen
            ? "border-b border-ds-divider bg-ds-background-default/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-ds-height-72 max-w-6xl items-center justify-between px-ds-5">
          <Link
            href="/"
            className="inline-flex items-center gap-ds-2-5 text-ds-text-primary transition-opacity hover:opacity-85"
          >
            {/* the app's logo: the North A mark and the ARQFLO wordmark (components/brand/arq-logo, same as the app) */}
            <ArqLogo height={18} />
          </Link>

          <nav className="hidden items-center gap-ds-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={active === link.href.slice(1) ? "location" : undefined}
                className={cn("rounded-ds-full px-ds-3 py-ds-2 text-ds-body-2 font-medium transition-colors hover:bg-ds-background-paper-elevation-1 hover:text-ds-text-primary",
                  active === link.href.slice(1) ? "bg-ds-background-paper-elevation-1 text-ds-text-primary" : "text-ds-text-secondary")}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-ds-2">
            <ThemeSwitch />
            <Link
              href={`${APP_URL}/signin`}
              className="hidden rounded-ds-full sm:inline-flex px-ds-3 py-ds-2 text-ds-body-2 font-medium text-ds-text-secondary transition-colors hover:bg-ds-background-paper-elevation-2 hover:text-ds-text-primary"
            >
              Sign in
            </Link>
            <button
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center rounded-ds-full bg-ds-primary-main px-ds-3 py-ds-2 text-ds-body-2 font-medium text-ds-primary-contrast transition-colors hover:bg-ds-primary-dark"
            >
              Request preview
            </button>
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-ds-height-36 w-ds-height-36 items-center justify-center rounded-ds-full text-ds-text-secondary hover:bg-ds-background-paper-elevation-2 hover:text-ds-text-primary md:hidden">
              {menuOpen ? <X aria-hidden className="h-ds-icon-xs w-ds-icon-xs" /> : <Menu aria-hidden className="h-ds-icon-xs w-ds-icon-xs" />}
            </button>
          </div>
        </div>
        {/* below md the links had no way in: a menu under the bar */}
        {menuOpen && (
          <nav id="mobile-nav" className="border-t border-ds-divider px-ds-5 pb-ds-3 pt-ds-2 md:hidden">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}
                className="block rounded-ds-md px-ds-3 py-ds-2-5 text-ds-body-1 text-ds-text-primary hover:bg-ds-background-paper-elevation-2">
                {link.label}
              </a>
            ))}
            <Link href={`${APP_URL}/signin`} onClick={() => setMenuOpen(false)}
              className="mt-ds-1 block rounded-ds-md px-ds-3 py-ds-2-5 text-ds-body-1 text-ds-text-secondary hover:bg-ds-background-paper-elevation-2 sm:hidden">
              Sign in
            </Link>
          </nav>
        )}
      </header>

      <RequestPreview open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </>
  );
}
