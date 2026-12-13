import { nav, site } from "@/data/site";

// Solid translucent bg (no backdrop-blur) keeps scrolling cheap to composite.
export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-bg/95">
      <div className="mx-auto flex h-14 max-w-content items-center justify-between px-6">
        <a href="#top" className="font-semibold tracking-tight">
          {site.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex gap-4 text-sm text-muted sm:gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
