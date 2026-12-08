import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Lover of Deen Institution Online" },
      { name: "description", content: "Get in touch with Lover of Deen Institution Online about courses, support or questions." },
      { property: "og:title", content: "Contact — Lover of Deen Institution Online" },
      { property: "og:description", content: "Get in touch with Lover of Deen Institution Online about courses, support or questions." },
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
      <PageHero eyebrow="CONTACT" title="Get in Touch" text="Enquire about upcoming courses, volunteering or anything else." />
      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-20 md:grid-cols-3">
        {[["Email", "[to be confirmed]"], ["Phone / WhatsApp", "[to be confirmed]"], ["Social", "Instagram · Facebook · YouTube"]].map(([k, v]) => (<div key={k} className="rounded-2xl border-t-4 border-gold bg-card p-8 text-center shadow-elegant"><p className="font-display text-lg font-bold text-primary">{k}</p><p className="mt-3 text-muted-foreground">{v}</p></div>))}
      </section>
    </>
  );
}
