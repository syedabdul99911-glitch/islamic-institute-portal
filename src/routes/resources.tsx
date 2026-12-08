import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Lover of Deen Institution Online" },
      { name: "description", content: "Islamic learning resources, guides and downloadable materials." },
      { property: "og:title", content: "Resources — Lover of Deen Institution Online" },
      { property: "og:description", content: "Islamic learning resources, guides and downloadable materials." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

void Link; void SectionTitle; void programmeGroups; void posts; void values;

function Page() {
  return (
    <>
      <PageHero eyebrow="RESOURCES" title="Learning Resources" text="Guides, articles and materials to support your learning — more coming soon, in sha Allah." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-3">
        {["Tajweed Rules Guide", "Salah Step-by-Step", "Daily Duas Collection", "Seerah Reading List", "Ramadan Preparation", "Islamic Q&A Archive"].map((t) => (
          <article key={t} className="rounded-2xl border border-border bg-card p-7"><span className="text-xs font-semibold uppercase tracking-wider text-gold">Coming soon</span><h2 className="mt-3 font-display text-lg font-bold text-primary">{t}</h2></article>
        ))}
      </section>
    </>
  );
}
