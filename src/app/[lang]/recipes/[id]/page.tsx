import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AlertTriangle, ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getRecipe } from "@/lib/db";
import { getDictionary, isLocale } from "@/lib/dictionaries";
import { isAuthed } from "@/lib/session";
import { addToShopping, deleteRecipe, togglePublished } from "../../actions";
import { ExtendRecipe } from "./extend-recipe";

export default async function RecipePage({ params }: PageProps<"/[lang]/recipes/[id]">) {
  const { lang, id } = await params;
  if (!isLocale(lang)) notFound();
  if (!(await isAuthed())) redirect(`/${lang}/login`);
  const recipeId = Number(id);
  if (!Number.isInteger(recipeId)) notFound();
  const recipe = await getRecipe(recipeId);
  if (!recipe) notFound();
  const t = getDictionary(lang);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10">
      <Link href={`/${lang}/recipes`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> {t.app.back}
      </Link>

      <article className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{t.app.categories[recipe.category]}</Badge>
          <Badge variant={recipe.published ? "default" : "outline"}>
            {recipe.published ? t.app.publishedLabel : t.app.draft}
          </Badge>
        </div>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-balance">{recipe.title}</h1>

        {recipe.incomplete && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-primary/40 bg-accent p-5">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="font-medium">{t.app.incomplete}</p>
              <p className="mt-1 text-muted-foreground">{t.app.incompleteHint}</p>
            </div>
          </div>
        )}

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
            <form action={addToShopping.bind(null, lang, recipe.id)} className="mt-4">
              <Button type="submit" variant="outline">
                <ShoppingCart /> {t.app.addToList}
              </Button>
            </form>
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

        <form action={togglePublished.bind(null, lang, recipe.id, !recipe.published)} className="mt-10">
          <Button type="submit" size="lg" variant={recipe.published ? "outline" : "default"} className="h-14 px-8 text-lg">
            {recipe.published ? t.app.unpublish : t.app.publish}
          </Button>
        </form>

        <section className="mt-6">
          <ExtendRecipe lang={lang} id={recipe.id} t={t} />
        </section>

        <form action={deleteRecipe.bind(null, lang, recipe.id)} className="mt-12">
          <Button variant="ghost" size="sm" type="submit">
            <Trash2 /> {t.app.delete}
          </Button>
        </form>
      </article>
    </main>
  );
}
