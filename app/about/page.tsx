import { Section, PageTitle } from '@/components/UIComponents';

export default function About() {
  return (
    <Section>
      <PageTitle>About Anna</PageTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Photo placeholder */}
        <div className="aspect-[3/4] bg-av-muted-bg rounded-lg flex items-center justify-center">
          <span className="text-av-text/20 font-serif text-2xl">[Author Photo]</span>
        </div>

        {/* Bio */}
        <div className="prose prose-lg max-w-none">
          <p className="text-xl leading-relaxed mb-6">
            Anna Vassileva was born in Bulgaria and grew up in Belgium before settling in Luxembourg.
          </p>
          <p className="text-xl leading-relaxed mb-6">
            After studying management at Solvay Brussels School, she worked over 15 years in consulting and digital transformation.
          </p>
          <p className="text-xl leading-relaxed mb-6">
            In 2023, she left the corporate world to write.
          </p>
          <p className="text-xl leading-relaxed mb-6">
            Her first novel, <em>Sang Sommeil</em> (Librinova, 2024), is a dystopian exploration of exhaustion, control, and hope.
          </p>
          <p className="text-xl leading-relaxed">
            She now divides her time between Luxembourg and Belgium, writing essays on culture, technology, and human resilience.
            Anna is also the mother of a 12-year-old son, Alexis.
          </p>
        </div>
      </div>

      {/* Influences */}
      <div className="max-w-3xl mb-16">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6">Influences</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
          <li className="border-l-4 border-av-accent pl-4 py-2">Margaret Atwood</li>
          <li className="border-l-4 border-av-accent pl-4 py-2">Ursula K. Le Guin</li>
          <li className="border-l-4 border-av-accent pl-4 py-2">Leïla Slimani</li>
          <li className="border-l-4 border-av-accent pl-4 py-2">George Orwell</li>
          <li className="border-l-4 border-av-accent pl-4 py-2">Virginia Woolf</li>
        </ul>
      </div>

      {/* Quote */}
      <div className="max-w-4xl mx-auto">
        <blockquote className="text-center">
          <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-relaxed italic mb-4">
            "I believe in stories that slow us down — stories that give us back our time and our breath."
          </p>
          <footer className="font-nav text-sm uppercase tracking-wider text-av-accent">
            — Anna Vassileva
          </footer>
        </blockquote>
      </div>
    </Section>
  );
}
