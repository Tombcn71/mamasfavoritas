import type { T } from "./types";

export function Why({ t }: { t: T }) {
  const { why } = t;
  return (
    <section id="porque" className="scroll-mt-20 bg-primary py-20 text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div>
          <p className="text-sm font-medium tracking-widest uppercase opacity-80">{why.eyebrow}</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-balance">{why.title}</h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed opacity-95">
          {why.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <blockquote className="mt-8 border-l-2 border-primary-foreground/50 pl-5 font-hand text-3xl leading-snug">
            {why.quote}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
