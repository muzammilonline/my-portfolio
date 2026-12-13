import type { Skill } from "@/data/skills";

type SkillIconProps = { skill: Skill; className?: string };

/** Inline brand glyph: no network request, inherits size from className. */
export default function SkillIcon({ skill, className = "size-6" }: SkillIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} fill={skill.color}>
      <path d={skill.path} />
    </svg>
  );
}
