import Anthropic from "@anthropic-ai/sdk";
import { categoryKeys, type CategoryKey } from "./categories";
import type { NewRecipe } from "./db";

const client = new Anthropic();

export type Draft = NewRecipe;

type Extracted = {
  title: string;
  category: CategoryKey;
  ingredients: string[];
  steps: string[];
  notes: string;
  continues_previous: boolean;
  incomplete: boolean;
  pages: number[];
};

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["recipes"],
  properties: {
    recipes: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "category", "ingredients", "steps", "notes", "continues_previous", "incomplete", "pages"],
        properties: {
          title: { type: "string" },
          category: { type: "string", enum: [...categoryKeys] },
          ingredients: { type: "array", items: { type: "string" } },
          steps: { type: "array", items: { type: "string" } },
          notes: { type: "string" },
          continues_previous: { type: "boolean" },
          incomplete: { type: "boolean" },
          pages: { type: "array", items: { type: "integer" } },
        },
      },
    },
  },
} as const;

const SYSTEM = `You read photographs of handwritten family cookbooks and recipe notes (usually in Spanish) and turn them into clean, structured recipes.

You receive numbered pages in reading order. Use the context of ALL pages together:
- One recipe can span several pages. Merge it into a single recipe.
- One page can hold several recipes. Split them.
- Ingredient lists and steps can be on different pages from the title. Connect them.
- Ignore page numbers, doodles and unrelated scribbles, but keep personal remarks (tips, who the recipe is from, occasions) in "notes".

Rules:
- Keep the ORIGINAL language and wording of the writer. Do not translate. Fix only obvious spelling slips.
- Do not invent quantities, ingredients or steps. If something is missing, leave it out. If a word is unreadable, write [ilegible]; if you are unsure, add a short remark to "notes".
- Recipes written as flowing prose: split into ingredients and numbered-order steps as faithfully as possible.
- "category" is the single best fit of: entrantes (starters, tapas), ensaladas (salads), sopas (soups, stews, creams), pastas (pasta, lasagna, cannelloni), arroces (rice, paella), carnes (meat, poultry), pescados (fish, seafood), verduras (vegetables, legumes), principal (other main courses), postre (desserts: flan, cakes, puddings), dulces (cookies, sweets), panes (bread, dough, pastry, empanadas), navidad (Christmas and New Year dishes), cumpleanos (birthday recipes, e.g. birthday cakes), fiestas (other parties and celebrations), desayunos (breakfast, snacks), bebidas (drinks), salsas (sauces, dressings), conservas (preserves, jams, pickles), otros. Use the occasion mentioned by the writer (Navidad, cumpleaños) when she names one, otherwise the type of dish.
- "incomplete" is true when the recipe looks cut off and probably continues on a page you do not have: ingredients without any method, a method that stops mid-sentence, a title with nothing under it, or a note such as "sigue", "continúa", "ver vuelta". Otherwise false.
- "pages" lists the page numbers (as numbered in this request) that the recipe appears on.
- If a recipe from the PREVIOUS batch is provided and the first pages continue it, output the complete merged recipe first, with continues_previous = true. Otherwise do not repeat it and set continues_previous = false for all.`;

export async function readPages(
  urls: string[],
  carry: Draft | null,
): Promise<{ recipes: Draft[]; continuesCarry: boolean }> {
  const content: Anthropic.ContentBlockParam[] = [];

  if (carry) {
    content.push({
      type: "text",
      text: `The previous batch ended with this recipe, which may continue on the first pages below:\n${JSON.stringify({
        title: carry.title,
        category: carry.category,
        ingredients: carry.ingredients,
        steps: carry.steps,
        notes: carry.notes,
      })}`,
    });
  }

  urls.forEach((url, i) => {
    content.push({ type: "text", text: `Page ${i + 1}:` });
    content.push({ type: "image", source: { type: "url", url } });
  });
  content.push({ type: "text", text: "Extract all recipes from these pages." });

  const message = await client.messages
    .stream({
      model: "claude-opus-5-5",
      max_tokens: 32000,
      system: SYSTEM,
      output_config: { format: { type: "json_schema", schema } },
      messages: [{ role: "user", content }],
    })
    .finalMessage();

  if (message.stop_reason === "refusal" || message.stop_reason === "max_tokens") {
    throw new Error(`Reading stopped: ${message.stop_reason}`);
  }
  const text = message.content.find((b): b is Anthropic.TextBlock => b.type === "text")?.text;
  if (!text) throw new Error("No answer from model");

  const parsed = JSON.parse(text) as { recipes: Extracted[] };
  const recipes: Draft[] = parsed.recipes.map((r) => {
    const pageUrls = r.pages
      .map((p) => urls[p - 1])
      .filter((u): u is string => Boolean(u));
    return {
      title: r.title,
      category: r.category,
      ingredients: r.ingredients,
      steps: r.steps,
      notes: r.notes,
      incomplete: r.incomplete,
      image_urls: [...new Set(r.continues_previous && carry ? [...carry.image_urls, ...pageUrls] : pageUrls)],
    };
  });
  const continuesCarry = Boolean(carry) && parsed.recipes[0]?.continues_previous === true;
  return { recipes, continuesCarry };
}
