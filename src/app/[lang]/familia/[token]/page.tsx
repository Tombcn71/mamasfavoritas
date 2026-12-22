import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryKeys } from "@/lib/categories";
import { listRecipes } from "@/lib/db";
import { getDictionary, isLocale } from "@/lib/dictionaries";
import { validFamilyToken } from "@/lib/family";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function FamilyPage({ params }: PageProps<"/[lang]/familia/[token]">) {
  const { lang, token } = await params;
  if (!isLocale(lang) || !validFamilyToken(token)) notFound();
  const t = getDictionary(lang);
  const recipes = (await listRecipes()).filter((r) => r.published);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-12 px-5 py-10">
      <h1 className="font-serif text-4xl font-semibold">{t.app.familyTitle}</h1>
      {recipes.length === 0 && <p className="text-lg text-muted-foreground">{t.app.familyEmpty}</p>}
      {categoryKeys.map((key) => {
        const items = recipes.filter((r) => r.category === key);
        if (items.length === 0) return null;
        return (
          <section key={key}>
            <h2 className="font-serif text-2xl font-semibold">{t.app.categories[key]}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {items.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/${lang}/familia/${token}/${r.id}`}
                    className="block overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
                  >
                    {r.image_urls[0] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={r.image_urls[0]} alt="" className="aspect-[4/3] w-full object-cover" />
                    )}
                    <p className="p-3 font-serif font-medium">{r.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
