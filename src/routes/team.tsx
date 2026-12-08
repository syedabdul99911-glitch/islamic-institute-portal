import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team and Leadership — Lover of Deen Institution Online" },
      { name: "description", content: "The teachers, scholars and leadership behind Lover of Deen Institution Online." },
      { property: "og:title", content: "Our Team and Leadership — Lover of Deen Institution Online" },
      { property: "og:description", content: "The teachers, scholars and leadership behind Lover of Deen Institution Online." },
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
      <PageHero eyebrow="OUR TEAM" title="Team and Leadership" text="Dedicated teachers and scholars serving the Deen." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {["Founder", "Head Teacher", "Tajweed Instructor", "Programme Coordinator"].map((r) => (<article key={r} className="rounded-2xl border-t-4 border-gold bg-card p-7 shadow-elegant text-center"><div className="mx-auto h-24 w-24 rounded-full bg-primary islamic-pattern ring-4 ring-gold/40" /><h2 className="mt-4 font-display text-lg font-bold text-primary">[Name to be confirmed]</h2><p className="mt-1 text-sm text-gold">{r}</p></article>))}
      </section>
    </>
  );
}
