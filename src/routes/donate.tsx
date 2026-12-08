import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate — Lover of Deen Institution Online" },
      { name: "description", content: "Support Lover of Deen Institution Online and help keep Islamic learning accessible." },
      { property: "og:title", content: "Donate — Lover of Deen Institution Online" },
      { property: "og:description", content: "Support Lover of Deen Institution Online and help keep Islamic learning accessible." },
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
      <PageHero eyebrow="SUPPORT US" title="Support Our Work" text="Your support helps the institution continue its educational work." />
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">{["Running courses and workshops", "Preparing learning materials", "Reaching more students online"].map((t) => (<div key={t} className="rounded-2xl border-t-4 border-gold bg-card p-6 text-center shadow-elegant"><p className="font-display font-bold text-primary">{t}</p></div>))}</div>
        <div className="mt-12 rounded-3xl bg-emerald-deep islamic-pattern p-10 text-center"><p className="font-display text-2xl font-bold text-gold">Secure online giving coming soon</p><p className="mt-3 text-primary-foreground/80">Until then, please contact us to learn how you can contribute.</p><Link to="/contact" className="mt-6 inline-block rounded-full bg-gold-gradient px-8 py-3 font-display text-sm font-bold text-accent-foreground">Contact Us</Link></div>
      </section>
    </>
  );
}
