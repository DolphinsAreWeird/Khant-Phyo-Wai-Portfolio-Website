import { About } from "@/components/About";
import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { FairWarning } from "@/components/FairWarning";
import { Hero } from "@/components/Hero";
import { MoreWork } from "@/components/MoreWork";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThisSemester } from "@/components/ThisSemester";
import { Timeline } from "@/components/Timeline";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ThisSemester />
        <About />
        <Work />
        <Approach />
        <MoreWork />
        <Timeline />
        <FairWarning />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
