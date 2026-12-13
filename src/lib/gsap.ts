"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Core only. ScrollTrigger is registered inside the lazily loaded SkillsFlight
// chunk so it never weighs on first load.
gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };
