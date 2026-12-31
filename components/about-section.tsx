import { ABOUT_PARAGRAPHS, EDUCATION } from "@/lib/data";
import { SectionMotto } from "./section-motto";

export function AboutSection() {
  return (
    <section
      id="about"
      className="flex min-h-screen flex-col justify-between border-b border-line/60 px-6 py-10 sm:px-14"
    >
      <div
        data-section-heading="about"
        className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors duration-300"
      >
        02 / About
      </div>

      <div className="my-auto grid grid-cols-1 gap-12 py-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Bio */}
        <div className="lg:col-span-7">
          <h2
            data-section-heading="about"
            className="text-3xl font-bold tracking-tight text-ink transition-colors duration-300 sm:text-4xl"
          >
            Learning by taking things apart.
          </h2>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/85 sm:text-lg">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Right: Education & Quick Spec */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="card-hover border border-line bg-surface/40">
            <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              <span>Education</span>
              <span>{EDUCATION.period}</span>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-bold text-ink">{EDUCATION.school}</h3>
              <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                {EDUCATION.program}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/80">
                {EDUCATION.note}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Physics", "Chemistry", "Mathematics", "Computer Science"].map(
                  (subject) => (
                    <span
                      key={subject}
                      className="border border-line bg-canvas px-2.5 py-1 font-mono text-xs font-semibold text-ink"
                    >
                      {subject}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          <dl className="card-hover grid grid-cols-2 border border-line bg-surface/40 font-mono text-xs">
            <div className="border-r border-line p-4">
              <dt className="font-semibold uppercase tracking-[0.12em] text-muted">
                Age
              </dt>
              <dd className="mt-1 text-base font-bold text-ink">17</dd>
            </div>
            <div className="p-4">
              <dt className="font-semibold uppercase tracking-[0.12em] text-muted">
                Base
              </dt>
              <dd className="mt-1 text-base font-bold text-ink">Noida, IN</dd>
            </div>
          </dl>
        </div>
      </div>

      <SectionMotto section="about" text="Practical > Theory" />
    </section>
  );
}
