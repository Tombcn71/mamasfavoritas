import { neon } from "@neondatabase/serverless";
import type { CategoryKey } from "./categories";

export type Recipe = {
  id: number;
  title: string;
  category: CategoryKey;
  ingredients: string[];
  steps: string[];
  notes: string;
  image_urls: string[];
  incomplete: boolean;
  published: boolean;
  created_at: string;
};

export type NewRecipe = Omit<Recipe, "id" | "created_at" | "published">;

function db() {
  return neon(process.env.DATABASE_URL!);
}

async function ensureSchema() {
  await db()`CREATE TABLE IF NOT EXISTS recipes (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    ingredients JSONB NOT NULL DEFAULT '[]',
    steps JSONB NOT NULL DEFAULT '[]',
    notes TEXT NOT NULL DEFAULT '',
    image_urls JSONB NOT NULL DEFAULT '[]',
    incomplete BOOLEAN NOT NULL DEFAULT false,
    published BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
  await db()`ALTER TABLE recipes ADD COLUMN IF NOT EXISTS incomplete BOOLEAN NOT NULL DEFAULT false`;
  await db()`ALTER TABLE recipes ADD COLUMN IF NOT EXISTS published BOOLEAN NOT NULL DEFAULT false`;
}

export async function listRecipes(): Promise<Recipe[]> {
  await ensureSchema();
  const rows = await db()`SELECT id, title, category, ingredients, steps, notes, image_urls, incomplete, published, created_at::text
    FROM recipes ORDER BY created_at DESC`;
  return rows as Recipe[];
}

export async function getRecipe(id: number): Promise<Recipe | null> {
  await ensureSchema();
  const rows = await db()`SELECT id, title, category, ingredients, steps, notes, image_urls, incomplete, published, created_at::text
    FROM recipes WHERE id = ${id}`;
  return (rows[0] as Recipe | undefined) ?? null;
}

export async function insertRecipe(r: NewRecipe) {
  await ensureSchema();
  await db()`INSERT INTO recipes (title, category, ingredients, steps, notes, image_urls, incomplete)
    VALUES (${r.title}, ${r.category}, ${JSON.stringify(r.ingredients)}::jsonb, ${JSON.stringify(r.steps)}::jsonb,
            ${r.notes}, ${JSON.stringify(r.image_urls)}::jsonb, ${r.incomplete})`;
}

export async function updateRecipe(id: number, r: NewRecipe) {
  await db()`UPDATE recipes SET title = ${r.title}, category = ${r.category},
    ingredients = ${JSON.stringify(r.ingredients)}::jsonb, steps = ${JSON.stringify(r.steps)}::jsonb,
    notes = ${r.notes}, image_urls = ${JSON.stringify(r.image_urls)}::jsonb, incomplete = ${r.incomplete}
    WHERE id = ${id}`;
}

export async function setPublished(id: number, published: boolean) {
  await db()`UPDATE recipes SET published = ${published} WHERE id = ${id}`;
}

export async function publishAllDrafts() {
  await db()`UPDATE recipes SET published = true WHERE published = false`;
}

export async function removeRecipe(id: number): Promise<string[]> {
  const rows = await db()`DELETE FROM recipes WHERE id = ${id} RETURNING image_urls`;
  return (rows[0]?.image_urls as string[] | undefined) ?? [];
}

export type ShoppingItem = { id: number; text: string; recipe_title: string; done: boolean };

async function ensureShopping() {
  await db()`CREATE TABLE IF NOT EXISTS shopping_items (
    id SERIAL PRIMARY KEY,
    text TEXT NOT NULL,
    recipe_title TEXT NOT NULL DEFAULT '',
    done BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
}

export async function listShopping(): Promise<ShoppingItem[]> {
  await ensureShopping();
  const rows = await db()`SELECT id, text, recipe_title, done FROM shopping_items ORDER BY done, created_at, id`;
  return rows as ShoppingItem[];
}

export async function addShopping(items: string[], recipeTitle: string) {
  await ensureShopping();
  for (const text of items) {
    await db()`INSERT INTO shopping_items (text, recipe_title) VALUES (${text}, ${recipeTitle})`;
  }
}

export async function setShoppingDone(id: number, done: boolean) {
  await db()`UPDATE shopping_items SET done = ${done} WHERE id = ${id}`;
}

export async function clearShoppingDone() {
  await db()`DELETE FROM shopping_items WHERE done = true`;
}
