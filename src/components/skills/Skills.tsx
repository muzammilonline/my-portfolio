import Section from "@/components/ui/Section";
import { skills } from "@/data/skills";
import SkillCard from "./SkillCard";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The stack I build with"
      intro="Eleven tools I use daily to ship fast, typed, animated and AI-powered products end to end."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </ul>
    </Section>
  );
}
