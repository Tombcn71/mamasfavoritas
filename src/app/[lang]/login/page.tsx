import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/dictionaries";
import { LoginForm } from "./login-form";

export default async function LoginPage({ params }: PageProps<"/[lang]/login">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-lg">
        <h1 className="font-serif text-3xl font-semibold">{t.app.loginTitle}</h1>
        <p className="mt-2 text-muted-foreground">{t.app.loginText}</p>
        <LoginForm lang={lang} t={t} />
      </div>
    </main>
  );
}
