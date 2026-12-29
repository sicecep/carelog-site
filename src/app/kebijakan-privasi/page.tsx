import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/config/metadata";
import { SITE_NAME } from "@/config/site";
import { DEFAULT_LOCALE } from "@/i18n/dictionary";
import { legalDocs } from "@/i18n/legal";
import { PageTitle } from "@/i18n/PageTitle";
import { getBuildYear } from "@/lib/buildYear";

const doc = legalDocs.privacy[DEFAULT_LOCALE];

export const metadata: Metadata = pageMetadata(`${doc.title} — ${SITE_NAME}`, doc.metaDescription);

export default async function PrivacyPage() {
  const year = await getBuildYear();
  return (
    <>
      <PageTitle page="privacy" />
      <Header />
      <main id="main">
        <LegalPage doc="privacy" />
      </main>
      <Footer year={year} />
    </>
  );
}
