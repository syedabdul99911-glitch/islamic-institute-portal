import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programmes — Lover of Deen Institution Online" },
      { name: "description", content: "Tajweed, Qur’an with translation, Namaz training, Nikah course, workshops and more." },
      { property: "og:title", content: "Programmes — Lover of Deen Institution Online" },
      { property: "og:description", content: "Tajweed, Qur’an with translation, Namaz training, Nikah course, workshops and more." },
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
      <PageHero eyebrow="OUR PROGRAMMES" title="Courses & Activities" text="Structured Islamic learning for every stage — schedules and fees available on enquiry." />
      <div className="mx-auto max-w-7xl space-y-20 px-6 py-20">
        {programmeGroups.map((g) => (
          <section key={g.name}>
            <SectionTitle eyebrow="PROGRAMMES" title={g.name} />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {g.items.map((p) => (
                <article key={p.title} className="flex flex-col rounded-t-[3rem] rounded-b-xl border border-border bg-card p-6 pt-10 shadow-elegant">
                  <h3 className="font-display text-lg font-bold text-primary">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.summary}</p>
                  <dl className="mt-4 space-y-1 text-xs"><div><dt className="inline font-semibold text-gold">For: </dt><dd className="inline text-foreground/80">{p.audience}</dd></div><div><dt className="inline font-semibold text-gold">Format: </dt><dd className="inline text-foreground/80">{p.format}</dd></div></dl>
                  <Link to="/contact" className="mt-5 rounded-full bg-primary py-2 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/90">Enquire</Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
