import { Section, PageTitle, EssayPreview } from '@/components/UIComponents';

export default function MyThoughts() {
  return (
    <Section>
      <PageTitle intro="Short essays, written between nights of insomnia and mornings of clarity.">
        My Thoughts
      </PageTitle>

      <div className="max-w-3xl">
        <EssayPreview
          title="On Digital Tenderness"
          excerpt="We connect faster than ever but rarely look each other in the eye. Tenderness has moved online — but it still survives between the lines."
        />

        <EssayPreview
          title="The Ethics of Silence"
          excerpt="Maybe silence isn't emptiness but a form of respect. A way of leaving space for others to breathe."
        />

        <EssayPreview
          title="The Body Knows First"
          excerpt="The body always sends the first signal — fatigue, tightness, tears. Our mistake is calling it weakness instead of wisdom."
        />

        <EssayPreview
          title="Relearning to Rest"
          excerpt="We schedule rest like meetings. But true rest happens only when we forget the clock."
        />
      </div>
    </Section>
  );
}
