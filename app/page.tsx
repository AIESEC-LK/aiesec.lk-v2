import Navigation from "@/components/Navigation/Navigation";
import Footer from "@/components/Footer/Footer";
import { Hero } from "@/components/home/Hero";
import { VisionStory } from "@/components/home/VisionStory";
import { Impact } from "@/components/home/Impact";
import { Programmes } from "@/components/home/Programmes";
import { Experience } from "@/components/home/Experience";
import { Chapters } from "@/components/home/Chapters";
import { PhotoWall } from "@/components/home/PhotoWall";
import { Partners } from "@/components/home/Partners";
import { Faq } from "@/components/home/Faq";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Navigation overlay />
      <main>
        <Hero />
        <VisionStory />
        <Impact />
        <Programmes />
        <Experience />
        <Chapters />
        <PhotoWall />
        <Partners />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
