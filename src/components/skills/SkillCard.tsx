import SkillIcon from "@/components/ui/SkillIcon";
import type { Skill } from "@/data/skills";

// data-* hooks are targets for the Step 9 orbit→card flight.
export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <li
      id={`skill-${skill.id}`}
      data-skill-card={skill.id}
      className="flex scroll-mt-24 gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-muted/40"
    >
      <span
        data-icon-slot={skill.id}
        className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-surface-2"
      >
        <SkillIcon skill={skill} className="size-6" />
      </span>
      <div data-skill-text>
        <h3 className="text-h3 font-semibold tracking-tight">{skill.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{skill.focus}</p>
      </div>
    </li>
  );
}
