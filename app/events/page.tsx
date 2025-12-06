import { Section, PageTitle, EventCard, CardGrid } from '@/components/UIComponents';

export default function Events() {
  return (
    <Section>
      <PageTitle intro="Talks, readings, and performances where fiction meets conversation.">
        Events
      </PageTitle>

      {/* Upcoming Events */}
      <div className="mb-16">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-8">Upcoming Events</h2>
        <CardGrid columns={2}>
          <EventCard
            title="Dreaming the Future"
            date="March 12, 2026"
            location="Neimënster, Luxembourg"
            description="AI, art, and the imagination of tomorrow."
          />
          <EventCard
            title="The Night Reader"
            date="May 25, 2026"
            location="Paris, Librairie du Canal"
            description="Reading excerpts from Sang Sommeil with ambient electronic music."
          />
        </CardGrid>
      </div>

      {/* Past Events */}
      <div>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-8">Past Events</h2>
        <ul className="space-y-4 text-lg max-w-2xl">
          <li className="border-l-4 border-av-accent pl-6 py-2">
            <strong>"Authors of Tomorrow"</strong> — Cité Bibliothèque Luxembourg, Oct 2025
          </li>
          <li className="border-l-4 border-av-accent pl-6 py-2">
            <strong>"Fiction in Transition"</strong> — Brussels Book Fair, Feb 2025
          </li>
        </ul>
      </div>
    </Section>
  );
}
