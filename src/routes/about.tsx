import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/PageHero";
import { programmeGroups, posts, values } from "@/components/site/data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Lover of Deen Institution Online" },
      { name: "description", content: "Who we are, whom we serve and our approach to Islamic learning." },
      { property: "og:title", content: "About Us — Lover of Deen Institution Online" },
      { property: "og:description", content: "Who we are, whom we serve and our approach to Islamic learning." },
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
      <PageHero eyebrow="ABOUT US" title="Who We Are" text="An online Islamic institution devoted to knowledge, character and a brighter tomorrow." />
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-20 font-serif text-xl leading-relaxed text-foreground/85">
        <p>Lover of Deen Institution Online has been serving the community for five years, Alhamdulillah. During this time, the institution has delivered Islamic courses, workshops, educational activities and online awareness programmes, reaching more than 1,000 students.</p>
        <p>We serve learners and prospective students, parents and families, and community members who wish to learn, grow and strengthen their Deen.</p>
        <p>Our approach is clear, structured and welcoming: authentic teaching from the Qur’an and Sunnah, delivered with respect and care, alongside workshops with teachers and Islamic scholars.</p>
        <Link to="/mission" className="inline-block font-display text-sm font-bold tracking-wider text-primary underline decoration-gold decoration-2 underline-offset-8">Our mission & values →</Link>
      </section>
    </>
  );
}
