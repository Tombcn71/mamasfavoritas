"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { login } from "../actions";
import type { T } from "@/components/landing/types";

export function LoginForm({ lang, t }: { lang: string; t: T }) {
  const [state, action, pending] = useActionState(login.bind(null, lang), { error: false });
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block text-sm font-medium">
        {t.app.password}
        <input
          type="password"
          name="password"
          required
          autoFocus
          className="mt-1 block w-full rounded-lg border border-input bg-background px-3 py-3 text-base outline-none focus:ring-2 focus:ring-ring"
        />
      </label>
      {state.error && <p className="text-sm text-destructive">{t.app.wrong}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {t.app.enter}
      </Button>
    </form>
  );
}
