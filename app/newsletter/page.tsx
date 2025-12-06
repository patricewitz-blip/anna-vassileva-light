import { Section, PageTitle } from '@/components/UIComponents';
import { NewsletterForm } from '@/components/Forms';

export default function Newsletter() {
  return (
    <Section>
      <PageTitle intro="A monthly letter written at dawn: reading notes, fragments of work-in-progress, and thoughts on the art of slowing down.">
        Words & Wonders
      </PageTitle>

      {/* Sample Letters */}
      <div className="max-w-3xl mb-16">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-8">Sample Letters</h2>
        
        <article className="mb-10 pb-10 border-b border-av-border">
          <h3 className="font-serif text-2xl font-semibold mb-3">
            Letter #01 — "Fatigue as a Form of Love"
          </h3>
          <p className="text-lg italic leading-relaxed">
            Sometimes exhaustion is not a failure but a sign that we cared too much.
          </p>
        </article>

        <article className="mb-10 pb-10 border-b border-av-border">
          <h3 className="font-serif text-2xl font-semibold mb-3">
            Letter #02 — "Cities That Sleep Differently"
          </h3>
          <p className="text-lg italic leading-relaxed">
            Luxembourg falls asleep politely, Sofia violently, Paris reluctantly.
          </p>
        </article>

        <article className="mb-10 pb-10 border-b border-av-border">
          <h3 className="font-serif text-2xl font-semibold mb-3">
            Letter #03 — "The Shape of Silence"
          </h3>
          <p className="text-lg italic leading-relaxed">
            Silence has a geography. Mine begins in the morning coffee.
          </p>
        </article>
      </div>

      {/* Subscription Form */}
      <div className="max-w-3xl">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-8">Subscribe</h2>
        <NewsletterForm />
      </div>
    </Section>
  );
}
