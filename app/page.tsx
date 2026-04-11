import Impact from "@/app/components/Impact";
import Outreach from "@/app/components/Outreach";
import Partners from "@/app/components/Partners";
import Files from "@/app/components/Files";
import About from "@/app/components/About";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import { LandingAccordionItem } from "@/src/components/ImageAccordion";

export default function Home() {
  return (
    <>
      <main>
        <LandingAccordionItem />
        <Impact />
        <Outreach />
        <About />
        <Partners />
        <Files />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
