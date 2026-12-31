"use client";

import { useState } from "react";
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { KSWordmark } from "./ks-wordmark";
import { AsciiFooterWordmark } from "./ascii-footer-wordmark";

const EMAIL = "gamerkabir2009@gmail.com";

const CONTACT_LINKS = [
  {
    label: "GitHub",
    handle: "@KABIR-SAINI",
    href: "https://github.com/KABIR-SAINI",
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "in/kabirsaini",
    href: "https://www.linkedin.com/in/kabirsaini/",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    handle: "@gamerkabir2009",
    href: "https://www.instagram.com/gamerkabir2009/",
    icon: Instagram,
  },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      className="flex min-h-screen flex-col justify-between px-6 py-10 sm:px-14"
    >
      <div
        data-section-heading="contact"
        className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors duration-300"
      >
        06 / Contact
      </div>

      <div className="my-auto py-12">
        <div className="max-w-2xl">
          <h2
            data-section-heading="contact"
            className="text-3xl font-bold tracking-tight text-ink transition-colors duration-300 sm:text-5xl"
          >
            Let&apos;s build or talk tech.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Always down to talk hardware projects, hackathons, AI, or markets.
            No fake contact form — just reach out directly.
          </p>
        </div>

        {/* Direct Email Block */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-2.5 border border-ink bg-ink px-4 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-canvas transition-opacity hover:opacity-90 sm:gap-3 sm:px-6 sm:text-xs sm:tracking-[0.14em]"
          >
            <Mail className="h-4 w-4" />
            <span>{EMAIL}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="card-hover inline-flex items-center justify-center gap-2 border border-line bg-surface/50 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-surface"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Platforms Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CONTACT_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover link-hover group flex flex-col justify-between border border-line bg-surface/35 p-5 hover:bg-surface/70"
              >
                <div className="flex items-center justify-between text-muted group-hover:text-ink">
                  <Icon className="h-5 w-5" />
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-6">
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink">
                    {item.label}
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-muted">
                    {item.handle}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Minimal Footer + Animated Dithered Wordmark */}
      <footer className="border-t border-line pt-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <KSWordmark size="sm" />
            <span className="font-mono text-xs font-semibold text-muted">
              Kabir Saini · Noida, India
            </span>
          </div>
          <div className="font-mono text-xs font-semibold text-muted">
            © {new Date().getFullYear()} Kabir Saini
          </div>
        </div>

        <AsciiFooterWordmark text="kabirsaini" />
      </footer>
    </section>
  );
}
