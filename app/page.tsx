import Navigation from "@/components/Navigation/Navigation";
import Footer from "@/components/Footer/Footer";
import { SmoothScroll } from "@/components/landing/SmoothScroll";
import { Loader } from "@/components/landing/Loader";
import { IntroHero } from "@/components/landing/IntroHero";
import { WhyWeExist } from "@/components/landing/WhyWeExist";
import { WorldWide } from "@/components/landing/WorldWide";
import { ProgrammeDeck } from "@/components/landing/ProgrammeDeck";
import { FirstSteps } from "@/components/landing/FirstSteps";
import { DearWorld } from "@/components/landing/DearWorld";
import { FloatingCta } from "@/components/landing/FloatingCta";
import { PearlSeason } from "@/components/landing/PearlSeason";
import { TakeFlight } from "@/components/landing/TakeFlight";
import { Chapters } from "@/components/home/Chapters";
import { Partners } from "@/components/home/Partners";
import { Faq } from "@/components/home/Faq";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Loader />
      <Navigation />
      <main>
        <IntroHero />
        <WhyWeExist />
        <WorldWide />
        <ProgrammeDeck />
        <FirstSteps />
        <DearWorld />
        <Chapters />
        <Partners />
        <Faq />
        <TakeFlight />
        <Contact />
      </main>
      <Footer />
      <FloatingCta />
      <PearlSeason />
    </>
  );
}
