import { Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { T } from "./types";

export function FinalCta({ t }: { t: T }) {
  const { cta } = t;
  return (
    <section id="empezar" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <Badge variant="secondary">{cta.soon}</Badge>
        <h2 className="mt-5 font-serif text-4xl font-semibold text-balance md:text-5xl">{cta.title}</h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{cta.text}</p>
        <Button size="lg" className="mt-8" disabled>
          <Bell /> {cta.button}
        </Button>
      </div>
    </section>
  );
}
