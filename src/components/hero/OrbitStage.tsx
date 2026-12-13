import type { CSSProperties } from "react";
import Image from "next/image";
import SkillIcon from "@/components/ui/SkillIcon";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { ORBIT } from "@/lib/orbit";
import OrbitMotion from "./OrbitMotion";

const round = (n: number) => Math.round(n * 1e4) / 1e4;

/**
 * Static SSR ring: positions are pure CSS calc() off --stage, so the layout is
 * final before any JS runs (zero CLS). OrbitMotion then takes over `transform` per frame.
 */
export default function OrbitStage() {
  const count = skills.length;

  return (
    <div
      data-orbit-stage
      className="relative mx-auto aspect-square w-(--stage) [--stage:min(84vw,50svh,500px)] [perspective:1200px]"
    >
      <div data-orbit-layer className="absolute inset-0 [transform-style:preserve-3d]">
        {/* Portrait: CSS pop-in keeps it painted at opacity 1 (fast LCP). */}
        <div className="absolute top-1/2 left-1/2 size-[46%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative size-full animate-pop-in">
            <div aria-hidden="true" className="absolute -inset-6 rounded-full bg-accent/20 blur-2xl" />
            <Image
              src={site.avatar}
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 640px) 250px, 42vw"
              className="rounded-full border border-border object-cover object-[50%_20%]"
            />
          </div>
        </div>

        <ul aria-label="Core skills" className="absolute inset-0 [transform-style:preserve-3d]">
          {skills.map((skill, i) => {
            const theta = (i / count) * Math.PI * 2;
            const cos = round(Math.cos(theta));
            const sin = round(Math.sin(theta));
            return (
              <li key={skill.id} className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]">
                <a
                  href={`#skill-${skill.id}`}
                  aria-label={skill.name}
                  data-orbit-item={skill.id}
                  className="group absolute top-0 left-0 grid size-[max(2.5rem,calc(var(--stage)*0.12))] place-items-center rounded-2xl border border-border bg-surface/90 shadow-lg shadow-black/40 outline-none after:pointer-events-none after:absolute after:-inset-px after:rounded-2xl after:border after:border-(--c) after:opacity-0 after:shadow-[0_0_28px_-4px_var(--c)] after:transition-opacity after:duration-300 data-active:after:opacity-100 hover:after:opacity-100 focus-visible:after:opacity-100"
                  style={{
                    "--c": skill.color,
                    transform: `translate(-50%, -50%) translate3d(calc(var(--stage) * ${round(ORBIT.radius * cos)}), calc(var(--stage) * ${round(ORBIT.radius * ORBIT.tiltY * sin)}), calc(var(--stage) * ${round(ORBIT.radius * sin)}))`,
                  } as CSSProperties}
                >
                  <SkillIcon skill={skill} className="size-[55%]" />
                  {/* Label: opacity/transform only; the link's aria-label carries the name. */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 translate-y-1 rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-xs whitespace-nowrap text-fg opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-data-active:translate-y-0 group-data-active:opacity-100"
                  >
                    {skill.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <OrbitMotion />
    </div>
  );
}
