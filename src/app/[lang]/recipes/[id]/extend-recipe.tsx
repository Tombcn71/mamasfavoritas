"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadPage } from "@/lib/upload-client";
import type { T } from "@/components/landing/types";
import { extendRecipe } from "../../actions";

export function ExtendRecipe({ lang, id, t }: { lang: string; id: number; t: T }) {
  const router = useRouter();
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;
    setBusy(true);
    setFailed(false);
    setMessage(t.app.working);
    try {
      const urls: string[] = [];
      for (const f of files) urls.push(await uploadPage(f));
      const res = await extendRecipe(lang, id, urls);
      if (res.error) throw new Error("failed");
      setMessage(res.continued ? t.app.addedOk : t.app.addedNew);
      router.refresh();
    } catch {
      setFailed(true);
      setMessage("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={onPick} />
      <input ref={galleryRef} type="file" accept="image/*" multiple className="hidden" onChange={onPick} />
      <div className="flex flex-wrap gap-3">
        <Button type="button" size="lg" disabled={busy} onClick={() => cameraRef.current?.click()}>
          <Camera /> {t.app.addPage}
        </Button>
        <Button type="button" size="lg" variant="outline" disabled={busy} onClick={() => galleryRef.current?.click()}>
          <ImagePlus /> {t.app.pick}
        </Button>
      </div>
      {message && <p className="text-sm text-muted-foreground">{message}</p>}
      {failed && <p className="text-sm text-destructive">{t.app.error}</p>}
    </div>
  );
}
