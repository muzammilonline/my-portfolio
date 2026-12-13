import About from "@/components/about/About";
import Contact from "@/components/about/Contact";
import Hero from "@/components/hero/Hero";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/skills/Skills";
import SkillsFlightLazy from "@/components/skills/SkillsFlightLazy";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Skills />
      {/* Client island: orbit → skill-card flight overlay (page coordinates) */}
      <SkillsFlightLazy />
      <Projects />
      <About />
      <Contact />
    </main>
  );
}
