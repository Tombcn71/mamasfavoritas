import { Camera, Sparkles, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { T } from "./types";

const icons = [Camera, Sparkles, Users];

export function HowItWorks({ t }: { t: T }) {
  const { how } = t;
  return (
    <section id="como" className="scroll-mt-20 bg-secondary/50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-medium tracking-widest text-primary uppercase">{how.eyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl font-semibold text-balance">{how.title}</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {how.steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <Card key={step.title} className="bg-card">
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-serif text-5xl text-border">{i + 1}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold">{step.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{step.text}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
