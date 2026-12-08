import Link from "next/link";
import { ArqLogo } from "@/components/brand/arq-logo";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "";

export function Footer() {
  return (
    <footer className="relative border-t border-ds-divider bg-ds-background-default py-ds-7">
      <div className="mx-auto max-w-6xl px-ds-4">
        <div className="flex flex-col items-start justify-between gap-ds-5 md:flex-row md:items-center">
          <div className="flex items-center gap-ds-2-5 text-ds-text-primary">
            <ArqLogo height={14} />
            <span className="ml-ds-2 text-ds-caption text-ds-text-tertiary">
              Decision Intelligence for the Built World
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-ds-4 gap-y-ds-2 text-ds-caption text-ds-text-tertiary">
            <a href="#how-it-works" className="hover:text-ds-text-primary">
              How it works
            </a>
            <a href="#pillars" className="hover:text-ds-text-primary">
              Pillars
            </a>
            <a href="#coverage" className="hover:text-ds-text-primary">
              Coverage
            </a>
            <a href="#roadmap" className="hover:text-ds-text-primary">
              Roadmap
            </a>
            <Link href={`${APP_URL}/signin`} className="hover:text-ds-text-primary">
              Sign in
            </Link>
            <span className="text-ds-text-disabled">·</span>
            <span className="text-ds-text-tertiary">
              © {new Date().getFullYear()} ArqFlo
            </span>
          </nav>
        </div>
      </div>
    </footer>
  );
}
