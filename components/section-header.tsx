type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
};

export function SectionHeader({ eyebrow, title, copy, align = "left" }: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p> : null}
      <h2 className="font-serif text-4xl font-semibold leading-tight text-charcoal md:text-5xl">{title}</h2>
      {copy ? <p className="mt-5 text-base leading-8 text-graphite/80 md:text-lg">{copy}</p> : null}
    </div>
  );
}
