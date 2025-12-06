import { Section, PageTitle, SectionHeadingHandwritten } from '@/components/UIComponents';

export default function BookClub() {
  return (
    <Section>
      <SectionHeadingHandwritten>Book Club</SectionHeadingHandwritten>
      
      <div className="max-w-3xl mb-16">
        <p className="text-xl md:text-2xl leading-relaxed">
          A global, multilingual reading community where one book = three words.
          Every month, readers describe a selected novel in three words — no spoilers, no scores.
        </p>
      </div>

      {/* Book of the Month */}
      <div className="mb-16 p-8 md:p-12 bg-av-muted-bg rounded-lg">
        <p className="font-nav text-xs uppercase tracking-wider text-av-accent mb-4">
          Book of the Month (March 2026)
        </p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
          The Left Hand of Darkness — Ursula K. Le Guin
        </h2>

        <div className="space-y-4 text-xl md:text-2xl">
          <p className="font-serif italic">
            "Cold. Human. Infinite." <span className="text-av-text/60">— Sofia, Bulgaria</span>
          </p>
          <p className="font-serif italic">
            "Icy. Tender. Political." <span className="text-av-text/60">— Marc, Luxembourg</span>
          </p>
          <p className="font-serif italic">
            "Alien. Familiar. True." <span className="text-av-text/60">— Zahra, Brussels</span>
          </p>
        </div>
      </div>

      {/* Previous Selections */}
      <div className="mb-16">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-6">
          Previous Selections
        </h3>
        <ul className="space-y-3 text-lg">
          <li className="border-b border-av-border pb-3">
            <em>Never Let Me Go</em> — Kazuo Ishiguro
          </li>
          <li className="border-b border-av-border pb-3">
            <em>Les Années</em> — Annie Ernaux
          </li>
          <li className="border-b border-av-border pb-3">
            <em>The Sleep Revolution</em> — Arianna Huffington
          </li>
        </ul>
      </div>

      {/* Reflection Block */}
      <div className="max-w-2xl mx-auto text-center p-12 border border-av-border rounded-lg">
        <h3 className="font-handwritten text-4xl md:text-5xl mb-6">
          The Book is in the Book
        </h3>
        <p className="text-xl md:text-2xl leading-relaxed italic">
          "Reading together is a political act — it's how we remind ourselves that imagination is collective."
        </p>
      </div>
    </Section>
  );
}
