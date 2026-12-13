/** Orbit geometry + timing, shared by the SSR ring and the client animation. */
export const ORBIT = {
  radius: 0.44, // × stage size
  tiltY: 0.32, // vertical squash of the ellipse
  speed: 0.22, // radians per second
  entryDelay: 0.35, // s, after the portrait pop-in starts
  entryStagger: 0.07, // s between items
  entryDuration: 1.1, // s per item
  mobileBreakpoint: 768, // px; below this: slower orbit, no scroll flight
  mobileSpeedFactor: 0.7,
} as const;
