import { Section, PageTitle, PressItem } from '@/components/UIComponents';

export default function InTheNews() {
  return (
    <Section>
      <PageTitle intro="Articles, interviews, and reviews featuring Sang Sommeil and its author.">
        In the News
      </PageTitle>

      <div className="max-w-3xl">
        <PressItem
          label="Interview"
          title="Anna Vassileva: anticiper le monde et le raconter"
          date="November 12, 2025"
          summary="An in-depth interview about her transition from consulting to writing, dystopian realism, and why Sang Sommeil is ultimately a story of hope."
          ctaText="Read on Merkur.lu"
          ctaHref="#"
        />

        <PressItem
          label="Portrait"
          title="De la Bulgarie au Luxembourg, l'autrice Anna Vassileva trace sa route vers la fiction"
          date="April 20, 2025"
          summary="Portrait of an author navigating languages and cultures, from Sofia to Brussels to Luxembourg, exploring identity through fiction."
          ctaText="Read on Virgule.lu"
          ctaHref="#"
        />

        {/* Future placeholders */}
        <article className="border-b border-av-border pb-8 mb-8 opacity-50">
          <p className="font-nav text-xs uppercase tracking-wider text-av-accent mb-2">
            Coming soon
          </p>
          <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-2">
            The Dream Economy in Fiction
          </h3>
          <p className="text-sm text-av-text/60 mb-4">2026 — La Revue Littéraire Européenne</p>
        </article>

        <article className="pb-8 opacity-50">
          <p className="font-nav text-xs uppercase tracking-wider text-av-accent mb-2">
            Coming soon
          </p>
          <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-2">
            Luxembourg's Rising Literary Voices
          </h3>
          <p className="text-sm text-av-text/60 mb-4">2026 — Delano Magazine</p>
        </article>
      </div>
    </Section>
  );
}
