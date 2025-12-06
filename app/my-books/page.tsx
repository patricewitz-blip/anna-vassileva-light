import { Section, PageTitle, BookCard } from '@/components/UIComponents';

export default function MyBooks() {
  return (
    <Section>
      <PageTitle intro="Books are my way of exploring questions that resist data — questions about fatigue, love, and what it means to stay human in a digital world.">
        My Books
      </PageTitle>

      {/* Sang Sommeil */}
      <BookCard
        label="Novel"
        title="Sang Sommeil"
        meta={[
          'Author: Anna Vassileva',
          'Publisher: Librinova',
          'Release: December 16, 2024',
          'ISBN: 9791040568230 (print), 9791040568223 (ebook)',
          'Format: Paperback (484 pages), eBook',
        ]}
        synopsis="In a near future where insomnia has become epidemic, Hypnos — a biotech giant — sells hours of rest through neural helmets called Somnibulles. Those who can pay sleep; others stay awake in permanent fatigue. When Lora, a data analyst, starts to hack her own sleep patterns, she discovers that her dreams are no longer her own. Sang Sommeil questions what happens when even our nights are monetised."
        excerpt="She bought seven hours. Slept six. Dreamt one. And woke up poorer than yesterday."
        themes="Sleep, capitalism, surveillance, inner freedom."
        availability={['Librinova', 'Amazon', 'Fnac', 'Kobo']}
      />

      {/* The Garden of Echoes */}
      <BookCard
        label="Novel — In progress"
        title="The Garden of Echoes"
        status="In writing — planned release: 2026"
        tagline="Every memory leaves a sound."
        synopsis="A speculative novel about a woman who can hear her memories. Each trauma leaves a resonance; each joy, a note. As she learns to control these 'echoes', she discovers that remembering too clearly might erase who she is."
        excerpt="The city hummed with other people's memories — cars whispering regrets, walls echoing lost songs."
      />

      {/* Letters to the Sleepless */}
      <BookCard
        label="Essays"
        title="Letters to the Sleepless"
        synopsis="Letters to modern insomnia: to the mother, the student, the coder, the poet."
        excerpt="Dear Worker, You built a system that never rests. But even machines dream of off-switches."
      />
    </Section>
  );
}
