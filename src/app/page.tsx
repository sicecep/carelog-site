import { AppFlow } from "@/components/AppFlow";
import { Audience } from "@/components/Audience";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LogDemo } from "@/components/LogDemo";
import { Pains } from "@/components/Pains";
import { Pricing } from "@/components/Pricing";
import { Steps } from "@/components/Steps";
import { Commitments, Privacy } from "@/components/TrustGrid";

/** Cached so the page stays static; refreshed whenever the cache revalidates. */
async function getBuildYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Home() {
  const year = await getBuildYear();
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <LogDemo />
        <Pains />
        <Audience />
        <AppFlow />
        <Steps />
        <Privacy />
        <Commitments />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer year={year} />
    </>
  );
}
