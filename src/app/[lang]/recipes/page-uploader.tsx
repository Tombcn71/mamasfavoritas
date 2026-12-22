"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { uploadPage } from "@/lib/upload-client";
import { Camera, ImagePlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { T } from "@/components/landing/types";
import type { NewRecipe } from "@/lib/db";
import { readBatch } from "../actions";

const BATCH = 8;

type Page = { id: string; file: File; preview: string };

export function PageUploader({ lang, t }: { lang: string; t: T }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []).map((file) => ({
      id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
      file,
      preview: URL.createObjectURL(file),
    }));
    setPages((prev) => [...prev, ...picked]);
    e.target.value = "";
  }

  function remove(id: string) {
    setPages((prev) => prev.filter((p) => p.id !== id));
  }

  async function run() {
    setBusy(true);
    setFailed(false);
    try {
      const urls: string[] = [];
      for (let i = 0; i < pages.length; i++) {
        setStatus(`${t.app.uploadingPage} ${i + 1} / ${pages.length}`);
        urls.push(await uploadPage(pages[i].file));
      }

      let carry: NewRecipe | null = null;
      let total = 0;
      for (let i = 0; i < urls.length; i += BATCH) {
        const chunk = urls.slice(i, i + BATCH);
        setStatus(`${t.app.reading} ${i + 1}–${i + chunk.length} / ${urls.length}`);
        const res = await readBatch(lang, chunk, carry, i + BATCH >= urls.length);
        if (res.error) throw new Error("read failed");
        total += res.saved;
        carry = res.carry;
      }

      setPages([]);
      setStatus(`${t.app.done}: ${total}`);
      router.refresh();
    } catch {
      setFailed(true);
      setStatus("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-6">
      <h2 className="font-serif text-2xl font-semibold">{t.app.addTitle}</h2>
      <p className="text-muted-foreground">{t.app.addText}</p>

      <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={onPick} />
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={onPick} />
      <div className="flex flex-wrap gap-3">
        <Button type="button" size="lg" disabled={busy} onClick={() => cameraRef.current?.click()}>
          <Camera /> {pages.length > 0 ? t.app.nextPage : t.app.camera}
        </Button>
        <Button type="button" size="lg" variant="outline" disabled={busy} onClick={() => inputRef.current?.click()}>
          <ImagePlus /> {t.app.pick}
        </Button>
      </div>

      {pages.length > 0 && (
        <>
          <ul className="flex flex-wrap gap-3">
            {pages.map((p, i) => (
              <li key={p.id} className="relative size-20 overflow-hidden rounded-lg border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.preview} alt="" className="size-full object-cover" />
                <span className="absolute bottom-1 left-1 rounded bg-foreground/70 px-1.5 text-xs text-background">{i + 1}</span>
                {!busy && (
                  <button
                    type="button"
                    aria-label={t.app.delete}
                    onClick={() => remove(p.id)}
                    className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-full bg-foreground/70 text-background"
                  >
                    <X className="size-3" />
                  </button>
                )}
              </li>
            ))}
          </ul>
          <Button type="button" size="lg" disabled={busy} onClick={run}>
            {busy ? t.app.working : `${t.app.readSave} (${pages.length})`}
          </Button>
        </>
      )}

      {status && <p className="text-sm text-muted-foreground">{status}</p>}
      {failed && <p className="text-sm text-destructive">{t.app.error}</p>}
    </div>
  );
}
