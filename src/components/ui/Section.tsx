import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  eyebrow?: string;
  intro?: string;
  className?: string;
  children: ReactNode;
};

/** Semantic section: one <h2>, labelled landmark, consistent rhythm. */
export default function Section({ id, title, eyebrow, intro, className = "", children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-14 py-section ${className}`}>
      <div className="mx-auto max-w-content px-6">
        <header className="mb-12 max-w-2xl">
          {eyebrow && (
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          )}
          <h2 id={headingId} className="text-h2 font-semibold tracking-tight">
            {title}
          </h2>
          {intro && <p className="mt-4 text-muted">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
