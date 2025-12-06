import Link from 'next/link';
import { ReactNode } from 'react';

interface HeroSectionProps {
  children: ReactNode;
  className?: string;
}

export function HeroSection({ children, className = '' }: HeroSectionProps) {
  return (
    <section className={`py-20 md:py-32 ${className}`}>
      <div className="max-w-content mx-auto px-4 md:px-6 lg:px-12 xl:px-16">
        {children}
      </div>
    </section>
  );
}

interface SectionHeadingHandwrittenProps {
  children: ReactNode;
  className?: string;
}

export function SectionHeadingHandwritten({ children, className = '' }: SectionHeadingHandwrittenProps) {
  return (
    <h2 className={`font-handwritten text-5xl md:text-6xl lg:text-7xl mb-8 md:mb-12 ${className}`}>
      {children}
    </h2>
  );
}

interface CardGridProps {
  children: ReactNode;
  columns?: 2 | 3;
}

export function CardGrid({ children, columns = 3 }: CardGridProps) {
  const gridClass = columns === 3 
    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
    : 'grid-cols-1 md:grid-cols-2';
  
  return (
    <div className={`grid ${gridClass} gap-8 md:gap-10`}>
      {children}
    </div>
  );
}

interface CardProps {
  label?: string;
  title: string;
  description?: string;
  cta?: {
    text: string;
    href: string;
  };
  image?: string;
  className?: string;
}

export function Card({ label, title, description, cta, image, className = '' }: CardProps) {
  return (
    <div className={`group ${className}`}>
      {image && (
        <div className="mb-4 aspect-[4/3] bg-av-muted-bg rounded overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-av-text/20">
            [Image]
          </div>
        </div>
      )}
      {label && (
        <p className="font-nav text-xs uppercase tracking-wider text-av-accent mb-2">
          {label}
        </p>
      )}
      <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-3 group-hover:text-av-accent transition-colors">
        {title}
      </h3>
      {description && (
        <p className="text-lg leading-relaxed mb-4 text-av-text/80">
          {description}
        </p>
      )}
      {cta && (
        <Link 
          href={cta.href}
          className="inline-flex items-center gap-2 font-nav text-sm uppercase tracking-wider hover:text-av-accent transition-colors"
        >
          {cta.text} →
        </Link>
      )}
    </div>
  );
}

interface BookCardProps {
  label: string;
  title: string;
  meta?: string[];
  synopsis: string;
  excerpt?: string;
  themes?: string;
  availability?: string[];
  status?: string;
  tagline?: string;
}

export function BookCard({ 
  label, 
  title, 
  meta, 
  synopsis, 
  excerpt, 
  themes, 
  availability,
  status,
  tagline
}: BookCardProps) {
  return (
    <div className="mb-16 md:mb-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Image placeholder */}
        <div className="aspect-[3/4] bg-av-muted-bg rounded-lg flex items-center justify-center">
          <span className="text-av-text/20 font-serif text-2xl">[Book Cover]</span>
        </div>

        {/* Content */}
        <div>
          <p className="font-nav text-xs uppercase tracking-wider text-av-accent mb-3">
            {label}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            {title}
          </h2>
          
          {status && (
            <p className="text-lg text-av-accent mb-4">{status}</p>
          )}
          
          {tagline && (
            <p className="font-handwritten text-3xl md:text-4xl mb-6">{tagline}</p>
          )}
          
          {meta && (
            <div className="space-y-1 mb-6 text-sm">
              {meta.map((item, i) => (
                <p key={i} className="text-av-text/70">{item}</p>
              ))}
            </div>
          )}
          
          <div className="prose prose-lg max-w-none mb-6">
            <p className="text-lg leading-relaxed">{synopsis}</p>
          </div>

          {excerpt && (
            <blockquote className="border-l-4 border-av-accent pl-6 py-2 mb-6 italic text-lg">
              {excerpt}
            </blockquote>
          )}

          {themes && (
            <p className="text-sm text-av-text/60 mb-6">
              <strong>Themes:</strong> {themes}
            </p>
          )}

          {availability && (
            <div>
              <p className="font-nav text-xs uppercase tracking-wider mb-3">Available at:</p>
              <ul className="space-y-2">
                {availability.map((store, i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-av-accent transition-colors">
                      {store}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface PressItemProps {
  label: string;
  title: string;
  date: string;
  summary: string;
  ctaText: string;
  ctaHref: string;
}

export function PressItem({ label, title, date, summary, ctaText, ctaHref }: PressItemProps) {
  return (
    <article className="border-b border-av-border pb-8 mb-8 last:border-0">
      <p className="font-nav text-xs uppercase tracking-wider text-av-accent mb-2">
        {label}
      </p>
      <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-2">
        {title}
      </h3>
      <p className="text-sm text-av-text/60 mb-4">{date}</p>
      <p className="text-lg leading-relaxed mb-4">{summary}</p>
      <a 
        href={ctaHref}
        className="inline-flex items-center gap-2 font-nav text-sm uppercase tracking-wider hover:text-av-accent transition-colors"
      >
        {ctaText} →
      </a>
    </article>
  );
}

interface EssayPreviewProps {
  title: string;
  excerpt: string;
}

export function EssayPreview({ title, excerpt }: EssayPreviewProps) {
  return (
    <article className="mb-12">
      <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-4">
        {title}
      </h3>
      <p className="text-lg leading-relaxed italic text-av-text/80">
        {excerpt}
      </p>
    </article>
  );
}

interface EventCardProps {
  title: string;
  date: string;
  location: string;
  description: string;
}

export function EventCard({ title, date, location, description }: EventCardProps) {
  return (
    <article className="border border-av-border p-6 rounded-lg hover:border-av-accent transition-colors">
      <h3 className="font-serif text-2xl font-semibold mb-2">{title}</h3>
      <p className="font-nav text-xs uppercase tracking-wider text-av-accent mb-1">{date}</p>
      <p className="text-sm text-av-text/60 mb-4">{location}</p>
      <p className="text-lg leading-relaxed">{description}</p>
    </article>
  );
}

interface SectionProps {
  children: ReactNode;
  className?: string;
}

export function Section({ children, className = '' }: SectionProps) {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <div className="max-w-content mx-auto px-4 md:px-6 lg:px-12 xl:px-16">
        {children}
      </div>
    </section>
  );
}

interface PageTitleProps {
  children: ReactNode;
  intro?: string;
}

export function PageTitle({ children, intro }: PageTitleProps) {
  return (
    <div className="mb-12 md:mb-16">
      <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
        {children}
      </h1>
      {intro && (
        <p className="text-xl md:text-2xl leading-relaxed max-w-3xl">
          {intro}
        </p>
      )}
    </div>
  );
}
