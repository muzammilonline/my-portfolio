import Section from "@/components/ui/Section";
import { liveSocials, site } from "@/data/site";
import ContactForm from "./ContactForm";

export default function Contact() {
  const hasLinks = Boolean(site.email) || liveSocials.length > 0;
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something"
      intro="Open to freelance work, full-time roles and interesting collaborations. Send a message and I'll get back to you."
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-6 text-muted">
          <p>Prefer email or socials? Reach me directly:</p>
          {hasLinks ? (
            <ul className="flex flex-wrap gap-3">
              {site.email && (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-block rounded-full border border-border px-5 py-2.5 font-medium text-fg transition-colors hover:border-muted"
                  >
                    {site.email}
                  </a>
                </li>
              )}
              {liveSocials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-border px-5 py-2.5 font-medium capitalize text-fg transition-colors hover:border-muted"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            // Shown until email/socials are filled in src/data/site.ts.
            <p className="text-sm">Direct links coming soon. The form is the fastest way to reach me.</p>
          )}
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
