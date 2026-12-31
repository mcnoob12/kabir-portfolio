"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CERTIFICATES, MARKET_NOTES } from "@/lib/data";
import { SectionMotto } from "./section-motto";

export function MarketsSection() {
  const [showAllCerts, setShowAllCerts] = useState(false);

  const visibleCerts = showAllCerts
    ? CERTIFICATES
    : CERTIFICATES.filter((c) => c.featured);

  return (
    <section
      id="markets"
      className="flex min-h-screen flex-col justify-between border-b border-line/60 px-6 py-10 sm:px-14"
    >
      <div
        data-section-heading="markets"
        className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors duration-300"
      >
        04 / Markets
      </div>

      <div className="my-auto py-12">
        <div className="max-w-2xl">
          <h2
            data-section-heading="markets"
            className="text-3xl font-bold tracking-tight text-ink transition-colors duration-300 sm:text-4xl"
          >
            FinTech, equities &amp; hard lessons.
          </h2>
          <p className="mt-3 text-base text-muted sm:text-lg">
            Tracking how companies grow, why markets move, and how software
            reshapes finance — with real skin in the game.
          </p>
        </div>

        {/* Market Notes */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MARKET_NOTES.map((note) => (
            <div
              key={note.label}
              className="card-hover flex flex-col justify-between border border-line bg-surface/40 p-6"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  <span>{note.label}</span>
                  <span className="border border-line bg-canvas px-2 py-0.5 text-[11px] text-ink">
                    {note.metric}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink/85">
                  {note.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Curated Certifications Index */}
        <div className="card-hover mt-12 border border-line bg-surface/30">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-3.5">
            <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted">
              Verified Credentials ({visibleCerts.length} of{" "}
              {CERTIFICATES.length})
            </div>
            <button
              type="button"
              onClick={() => setShowAllCerts((prev) => !prev)}
              className="card-hover border border-line bg-canvas px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:bg-surface"
            >
              {showAllCerts
                ? "Show Featured Only"
                : `Show All (${CERTIFICATES.length})`}
            </button>
          </div>

          <div className="divide-y divide-line">
            {visibleCerts.map((cert) => (
              <a
                key={cert.id}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-hover group flex flex-col justify-between gap-2 px-5 py-3.5 hover:bg-surface sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink">
                    {cert.name}
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-muted">
                    {cert.organization}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 font-mono text-xs font-semibold text-muted group-hover:text-ink">
                  <span>{cert.issueDate}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <SectionMotto
        section="markets"
        text="Not your keys, not your coins."
      />
    </section>
  );
}
