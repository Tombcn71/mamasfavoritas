import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/dictionaries";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Categories } from "@/components/landing/categories";
import { Why } from "@/components/landing/why";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";

export default async function LandingPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Header t={t} lang={lang} />
      <main className="flex-1">
        <Hero t={t} lang={lang} />
        <HowItWorks t={t} />
        <Categories t={t} />
        <Why t={t} />
        <FinalCta t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
