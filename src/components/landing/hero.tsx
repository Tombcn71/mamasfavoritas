import Link from "next/link";
import { ArrowRight, Heart, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { T } from "./types";

export function Hero({ t, lang }: { t: T; lang: string }) {
  const { hero } = t;
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-accent blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <Badge variant="secondary" className="mb-6">
            <Heart className="size-3" /> {hero.badge}
          </Badge>
          <h1 className="font-serif text-5xl leading-[1.05] font-semibold tracking-tight text-balance md:text-6xl">
            {hero.title} <span className="text-primary italic">{hero.highlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{hero.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <a href="#empezar">
                {hero.primary} <ArrowRight />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#como">{hero.secondary}</a>
            </Button>
          </div>
          <div className="mt-6">
            <Button size="lg" variant="secondary" asChild>
              <Link href={`/${lang}/recipes`}>
                <Upload /> {t.app.upload}
              </Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{hero.note}</p>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-2xl bg-secondary" />
          <div className="relative -rotate-2 rounded-2xl border border-border bg-card p-8 shadow-xl">
            <p className="font-hand text-2xl text-primary">{hero.card.handwritten}</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold">{hero.card.title}</h2>
            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="outline">{hero.card.category}</Badge>
              <span>{hero.card.by}</span>
            </div>
            <ul className="mt-6 space-y-2 border-t border-dashed border-border pt-6 text-sm">
              {hero.card.ingredients.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-hand text-xl leading-snug text-muted-foreground">{hero.card.step}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
