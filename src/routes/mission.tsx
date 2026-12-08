import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/mission")({
  head: () => ({
    meta: [
      { title: "Mission & Values — Lover of Deen Institution Online" },
      { name: "description", content: "Our mission, vision and the values that guide Lover of Deen Institution Online." },
      { property: "og:title", content: "Mission & Values — Lover of Deen Institution Online" },
      { property: "og:description", content: "Our mission, vision and the values that guide Lover of Deen Institution Online." },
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
      <PageHero eyebrow="MISSION & VALUES" title="Our Purpose" text="Making Islamic learning accessible through programmes, resources and community service." />
      <section className="mx-auto grid max-w-5xl gap-8 px-6 py-20 md:grid-cols-2">
        <div className="rounded-2xl border-t-4 border-gold bg-card p-8 shadow-elegant"><h2 className="font-display text-2xl font-bold text-primary">Our Mission</h2><p className="mt-4 text-muted-foreground">To make Islamic learning more accessible through educational programmes, practical guidance and useful learning resources.</p></div>
        <div className="rounded-2xl border-t-4 border-gold bg-card p-8 shadow-elegant"><h2 className="font-display text-2xl font-bold text-primary">Our Vision</h2><p className="mt-4 text-muted-foreground">A community grounded in knowledge and character, building a brighter tomorrow upon the Deen.</p></div>
      </section>
      <section className="bg-secondary islamic-pattern py-20"><div className="mx-auto max-w-6xl px-6"><SectionTitle eyebrow="WHAT GUIDES US" title="Our Values" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{values.map((v) => (<div key={v.name} className="rounded-t-[3rem] border border-gold/50 bg-card p-6 text-center"><p className="font-display text-lg font-bold text-primary">{v.name}</p><p className="mt-2 text-sm text-muted-foreground">{v.text}</p></div>))}</div></div></section>
    </>
  );
}
