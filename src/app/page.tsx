import { Audience } from "@/components/Audience";
import { Compare } from "@/components/Compare";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Incident } from "@/components/Incident";
import { LogDemo } from "@/components/LogDemo";
import { Offline } from "@/components/Offline";
import { Pricing } from "@/components/Pricing";
import { Steps } from "@/components/Steps";
import { PageTitle } from "@/i18n/PageTitle";
import { getBuildYear } from "@/lib/buildYear";

export default async function Home() {
  const year = await getBuildYear();
  return (
    <>
      <PageTitle page="home" />
      <Header />
      <main id="main">
        <Hero />
        <Compare />
        <LogDemo />
        <Incident />
        <Audience />
        <Offline />
        <Steps />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer year={year} />
    </>
  );
}
