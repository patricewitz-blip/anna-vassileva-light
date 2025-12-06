import { Section, PageTitle } from '@/components/UIComponents';
import { ContactForm } from '@/components/Forms';

export default function Contact() {
  return (
    <Section>
      <PageTitle intro="For press enquiries, reader messages or collaboration ideas, feel free to reach out.">
        Contact
      </PageTitle>

      {/* Contact Form */}
      <div className="mb-16">
        <ContactForm />
      </div>

      {/* Direct Contacts */}
      <div className="max-w-2xl">
        <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-6">Direct Contact</h2>
        <div className="space-y-4 text-lg">
          <p>
            <span className="font-nav text-xs uppercase tracking-wider text-av-accent block mb-1">General</span>
            <a 
              href="mailto:hello@annavassileva.com"
              className="hover:text-av-accent transition-colors"
            >
              hello@annavassileva.com
            </a>
          </p>
          <p>
            <span className="font-nav text-xs uppercase tracking-wider text-av-accent block mb-1">Press</span>
            <a 
              href="mailto:press@annavassileva.com"
              className="hover:text-av-accent transition-colors"
            >
              press@annavassileva.com
            </a>
          </p>
          <p>
            <span className="font-nav text-xs uppercase tracking-wider text-av-accent block mb-1">Instagram</span>
            <a 
              href="#"
              className="hover:text-av-accent transition-colors"
            >
              @sangsommeil
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}
