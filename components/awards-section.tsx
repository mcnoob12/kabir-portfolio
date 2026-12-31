"use client";

import { useEffect, useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { AWARDS, type AwardItem } from "@/lib/data";
import { SectionMotto } from "./section-motto";
import { assetPath } from "@/lib/asset";

function getAwardPhotos(award: AwardItem): string[] {
  const photos = [assetPath(`/images/awards/${award.folder}/award.jpg`)];
  for (let i = 1; i <= award.photoCount; i++) {
    photos.push(assetPath(`/images/awards/${award.folder}/photo${i}.jpg`));
  }
  return photos;
}

export function AwardsSection() {
  const [selected, setSelected] = useState<AwardItem | null>(null);
  const [activePhoto, setActivePhoto] = useState<string>("");

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const openAward = (award: AwardItem) => {
    setSelected(award);
    setActivePhoto(assetPath(`/images/awards/${award.folder}/award.jpg`));
  };

  return (
    <section
      id="awards"
      className="flex min-h-screen flex-col justify-between border-b border-line/60 px-6 py-10 sm:px-14"
    >
      <div
        data-section-heading="awards"
        className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors duration-300"
      >
        05 / Awards
      </div>

      <div className="my-auto py-12">
        <div className="max-w-2xl">
          <h2
            data-section-heading="awards"
            className="text-3xl font-bold tracking-tight text-ink transition-colors duration-300 sm:text-4xl"
          >
            Competitions &amp; honors.
          </h2>
          <p className="mt-3 text-base text-muted sm:text-lg">
            Hackathons, app-making showdowns, national coding leagues, and IT
            quizzes. Click any entry to view photos.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {AWARDS.map((award) => (
            <button
              key={award.id}
              type="button"
              onClick={() => openAward(award)}
              className="card-hover group flex flex-col border border-line bg-surface/35 text-left hover:bg-surface/70 focus:outline-none focus-visible:ring-1 focus-visible:ring-ink"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-line bg-surface">
                <img
                  src={assetPath(`/images/awards/${award.folder}/award.jpg`)}
                  alt={award.title}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-300 group-hover:scale-[1.02] group-hover:grayscale-0"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold uppercase tracking-[0.12em]">
                    <span className="text-ink">{award.result}</span>
                    <span className="text-muted">{award.date}</span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold text-ink">
                    {award.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-muted">
                    {award.organization}
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/80">
                    {award.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted group-hover:text-ink">
                  <span>{award.photoCount + 1} Photos</span>
                  <span className="inline-flex items-center gap-1">
                    Inspect
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <SectionMotto
        section="awards"
        text={`${AWARDS.length} Recorded Results`}
      />

      {/* Lightweight Accessible Photo Gallery Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-line bg-canvas text-ink"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  {selected.result} · {selected.date}
                </div>
                <h3 className="mt-1 text-xl font-bold text-ink">
                  {selected.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs font-semibold text-muted">
                  {selected.organization}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-surface text-ink hover:border-ink/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Active Photo */}
            <div className="bg-surface p-4">
              <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-line bg-canvas">
                <img
                  src={activePhoto}
                  alt={selected.title}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Thumbnail Strip */}
              <div className="mt-3 flex flex-wrap gap-2">
                {getAwardPhotos(selected).map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActivePhoto(src)}
                    className={`h-14 w-20 overflow-hidden border transition-opacity ${
                      activePhoto === src
                        ? "border-ink opacity-100"
                        : "border-line opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${selected.title} view ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="border-t border-line px-6 py-5">
              <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
                {selected.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
