import { site } from "@/data/site";
import OrbitStage from "./OrbitStage";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col items-center justify-center gap-6 overflow-hidden px-6 pt-20 pb-10 text-center"
    >
      <OrbitStage />
      <div className="max-w-3xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">{site.role}</p>
        <h1 id="hero-title" className="text-display font-semibold tracking-tight">
          {site.name}
        </h1>
        <p className="mt-4 text-lg text-muted">{site.tagline}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 font-medium text-bg transition-opacity hover:opacity-90"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 font-medium transition-colors hover:border-muted"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
