import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Media Gallery — Lover of Deen Institution Online" },
      { name: "description", content: "Photos and posters from our programmes, workshops and events." },
      { property: "og:title", content: "Media Gallery — Lover of Deen Institution Online" },
      { property: "og:description", content: "Photos and posters from our programmes, workshops and events." },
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
      <PageHero eyebrow="MEDIA GALLERY" title="Moments from Our Programmes" text="Approved photos and event posters will be shared here." />
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 py-20 md:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (<div key={i} className="flex aspect-square items-center justify-center rounded-2xl border border-gold/40 bg-emerald-deep islamic-pattern"><span className="font-display text-sm text-gold">Photo coming soon</span></div>))}
      </section>
    </>
  );
}
