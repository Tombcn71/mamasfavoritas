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
  created_at: string;
};

export type NewRecipe = Omit<Recipe, "id" | "created_at">;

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
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
}

export async function listRecipes(): Promise<Recipe[]> {
  await ensureSchema();
  const rows = await db()`SELECT id, title, category, ingredients, steps, notes, image_urls, created_at::text
    FROM recipes ORDER BY created_at DESC`;
  return rows as Recipe[];
}

export async function getRecipe(id: number): Promise<Recipe | null> {
  await ensureSchema();
  const rows = await db()`SELECT id, title, category, ingredients, steps, notes, image_urls, created_at::text
    FROM recipes WHERE id = ${id}`;
  return (rows[0] as Recipe | undefined) ?? null;
}

export async function insertRecipe(r: NewRecipe) {
  await ensureSchema();
  await db()`INSERT INTO recipes (title, category, ingredients, steps, notes, image_urls)
    VALUES (${r.title}, ${r.category}, ${JSON.stringify(r.ingredients)}::jsonb, ${JSON.stringify(r.steps)}::jsonb,
            ${r.notes}, ${JSON.stringify(r.image_urls)}::jsonb)`;
}

export async function removeRecipe(id: number): Promise<string[]> {
  const rows = await db()`DELETE FROM recipes WHERE id = ${id} RETURNING image_urls`;
  return (rows[0]?.image_urls as string[] | undefined) ?? [];
}
