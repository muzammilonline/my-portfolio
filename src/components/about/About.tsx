import Section from "@/components/ui/Section";
import { site } from "@/data/site";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Building for speed and feel" className="border-t border-border">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
        {site.about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
