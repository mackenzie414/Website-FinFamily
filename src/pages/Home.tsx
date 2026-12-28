import Hero from "../components/Hero";
import Benefits from "../components/Benefits";
import Features from "../components/Features";
import Steps from "../components/Steps";
import Roles from "../components/Roles";
import Gallery from "../components/Gallery";
import Faq from "../components/Faq";
import Cta from "../components/Cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <Benefits />
      <Features />
      <Steps />
      <Roles />
      <Gallery />
      <Faq />
      <Cta />
    </main>
  );
}