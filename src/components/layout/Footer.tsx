import { liveSocials, site } from "@/data/site";
import { getBuildDate } from "@/lib/build-time";

export default async function Footer() {
  const year = (await getBuildDate()).slice(0, 4);
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-content flex-col gap-4 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}
        </p>
        {liveSocials.length > 0 && (
          <ul className="flex gap-5">
            {liveSocials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
