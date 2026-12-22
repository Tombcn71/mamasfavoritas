import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { listShopping } from "@/lib/db";
import { getDictionary, isLocale } from "@/lib/dictionaries";
import { isAuthed } from "@/lib/session";
import { clearShopping, toggleShopping } from "../actions";

export default async function ShoppingPage({ params }: PageProps<"/[lang]/shopping">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  if (!(await isAuthed())) redirect(`/${lang}/login`);
  const t = getDictionary(lang);
  const items = await listShopping();
  const hasDone = items.some((i) => i.done);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-10">
      <Link href={`/${lang}/recipes`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> {t.app.back}
      </Link>
      <h1 className="mt-6 font-serif text-4xl font-semibold">{t.app.shopping}</h1>

      {items.length === 0 && <p className="mt-6 text-lg text-muted-foreground">{t.app.shoppingEmpty}</p>}

      <ul className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
        {items.map((item) => (
          <li key={item.id}>
            <form action={toggleShopping.bind(null, lang, item.id, !item.done)}>
              <button type="submit" className="flex w-full items-center gap-4 px-4 py-4 text-left">
                <span
                  className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 ${
                    item.done ? "border-primary bg-primary text-primary-foreground" : "border-border"
                  }`}
                >
                  {item.done && <Check className="size-4" />}
                </span>
                <span className={item.done ? "text-muted-foreground line-through" : ""}>
                  <span className="text-lg">{item.text}</span>
                  {item.recipe_title && (
                    <span className="block text-sm text-muted-foreground">
                      {t.app.fromRecipe} {item.recipe_title}
                    </span>
                  )}
                </span>
              </button>
            </form>
          </li>
        ))}
      </ul>

      {hasDone && (
        <form action={clearShopping.bind(null, lang)} className="mt-6">
          <Button type="submit" variant="outline">{t.app.clearDone}</Button>
        </form>
      )}
    </main>
  );
}
