import Hero from "@/components/Hero";
import ProductWork from "@/components/ProductWork";
import CaseStudies from "@/components/CaseStudies";
import Experience from "@/components/Experience";
import Principles from "@/components/Principles";
import AIThinking from "@/components/AIThinking";
import Toolkit from "@/components/Toolkit";
import DecisionLog from "@/components/DecisionLog";
import Achievements from "@/components/Achievements";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductWork />
      <CaseStudies />
      <Experience />
      <Principles />
      <AIThinking />
      <Toolkit />
      <DecisionLog />
      <Achievements />
      <About />
      <Contact />
    </>
  );
}
