import Link from 'next/link';
import { HeroSection, SectionHeadingHandwritten, CardGrid, Card, Section } from '@/components/UIComponents';

export default function Home() {
  return (
    <>
      {/* Hero / Manifesto */}
      <HeroSection className="gradient-sleep">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up">
            Anna Vassileva — Culture & Words
          </h1>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-8 animate-fade-in-up delay-100">
            Author of <em>Sang Sommeil</em>, exploring where sleep, technology and tenderness collide.
          </h2>
          <div className="prose prose-lg md:prose-xl mx-auto mb-10 animate-fade-in-up delay-200">
            <p className="text-xl md:text-2xl leading-relaxed">
              Between Bulgaria, Belgium, and Luxembourg, I write about the things we trade without noticing — time, silence, dreams.
              My stories explore the quiet revolutions of ordinary lives in an age that measures everything.
            </p>
          </div>
          <Link
            href="/my-books"
            className="inline-block bg-av-accent text-white font-nav text-sm uppercase tracking-wider py-4 px-8 rounded hover:bg-av-accent/90 transition-colors animate-fade-in-up delay-300"
          >
            Discover Sang Sommeil →
          </Link>
        </div>
      </HeroSection>

      {/* Featured Story */}
      <Section className="bg-av-muted-bg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] bg-white rounded-lg flex items-center justify-center">
            <span className="text-av-text/20 font-serif text-2xl">[Featured Image]</span>
          </div>
          <div>
            <p className="font-nav text-xs uppercase tracking-wider text-av-accent mb-3">Essay</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              The Poetry of Sleep Has Forgotten Science
            </h2>
            <p className="text-xl leading-relaxed mb-6 italic">
              We used to dream freely.
              Now we track, optimise, and monetise rest.
              Somewhere between data and dream, poetry is the last place where sleep remains untamed.
            </p>
            <Link
              href="/my-thoughts"
              className="inline-flex items-center gap-2 font-nav text-sm uppercase tracking-wider hover:text-av-accent transition-colors"
            >
              Read full essay →
            </Link>
          </div>
        </div>
      </Section>

      {/* Highlights Section */}
      <Section>
        <SectionHeadingHandwritten>Highlights</SectionHeadingHandwritten>
        <CardGrid>
          <Card
            label="Book"
            title="Sang Sommeil"
            description="Dystopian debut where sleep is a commodity."
            cta={{ text: "Explore the book", href: "/my-books" }}
          />
          <Card
            label="Interview"
            title='"Anticiper le monde et le raconter" (Merkur.lu)'
            description="Anna on dystopia and reconversion."
            cta={{ text: "Read more", href: "/in-the-news" }}
          />
          <Card
            label="Essay"
            title="On Digital Tenderness"
            description="Reflections on connection in an algorithmic world."
            cta={{ text: "Read essay", href: "/my-thoughts" }}
          />
        </CardGrid>
      </Section>

      {/* Book Club Teaser */}
      <Section className="bg-av-muted-bg">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeadingHandwritten className="text-center">
            Readers of the Month
          </SectionHeadingHandwritten>
          <p className="text-xl md:text-2xl leading-relaxed mb-4">
            This month, readers reflect on <em>The Left Hand of Darkness</em>.
          </p>
          <p className="font-serif text-2xl md:text-3xl italic mb-8">
            "Cold. Tender. Infinite." — Sofia, Bulgaria
          </p>
          <Link
            href="/book-club"
            className="inline-block bg-av-accent text-white font-nav text-sm uppercase tracking-wider py-3 px-8 rounded hover:bg-av-accent/90 transition-colors"
          >
            Join the Club →
          </Link>
        </div>
      </Section>

      {/* Newsletter Teaser */}
      <Section>
        <div className="max-w-2xl mx-auto text-center border border-av-border p-12 rounded-lg">
          <p className="text-xl md:text-2xl leading-relaxed mb-6">
            <em>Words & Wonders</em> is a monthly letter about books, dreams, and quiet resistance.
          </p>
          <Link
            href="/newsletter"
            className="inline-block bg-av-text text-white font-nav text-sm uppercase tracking-wider py-3 px-8 rounded hover:bg-av-text/90 transition-colors"
          >
            Subscribe →
          </Link>
        </div>
      </Section>
    </>
  );
}
