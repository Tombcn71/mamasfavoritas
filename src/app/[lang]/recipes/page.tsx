import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChefHat, LogOut, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categoryKeys } from "@/lib/categories";
import { listRecipes } from "@/lib/db";
import { getDictionary, isLocale } from "@/lib/dictionaries";
import { headers } from "next/headers";
import { familyToken } from "@/lib/family";
import { isAuthed } from "@/lib/session";
import { logout, publishAll } from "../actions";
import { ShareFamily } from "./share-family";
import { PageUploader } from "./page-uploader";

export const maxDuration = 300;

export default async function RecipesPage({ params }: PageProps<"/[lang]/recipes">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  if (!(await isAuthed())) redirect(`/${lang}/login`);

  const t = getDictionary(lang);
  const all = await listRecipes();
  const drafts = all.filter((r) => !r.published);
  const recipes = all.filter((r) => r.published);
  const host = (await headers()).get("host");
  const shareUrl = `https://${host}/${lang}/familia/${familyToken()}`;

  return (
    <>
      <header className="border-b border-border bg-background/85">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href={`/${lang}`} className="flex items-center gap-2 font-serif text-lg font-semibold">
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <ChefHat className="size-4" />
            </span>
            {t.footer.rights}
          </Link>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/${lang}/shopping`}>
                <ShoppingCart /> {t.app.shopping}
              </Link>
            </Button>
            <form action={logout.bind(null, lang)}>
              <Button variant="ghost" size="sm" type="submit">
                <LogOut /> {t.app.logout}
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-12 px-5 py-10">
        <h1 className="font-serif text-4xl font-semibold">{t.app.title}</h1>

        <PageUploader lang={lang} t={t} />

        {drafts.length > 0 && (
          <section className="rounded-2xl border-2 border-primary/40 bg-accent/60 p-6">
            <h2 className="font-serif text-2xl font-semibold">{t.app.drafts} ({drafts.length})</h2>
            <p className="mt-1 text-muted-foreground">{t.app.draftsHint}</p>
            <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {drafts.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/${lang}/recipes/${r.id}`}
                    className="block overflow-hidden rounded-2xl border border-border bg-card"
                  >
                    {r.image_urls[0] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={r.image_urls[0]} alt="" className="aspect-[4/3] w-full object-cover" />
                    )}
                    <div className="p-3">
                      <p className="font-serif font-medium">{r.title}</p>
                      {r.incomplete && (
                        <span className="mt-1 inline-block rounded-full bg-accent px-2 py-0.5 text-xs text-primary">
                          {t.app.incomplete}
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <form action={publishAll.bind(null, lang)} className="mt-6">
              <Button type="submit" size="lg" className="h-14 px-8 text-lg">{t.app.publishAll}</Button>
            </form>
          </section>
        )}

        {all.length === 0 && <p className="text-lg text-muted-foreground">{t.app.empty}</p>}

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
                      href={`/${lang}/recipes/${r.id}`}
                      className="block overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
                    >
                      {r.image_urls[0] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={r.image_urls[0]} alt="" className="aspect-[4/3] w-full object-cover" />
                      )}
                      <div className="p-3">
                        <p className="font-serif font-medium">{r.title}</p>
                        {r.incomplete && (
                          <span className="mt-1 inline-block rounded-full bg-accent px-2 py-0.5 text-xs text-primary">
                            {t.app.incomplete}
                          </span>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        {recipes.length > 0 && <ShareFamily url={shareUrl} t={t} />}
      </main>
    </>
  );
}
