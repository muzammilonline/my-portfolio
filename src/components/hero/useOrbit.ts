"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ORBIT } from "@/lib/orbit";
import { orbitBus } from "@/lib/orbit-bus";

const TAU = Math.PI * 2;
const TILT_DEG = 8;
const HOVER_SCALE = 0.25; // +25% on the active item
const DIM = 0.5; // others drop to 50% opacity while one is active

/**
 * Drives the 3D orbit: one gsap.ticker callback writes `transform` + `opacity`
 * for every item (GPU-composited only). Real translateZ under preserve-3d lets
 * the browser depth-sort items behind/in front of the portrait.
 */
export function useOrbit(marker: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const stage = marker.current?.closest<HTMLElement>("[data-orbit-stage]");
    const layer = stage?.querySelector<HTMLElement>("[data-orbit-layer]");
    if (!stage || !layer) return;
    const hero = stage.closest<HTMLElement>("section") ?? stage;
    const items = gsap.utils.toArray<HTMLElement>("[data-orbit-item]", stage);
    const n = items.length;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ssrTransforms = items.map((el) => el.style.transform);
      // If the CSS no-JS fallback already revealed the ring, continue from it instead of re-entering.
      const alreadyVisible = getComputedStyle(items[0]).opacity === "1";
      const entry = items.map(() => ({ p: alreadyVisible ? 1 : 0 }));
      const highlight = items.map(() => ({ h: 0 })); // 0..1 per item
      // Phones get a calmer orbit; tracks viewport changes (e.g. rotation).
      const smallScreen = window.matchMedia(`(max-width: ${ORBIT.mobileBreakpoint - 1}px)`);
      const baseSpeed = () => ORBIT.speed * (smallScreen.matches ? ORBIT.mobileSpeedFactor : 1);
      const state: { angle: number; speed: number; focus: number } = { angle: 0, speed: baseSpeed(), focus: 0 }; // focus: 0..1, "some item is active"
      let size = stage.clientWidth;

      const render = () => {
        const r = size * ORBIT.radius;
        for (let i = 0; i < n; i++) {
          const theta = state.angle + (i / n) * TAU;
          const sin = Math.sin(theta);
          const p = entry[i].p;
          const h = highlight[i].h;
          const x = r * Math.cos(theta) * p;
          const y = r * ORBIT.tiltY * sin * p;
          const z = r * sin * p;
          const depth = 0.6 + 0.2 * (sin + 1); // back items dimmer
          const dim = 1 - DIM * state.focus * (1 - h);
          const el = items[i].style;
          el.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) scale(${(1 + HOVER_SCALE * h).toFixed(3)})`;
          el.opacity = (p * Math.max(depth, h) * dim).toFixed(3);
        }
      };

      const tick = (_time: number, deltaTime: number) => {
        state.angle += (state.speed * Math.min(deltaTime, 50)) / 1000;
        render();
      };

      for (const el of items) {
        el.style.animation = "none";
        el.style.willChange = "transform, opacity";
      }
      render();

      if (!alreadyVisible) {
        gsap.to(entry, {
          p: 1,
          duration: ORBIT.entryDuration,
          ease: "expo.out",
          delay: ORBIT.entryDelay,
          stagger: ORBIT.entryStagger,
        });
      }

      /* ---- Hover / keyboard focus: ease the orbit to a stop, highlight one item ---- */
      let active = -1;
      let frozen = false; // true while another island (SkillsFlight) owns the items
      const activate = (i: number) => {
        if (frozen || active === i) return;
        if (active > -1) deactivateItem(active);
        active = i;
        items[i].dataset.active = "";
        gsap.to(highlight[i], { h: 1, duration: 0.4, ease: "back.out(2)", overwrite: true });
        gsap.to(state, { speed: 0, focus: 1, duration: 0.5, ease: "power2.out", overwrite: true });
      };
      const deactivateItem = (i: number) => {
        delete items[i].dataset.active;
        gsap.to(highlight[i], { h: 0, duration: 0.35, ease: "power2.out", overwrite: true });
      };
      const release = (i: number) => {
        if (active !== i) return;
        deactivateItem(i);
        active = -1;
        gsap.to(state, { speed: baseSpeed(), focus: 0, duration: 0.9, ease: "power2.inOut", overwrite: true });
      };

      const unbinds = items.map((el, i) => {
        const on = () => activate(i);
        const off = () => release(i);
        const onFocus = () => el.matches(":focus-visible") && on();
        el.addEventListener("pointerenter", on);
        el.addEventListener("pointerleave", off);
        el.addEventListener("focus", onFocus);
        el.addEventListener("blur", off);
        return () => {
          el.removeEventListener("pointerenter", on);
          el.removeEventListener("pointerleave", off);
          el.removeEventListener("focus", onFocus);
          el.removeEventListener("blur", off);
        };
      });

      /* ---- Mouse tilt (fine pointers only): rotate the whole 3D layer ---- */
      let untilt = () => {};
      let resetTilt = () => {};
      if (window.matchMedia("(pointer: fine)").matches) {
        const rotX = gsap.quickTo(layer, "rotationX", { duration: 0.8, ease: "power3.out" });
        const rotY = gsap.quickTo(layer, "rotationY", { duration: 0.8, ease: "power3.out" });
        let rect: DOMRect | null = null;
        const invalidate = () => (rect = null);
        const onMove = (e: PointerEvent) => {
          if (frozen) return;
          rect ??= stage.getBoundingClientRect();
          const nx = gsap.utils.clamp(-1, 1, (e.clientX - rect.left - rect.width / 2) / (rect.width / 2));
          const ny = gsap.utils.clamp(-1, 1, (e.clientY - rect.top - rect.height / 2) / (rect.height / 2));
          rotY(nx * TILT_DEG);
          rotX(-ny * TILT_DEG);
        };
        const onLeave = () => {
          rotX(0);
          rotY(0);
        };
        resetTilt = onLeave;
        hero.addEventListener("pointermove", onMove);
        hero.addEventListener("pointerleave", onLeave);
        window.addEventListener("scroll", invalidate, { passive: true });
        window.addEventListener("resize", invalidate);
        untilt = () => {
          hero.removeEventListener("pointermove", onMove);
          hero.removeEventListener("pointerleave", onLeave);
          window.removeEventListener("scroll", invalidate);
          window.removeEventListener("resize", invalidate);
        };
      }

      /* ---- Run the loop only while on screen and not frozen (rAF already sleeps in hidden tabs) ---- */
      let running = false;
      let onScreen = false;
      const sync = () => {
        const shouldRun = onScreen && !frozen;
        if (shouldRun && !running) gsap.ticker.add(tick);
        if (!shouldRun) gsap.ticker.remove(tick);
        running = shouldRun;
      };
      const io = new IntersectionObserver(([e]) => {
        onScreen = e.isIntersecting;
        sync();
      });
      io.observe(stage);
      const ro = new ResizeObserver(([e]) => {
        size = e.contentRect.width;
        if (!running && !frozen) render();
      });
      ro.observe(stage);

      const onScreenSize = () => {
        if (active === -1 && !frozen) gsap.to(state, { speed: baseSpeed(), duration: 0.6, overwrite: true });
      };
      smallScreen.addEventListener("change", onScreenSize);

      /* ---- Controller for other islands (see lib/orbit-bus.ts) ---- */
      const unregister = orbitBus.register({
        stage,
        items,
        isFrozen: () => frozen,
        freeze() {
          if (frozen) return;
          frozen = true;
          // Settle into a clean resting pose: entry finished, no highlight, no tilt.
          gsap.killTweensOf([...entry, ...highlight, state]);
          entry.forEach((e) => (e.p = 1));
          highlight.forEach((h) => (h.h = 0));
          if (active > -1) delete items[active].dataset.active;
          active = -1;
          state.focus = 0;
          render();
          resetTilt();
          sync();
        },
        resume() {
          if (!frozen) return;
          frozen = false;
          state.speed = 0;
          gsap.to(state, { speed: baseSpeed(), duration: 1, ease: "power2.in", overwrite: true });
          render();
          sync();
        },
      });

      return () => {
        unregister();
        frozen = true;
        sync();
        io.disconnect();
        ro.disconnect();
        unbinds.forEach((u) => u());
        untilt();
        smallScreen.removeEventListener("change", onScreenSize);
        items.forEach((el, i) => {
          delete el.dataset.active;
          el.style.transform = ssrTransforms[i];
          el.style.opacity = el.style.willChange = el.style.animation = "";
        });
      };
    });

    return () => mm.revert();
  });
}
