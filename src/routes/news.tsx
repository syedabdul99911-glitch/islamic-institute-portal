import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News and Announcements — Lover of Deen Institution Online" },
      { name: "description", content: "Updates, reflections, announcements and news from Lover of Deen Institution Online." },
      { property: "og:title", content: "News and Announcements — Lover of Deen Institution Online" },
      { property: "og:description", content: "Updates, reflections, announcements and news from Lover of Deen Institution Online." },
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
      <PageHero eyebrow="BLOG & NEWS" title="Latest Articles" text="Reflections, announcements and programme updates." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-3">
        {posts.map((p) => (<article key={p.title} className="rounded-2xl border border-border bg-card p-7"><span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-gold">{p.category}</span><h2 className="mt-5 font-display text-lg font-bold text-primary">{p.title}</h2><p className="mt-3 text-xs text-muted-foreground">{p.date}</p></article>))}
      </section>
    </>
  );
}
