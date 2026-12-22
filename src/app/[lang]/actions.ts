"use server";

import { del } from "@vercel/blob";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { addShopping, clearShoppingDone, getRecipe, insertRecipe, publishAllDrafts, setPublished, setShoppingDone, removeRecipe, updateRecipe, type NewRecipe } from "@/lib/db";
import { readPages } from "@/lib/reader";
import { createSession, destroySession, isAuthed, passwordMatches } from "@/lib/session";
import { isLocale } from "@/lib/dictionaries";

export async function login(lang: string, _prev: { error: boolean }, formData: FormData) {
  if (!isLocale(lang)) redirect("/es");
  if (!passwordMatches(String(formData.get("password") ?? ""))) return { error: true };
  await createSession();
  redirect(`/${lang}/recipes`);
}

export async function logout(lang: string) {
  await destroySession();
  redirect(`/${lang}`);
}

const isOurBlob = (u: string) => /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\//.test(u);

/**
 * Reads one batch of pages. Recipes found are saved, except the last one, which is
 * returned as `carry` because it may continue on the first pages of the next batch.
 * The final batch (isLast) saves everything.
 */
export async function readBatch(
  lang: string,
  urls: string[],
  carry: NewRecipe | null,
  isLast: boolean,
): Promise<{ saved: number; carry: NewRecipe | null; error?: boolean }> {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  if (urls.length === 0 || urls.length > 12 || !urls.every(isOurBlob)) throw new Error("Invalid pages");

  try {
    const { recipes, continuesCarry } = await readPages(urls, carry);
    let saved = 0;
    const toSave: NewRecipe[] = [];

    if (carry && !continuesCarry) toSave.push(carry);
    toSave.push(...recipes);

    let nextCarry: NewRecipe | null = null;
    if (!isLast && toSave.length > 0) nextCarry = toSave.pop()!;

    for (const r of toSave) {
      await insertRecipe(r);
      saved++;
    }
    revalidatePath(`/${lang}/recipes`);
    return { saved, carry: nextCarry };
  } catch (e) {
    console.error(e);
    return { saved: 0, carry, error: true };
  }
}

export async function deleteRecipe(lang: string, id: number) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  const urls = await removeRecipe(id);
  if (urls.length) await del(urls);
  revalidatePath(`/${lang}/recipes`);
  redirect(`/${lang}/recipes`);
}

export async function extendRecipe(
  lang: string,
  id: number,
  urls: string[],
): Promise<{ continued: boolean; added: number; error?: boolean }> {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  if (urls.length === 0 || urls.length > 12 || !urls.every(isOurBlob)) throw new Error("Invalid pages");
  const current = await getRecipe(id);
  if (!current) throw new Error("Not found");

  try {
    const carry: NewRecipe = {
      title: current.title,
      category: current.category,
      ingredients: current.ingredients,
      steps: current.steps,
      notes: current.notes,
      image_urls: current.image_urls,
      incomplete: current.incomplete,
    };
    const { recipes, continuesCarry } = await readPages(urls, carry);
    let rest = recipes;
    if (continuesCarry) {
      await updateRecipe(id, recipes[0]);
      rest = recipes.slice(1);
    }
    for (const r of rest) await insertRecipe(r);
    revalidatePath(`/${lang}/recipes`);
    revalidatePath(`/${lang}/recipes/${id}`);
    return { continued: continuesCarry, added: rest.length };
  } catch (e) {
    console.error(e);
    return { continued: false, added: 0, error: true };
  }
}

export async function addToShopping(lang: string, recipeId: number) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  const recipe = await getRecipe(recipeId);
  if (!recipe) throw new Error("Not found");
  await addShopping(recipe.ingredients, recipe.title);
  revalidatePath(`/${lang}/shopping`);
  redirect(`/${lang}/shopping`);
}

export async function toggleShopping(lang: string, id: number, done: boolean) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  await setShoppingDone(id, done);
  revalidatePath(`/${lang}/shopping`);
}

export async function clearShopping(lang: string) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  await clearShoppingDone();
  revalidatePath(`/${lang}/shopping`);
}

export async function publishAll(lang: string) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  await publishAllDrafts();
  revalidatePath(`/${lang}/recipes`);
}

export async function togglePublished(lang: string, id: number, published: boolean) {
  if (!(await isAuthed())) throw new Error("Unauthorized");
  await setPublished(id, published);
  revalidatePath(`/${lang}/recipes`);
  revalidatePath(`/${lang}/recipes/${id}`);
}
