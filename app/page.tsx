
import Hero from "@/components/Hero/Hero";
import InfoRibbon from "@/components/Hero/InfoRibbon";
import Introduction from "@/components/Introduction/Introduction";
import Philosophy from "@/components/Philosophy/Philosophy";
import AboutProduct from "@/components/AboutProduct/AboutProduct";
import UnderstandingNasya from "@/components/UnderstandingNasya/UnderstandingNasya";
import Ingredients from "@/components/Ingredients/Ingredients";
import HowToUse from "@/components/HowToUse/HowToUse";
import Quality from "@/components/Quality/Quality";
import AboutGauPrasad from "@/components/AboutGauPrasad/AboutGauPrasad";
import FAQ from "@/components/FAQ/FAQ";
import Contact from "@/components/Contact/Contact";

export default function Home() {
  return (
    <main id="home">
      <Hero />
      <InfoRibbon />
      <Introduction />
      <Philosophy />
      <AboutProduct />
      <UnderstandingNasya />
      <Ingredients />
      <HowToUse />
      <Quality />
      <AboutGauPrasad />
      <FAQ />
      <Contact />
    </main>
  );
}
