import About from "../sections/About";
import CTASection from "../sections/CTA";
import Hero from "../sections/Hero";
import Work from "../sections/Impact";
import LogoMarquee from "../sections/LogosScroll";
import Process from "../sections/Prosses";
import Reviews from "../sections/Reviews";
import Team from "../sections/Tema";
import Projects from "../sections/Work";

export default function Home() {
  return (
  <div className="bg-[#000000]">
    <Hero/>
    <LogoMarquee/>
    <About/>
    <Projects/>
    <Process/>
    <Work/>
    <Reviews/>
    <Team/>
    <CTASection/>
  </div>
  );
}
