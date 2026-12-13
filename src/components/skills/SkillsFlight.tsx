"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, useGSAP } from "@/lib/gsap";
import { ORBIT } from "@/lib/orbit";
import { orbitBus, type OrbitController } from "@/lib/orbit-bus";

gsap.registerPlugin(ScrollTrigger);

const STAGGER = 0.04; // progress offset between consecutive items
const TEXT_DELAY = 0.45; // card text starts once its icon is ~half-way
const TEXT_SHIFT = 16; // px the text rises while fading in

type Point = { x: number; y: number };

/**
 * Scroll-scrubbed hand-off from the hero orbit to the Skills cards.
 *
 * Clones of each card's icon slot live in a document-anchored overlay
 * (position:absolute in page coordinates), so native scrolling moves them in
 * perfect sync. Start (orbit) and end (slot) points are measured once, at
 * freeze/refresh, never per frame; each frame only writes transform/opacity.
 */
export default function SkillsFlight() {
  const overlay = useRef<HTMLDivElement>(null);
  const [orbit, setOrbit] = useState<OrbitController | null>(null);
  useEffect(() => orbitBus.subscribe(setOrbit), []);

  useGSAP(
    () => {
      const layer = overlay.current;
      const section = document.getElementById("skills");
      if (!layer || !section || !orbit) return;

      const mm = gsap.matchMedia();
      mm.add(`(min-width: ${ORBIT.mobileBreakpoint}px) and (prefers-reduced-motion: no-preference)`, () => {
        const slots = orbit.items.map((item) =>
          section.querySelector<HTMLElement>(`[data-icon-slot="${item.dataset.orbitItem}"]`),
        );
        if (slots.some((s) => !s)) return;
        const targets = slots as HTMLElement[];
        const glyphs = targets.map((s) => s.firstElementChild as HTMLElement);
        const texts = targets.map((s) => s.parentElement!.querySelector<HTMLElement>("[data-skill-text]")!);
        const n = targets.length;
        const span = 1 - STAGGER * (n - 1); // progress length of one item's flight

        // Clones look exactly like the landing slot; they start scaled to the orbit item.
        const clones = targets.map((slot) => {
          const c = slot.cloneNode(true) as HTMLElement;
          c.removeAttribute("data-icon-slot");
          c.setAttribute("aria-hidden", "true");
          Object.assign(c.style, {
            position: "absolute",
            left: "0",
            top: "0",
            visibility: "hidden",
            willChange: "transform, opacity",
          });
          layer.append(c);
          return c;
        });

        const docCenter = (el: HTMLElement): Point & { w: number } => {
          const r = el.getBoundingClientRect();
          return { x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY, w: r.width };
        };
        let slotSize = 44;
        let ends: Point[] = [];
        let starts: (Point & { scale: number; opacity: number })[] = [];
        const measureEnds = () => {
          slotSize = targets[0].offsetWidth;
          ends = targets.map(docCenter);
        };
        const measureStarts = () => {
          starts = orbit.items.map((item) => {
            const c = docCenter(item); // projected bbox of the 3D item
            return { ...c, scale: c.w / slotSize, opacity: parseFloat(item.style.opacity || "1") };
          });
        };

        type Phase = "orbit" | "flying" | "landed";
        let phase: Phase | null = null;
        const setPhase = (next: Phase) => {
          if (next === phase) return;
          if (next !== "orbit" && !orbit.isFrozen()) {
            orbit.freeze();
            measureStarts();
          }
          const showOrbit = next === "orbit";
          orbit.items.forEach((el) => (el.style.visibility = showOrbit ? "" : "hidden"));
          clones.forEach((c) => (c.style.visibility = next === "flying" ? "visible" : "hidden"));
          glyphs.forEach((g) => (g.style.visibility = next === "landed" ? "" : "hidden"));
          if (showOrbit) orbit.resume();
          phase = next;
        };

        const ease = gsap.parseEase("power2.inOut");
        const easeY = gsap.parseEase("power3.in"); // y lags x slightly → gentle arc
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        const clamp01 = gsap.utils.clamp(0, 1);

        const render = (progress: number) => {
          setPhase(progress <= 0 ? "orbit" : progress >= 1 ? "landed" : "flying");
          for (let i = 0; i < n; i++) {
            const t = clamp01((progress - i * STAGGER) / span);
            const textT = clamp01((t - TEXT_DELAY) / (1 - TEXT_DELAY));
            texts[i].style.opacity = textT.toFixed(3);
            texts[i].style.transform = textT < 1 ? `translateY(${(TEXT_SHIFT * (1 - textT)).toFixed(2)}px)` : "";
            if (phase !== "flying" || !starts[i]) continue;
            const s = starts[i];
            const e = ends[i];
            const k = ease(t);
            const x = lerp(s.x, e.x, k) - slotSize / 2;
            const y = lerp(s.y, e.y, easeY(t)) - slotSize / 2;
            const c = clones[i].style;
            c.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${lerp(s.scale, 1, k).toFixed(3)})`;
            c.opacity = lerp(s.opacity, 1, k).toFixed(3);
          }
        };

        const proxy = { p: 0 };
        measureEnds();
        gsap.to(proxy, {
          p: 1,
          ease: "none",
          onUpdate: () => render(proxy.p),
          scrollTrigger: {
            trigger: section,
            start: "top bottom", // as soon as Skills peeks in
            end: "top 20%",
            scrub: 0.6,
            onRefresh: () => {
              measureEnds();
              if (orbit.isFrozen()) measureStarts();
              render(proxy.p);
            },
          },
        });
        render(proxy.p);

        return () => {
          clones.forEach((c) => c.remove());
          orbit.items.forEach((el) => (el.style.visibility = ""));
          glyphs.forEach((g) => (g.style.visibility = ""));
          texts.forEach((t) => {
            t.style.opacity = "";
            t.style.transform = "";
          });
          if (orbit.isFrozen()) orbit.resume();
        };
      });

      return () => mm.revert();
    },
    { dependencies: [orbit] },
  );

  return (
    <div
      ref={overlay}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-30 size-0 overflow-visible"
    />
  );
}
