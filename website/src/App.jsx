import Nav from "./components/Nav";
import ScrollRail from "./components/ScrollRail";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import StorySpine from "./components/StorySpine";
import Pipeline from "./components/Pipeline";
import Services from "./components/Services";
import Results from "./components/Results";
import Pricing from "./components/Pricing";
import Faq from "./components/Faq";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <ScrollRail />
      <main>
        <Hero />
        <Marquee />
        <StorySpine />
        <Pipeline />
        <Services />
        <Results />
        <Pricing />
        <Faq />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
