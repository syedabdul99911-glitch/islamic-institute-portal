import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/activities")({
  head: () => ({
    meta: [
      { title: "Activities and Achievements — Lover of Deen Institution Online" },
      { name: "description", content: "Five years of Islamic courses, workshops and community programmes." },
      { property: "og:title", content: "Activities and Achievements — Lover of Deen Institution Online" },
      { property: "og:description", content: "Five years of Islamic courses, workshops and community programmes." },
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
      <PageHero eyebrow="ACTIVITIES & ACHIEVEMENTS" title="Five Years of Service" text="Alhamdulillah, more than 1,000 students reached through courses, workshops and online programmes." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {[["Tajweed & Nazirah batches", "30-day online batches, 30+ students"], ["Qur’an with Translation", "Two-month programme, 15+ students"], ["Juz 30 Memorisation", "Six-month programme, 20+ students"], ["Namaz Training", "One-year programme and two years of school-based training"], ["Seerat-un-Nabi ﷺ Workshop", "Three-day programme"], ["Ramadan Programmes", "Conducted with respected Ulama"], ["Dars on Instagram", "Islamic lessons shared online"], ["Daily Awareness Posts", "Two years of daily Islamic content"], ["Islamic Q&A Groups", "100+ participants over 1–1.5 years"]].map(([t, d]) => (<article key={t} className="rounded-2xl border-t-4 border-gold bg-card p-7 shadow-elegant"><h2 className="font-display text-lg font-bold text-primary">{t}</h2><p className="mt-2 text-sm text-muted-foreground">{d}</p></article>))}
      </section>
    </>
  );
}
