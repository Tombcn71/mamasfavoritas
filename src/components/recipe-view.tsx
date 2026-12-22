import { Badge } from "@/components/ui/badge";
import type { T } from "@/components/landing/types";
import type { Recipe } from "@/lib/db";

export function RecipeView({ recipe, t }: { recipe: Recipe; t: T }) {
  return (
    <article>
      <Badge variant="secondary">{t.app.categories[recipe.category]}</Badge>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-balance">{recipe.title}</h1>

      {recipe.ingredients.length > 0 && (
        <section className="mt-8">
          <h2 className="font-serif text-2xl font-semibold">{t.app.ingredients}</h2>
          <ul className="mt-3 space-y-2">
            {recipe.ingredients.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {recipe.steps.length > 0 && (
        <section className="mt-8">
          <h2 className="font-serif text-2xl font-semibold">{t.app.steps}</h2>
          <ol className="mt-3 space-y-4">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground">
                  {i + 1}
                </span>
                <p className="leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {recipe.notes && (
        <section className="mt-8 rounded-2xl bg-secondary p-5">
          <h2 className="font-hand text-2xl text-primary">{t.app.notes}</h2>
          <p className="mt-1 leading-relaxed">{recipe.notes}</p>
        </section>
      )}

      {recipe.image_urls.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-semibold">{t.app.original}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-3">
            {recipe.image_urls.map((url) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt="" className="w-full rounded-xl border border-border" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
