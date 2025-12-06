import { Section, PageTitle, Card, CardGrid } from '@/components/UIComponents';

export default function Projects() {
  return (
    <Section>
      <PageTitle intro="When fiction spills over the page: film, sound, and collaborative art projects expanding the world of Sang Sommeil.">
        Projects & Collaborations
      </PageTitle>

      <CardGrid>
        <Card
          label="Short film"
          title="Somnibulle"
          description="Animated adaptation (15 min). Studio: Zeilt Productions (Luxembourg). Status: Script development. Focus: the first night of sleep without the helmet."
        />

        <Card
          label="Sound installation"
          title="Hypnos"
          description="Partner: composer Nina Kreusch. Experience: an immersive soundscape mixing real sleep data with text fragments. Exhibited (fictional): Mudam 2026."
        />

        <Card
          label="Interactive web project"
          title="Dream Ledger"
          description="Interactive web project collecting anonymous dreams, visualized as constellations. Collaboration: small digital studio in Brussels."
        />
      </CardGrid>
    </Section>
  );
}
