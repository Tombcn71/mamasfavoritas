import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { RecipeView } from "@/components/recipe-view";
import { getRecipe } from "@/lib/db";
import { getDictionary, isLocale } from "@/lib/dictionaries";
import { validFamilyToken } from "@/lib/family";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function FamilyRecipePage({ params }: PageProps<"/[lang]/familia/[token]/[id]">) {
  const { lang, token, id } = await params;
  if (!isLocale(lang) || !validFamilyToken(token)) notFound();
  const recipeId = Number(id);
  if (!Number.isInteger(recipeId)) notFound();
  const recipe = await getRecipe(recipeId);
  if (!recipe || !recipe.published) notFound();
  const t = getDictionary(lang);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10">
      <Link href={`/${lang}/familia/${token}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> {t.app.back}
      </Link>
      <div className="mt-6">
        <RecipeView recipe={recipe} t={t} />
      </div>
    </main>
  );
}
