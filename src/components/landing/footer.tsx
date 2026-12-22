import type { T } from "./types";

export function Footer({ t }: { t: T }) {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-sm text-muted-foreground sm:flex-row">
        <p>{t.footer.tagline}</p>
        <p>© {new Date().getFullYear()} {t.footer.rights}</p>
      </div>
    </footer>
  );
}
