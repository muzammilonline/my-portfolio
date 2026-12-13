"use client";

import { useRef } from "react";
import { useOrbit } from "./useOrbit";

/**
 * Tiny client island: the stage markup (portrait + ring) stays server-rendered;
 * this only attaches the animation to its nearest [data-orbit-stage].
 */
export default function OrbitMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useOrbit(marker);
  return <span ref={marker} hidden />;
}
