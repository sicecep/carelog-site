import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LegalPage } from "@/components/LegalPage";
import { DEFAULT_LOCALE } from "@/i18n/dictionary";
import { legalDocs } from "@/i18n/legal";
import { PageTitle } from "@/i18n/PageTitle";
import { getBuildYear } from "@/lib/buildYear";

const doc = legalDocs.terms[DEFAULT_LOCALE];

export const metadata: Metadata = {
  title: `${doc.title} — CareLog`,
  description: doc.metaDescription,
};

export default async function TermsPage() {
  const year = await getBuildYear();
  return (
    <>
      <PageTitle page="terms" />
      <Header />
      <main id="main">
        <LegalPage doc="terms" />
      </main>
      <Footer year={year} />
    </>
  );
}
