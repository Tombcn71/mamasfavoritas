import type { T } from "./types";

export function Categories({ t }: { t: T }) {
  const { categories } = t;
  return (
    <section id="categorias" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-widest text-primary uppercase">{categories.eyebrow}</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-balance">{categories.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{categories.text}</p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.items.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-transform hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-4xl" aria-hidden>{item.emoji}</span>
              <span className="font-serif text-lg font-medium">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
