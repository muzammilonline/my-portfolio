"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ORBIT } from "@/lib/orbit";

const SkillsFlight = dynamic(() => import("./SkillsFlight"), { ssr: false });

/**
 * Loads the scroll flight (incl. ScrollTrigger) only where it can run (wide screen,
 * motion allowed), and only once the browser is idle, keeping it off the critical path.
 */
export default function SkillsFlightLazy() {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      `(min-width: ${ORBIT.mobileBreakpoint}px) and (prefers-reduced-motion: no-preference)`,
    );
    const idle = typeof window.requestIdleCallback === "function";
    let handle: number | undefined;
    const schedule = () => {
      if (!mq.matches || handle !== undefined) return;
      handle = idle
        ? window.requestIdleCallback(() => setLoad(true), { timeout: 1500 })
        : window.setTimeout(() => setLoad(true), 300);
    };
    schedule();
    mq.addEventListener("change", schedule);
    return () => {
      mq.removeEventListener("change", schedule);
      if (handle === undefined) return;
      if (idle) window.cancelIdleCallback(handle);
      else clearTimeout(handle);
    };
  }, []);

  return load ? <SkillsFlight /> : null;
}
