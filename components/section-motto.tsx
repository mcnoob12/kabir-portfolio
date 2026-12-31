interface SectionMottoProps {
  section: "intro" | "about" | "hardware" | "markets" | "awards" | "contact";
  text: string;
}

const SECONDARY_TONE: Record<SectionMottoProps["section"], string> = {
  intro: "var(--tone-markets)",
  about: "var(--tone-contact)",
  hardware: "var(--tone-awards)",
  markets: "var(--tone-intro)",
  awards: "var(--tone-hardware)",
  contact: "var(--tone-about)",
};

export function SectionMotto({ section, text }: SectionMottoProps) {
  const primary = `var(--tone-${section})`;
  const secondary = SECONDARY_TONE[section];

  return (
    <div className="pt-4">
      <span
        className="motto-shift inline-block font-mono text-xs font-bold uppercase tracking-[0.2em]"
        style={{
          backgroundImage: `linear-gradient(90deg, var(--muted), ${primary}, ${secondary}, var(--muted))`,
        }}
      >
        {text}
      </span>
    </div>
  );
}
