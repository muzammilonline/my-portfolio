/**
 * Tiny module singleton so separate client islands can coordinate without
 * React context: useOrbit registers a controller, SkillsFlight (Step 9) drives it.
 * Nothing is registered under reduced motion, where the orbit stays static.
 */
export type OrbitController = {
  /** The stage element ([data-orbit-stage]). */
  stage: HTMLElement;
  /** Orbit items, in skills order. */
  items: HTMLElement[];
  /** Stop the loop and ignore hover/tilt; items hold their current transform. */
  freeze(): void;
  /** Hand control back to the orbit loop. */
  resume(): void;
  isFrozen(): boolean;
};

type Listener = (controller: OrbitController | null) => void;

let current: OrbitController | null = null;
const listeners = new Set<Listener>();

export const orbitBus = {
  /** Called by useOrbit. Returns an unregister function for cleanup. */
  register(controller: OrbitController) {
    current = controller;
    listeners.forEach((l) => l(controller));
    return () => {
      if (current !== controller) return;
      current = null;
      listeners.forEach((l) => l(null));
    };
  },
  get: () => current,
  /** Fires now if a controller exists, and again on every (un)registration. */
  subscribe(listener: Listener) {
    listeners.add(listener);
    if (current) listener(current);
    return () => void listeners.delete(listener);
  },
  freeze: () => current?.freeze(),
  resume: () => current?.resume(),
};

// Dev-only debug handle: `__orbit.freeze()` / `__orbit.resume()` in the console.
if (process.env.NODE_ENV !== "production" && typeof window !== "undefined") {
  (window as unknown as { __orbit: typeof orbitBus }).__orbit = orbitBus;
}
