"use client";

import { useState } from "react";
import { Copy, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { T } from "@/components/landing/types";

export function ShareFamily({ url, t }: { url: string; t: T }) {
  const [copied, setCopied] = useState(false);
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${t.app.shareMsg} ${url}`)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(t.app.copy, url);
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="font-serif text-2xl font-semibold">{t.app.share}</h2>
      <p className="mt-1 text-muted-foreground">{t.app.shareHint}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button size="lg" asChild>
          <a href={whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle /> {t.app.whatsapp}
          </a>
        </Button>
        <Button size="lg" variant="outline" type="button" onClick={copy}>
          <Copy /> {copied ? t.app.copied : t.app.copy}
        </Button>
      </div>
    </section>
  );
}
