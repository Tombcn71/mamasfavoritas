import Link from "next/link";
import { ChefHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/dictionaries";
import type { T } from "./types";

export function Header({ t, lang }: { t: T; lang: Locale }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href={`/${lang}`} className="flex items-center gap-2 font-serif text-lg font-semibold">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <ChefHat className="size-4" />
          </span>
          {t.footer.rights}
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <a href="#como" className="hover:text-foreground">{t.nav.how}</a>
          <a href="#categorias" className="hover:text-foreground">{t.nav.categories}</a>
          <a href="#porque" className="hover:text-foreground">{t.nav.why}</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href={t.nav.switchTo}>{t.nav.switchLabel}</Link>
          </Button>
          <Button size="sm" className="hidden sm:inline-flex" asChild>
            <Link href={`/${lang}/recipes`}>{t.app.enter}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
