# File Structure

```
anna-vassileva/
│
├── app/                          # Next.js App Router pages
│   ├── about/
│   │   └── page.tsx             # About page - bio, influences, quote
│   ├── book-club/
│   │   └── page.tsx             # Book Club - monthly selections, 3-word reviews
│   ├── contact/
│   │   └── page.tsx             # Contact page - form and direct emails
│   ├── events/
│   │   └── page.tsx             # Events - upcoming and past events
│   ├── in-the-news/
│   │   └── page.tsx             # Press coverage and interviews
│   ├── my-books/
│   │   └── page.tsx             # Books - Sang Sommeil + future works
│   ├── my-thoughts/
│   │   └── page.tsx             # Essay previews
│   ├── newsletter/
│   │   └── page.tsx             # Newsletter subscription + sample letters
│   ├── projects/
│   │   └── page.tsx             # Collaborative projects (film, sound, web)
│   ├── globals.css              # Global styles, animations, CSS variables
│   ├── layout.tsx               # Root layout - fonts, header, footer
│   └── page.tsx                 # Home page - hero, highlights, teasers
│
├── components/
│   ├── Footer.tsx               # Footer with links, social, email
│   ├── Forms.tsx                # Newsletter + Contact forms (client components)
│   ├── Header.tsx               # Navigation with mobile menu
│   └── UIComponents.tsx         # Reusable components:
│                                  - HeroSection
│                                  - SectionHeadingHandwritten
│                                  - CardGrid, Card
│                                  - BookCard
│                                  - PressItem
│                                  - EssayPreview
│                                  - EventCard
│                                  - Section
│                                  - PageTitle
│
├── public/                      # Static assets (add images here)
│
├── .gitignore                   # Git ignore file
├── DEPLOYMENT.md                # Deployment guide for GitHub + Vercel
├── README.md                    # Project documentation
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies and scripts
├── postcss.config.js            # PostCSS config for Tailwind
├── tailwind.config.ts           # Tailwind custom colors and fonts
└── tsconfig.json                # TypeScript configuration
```

## Key Files Explained

### Configuration Files

- **package.json**: Lists all dependencies (Next.js, React, TailwindCSS, TypeScript)
- **tsconfig.json**: TypeScript compiler settings
- **tailwind.config.ts**: Custom colors (`av-accent`, `av-border`, etc.) and font families
- **next.config.js**: Next.js configuration (currently minimal)
- **postcss.config.js**: Required for TailwindCSS processing

### Core Application Files

- **app/layout.tsx**: Root layout that wraps all pages
  - Loads Google Fonts (Questrial, Reenie Beanie, Cormorant Garamond)
  - Includes Header and Footer
  - Sets up global metadata

- **app/globals.css**: Global styles including:
  - Tailwind directives
  - CSS custom properties (color variables)
  - Animation keyframes
  - Utility classes (animated-underline, gradient-sleep)

### Page Files

Each page is a server component that imports and uses the reusable UI components:

- **page.tsx** (Home): Hero, featured story, highlights, book club teaser, newsletter teaser
- **my-books/page.tsx**: BookCard components for published and upcoming works
- **in-the-news/page.tsx**: PressItem components for media coverage
- **projects/page.tsx**: Card components for collaborative projects
- **my-thoughts/page.tsx**: EssayPreview components
- **book-club/page.tsx**: Book of the month + previous selections
- **events/page.tsx**: EventCard components
- **newsletter/page.tsx**: Sample letters + NewsletterForm
- **about/page.tsx**: Bio, influences, quote
- **contact/page.tsx**: ContactForm + direct contact info

### Component Files

- **Header.tsx**: 
  - Client component ('use client')
  - Sticky navigation
  - Mobile hamburger menu with full-screen overlay
  - Active page highlighting

- **Footer.tsx**:
  - Three-column layout (social, links, contact)
  - "Back to top" functionality

- **Forms.tsx**:
  - Client components for interactive forms
  - Newsletter subscription form
  - Contact form with subject dropdown
  - Success states and validation

- **UIComponents.tsx**:
  - Collection of reusable server components
  - Consistent styling across pages
  - Responsive grid layouts

## Content Organization

All content is currently hardcoded in the page files for this static mockup. To make it dynamic:

1. Create a `/data` folder
2. Add JSON files for each content type (books, press, events, etc.)
3. Import and map data in components

## Styling Approach

- **Tailwind First**: All styling uses Tailwind utility classes
- **Custom Colors**: Defined in `tailwind.config.ts` as `av-*` classes
- **Font System**: Three distinct font families for different content types
- **Responsive**: Mobile-first with breakpoints at 768px (md) and 1024px (lg)
- **Animations**: Defined in `globals.css` and applied via Tailwind classes

## Adding New Pages

To add a new page:

1. Create folder in `app/` (e.g., `app/new-page/`)
2. Add `page.tsx` file
3. Import and use UI components
4. Add navigation link in `components/Header.tsx`
5. Add footer link in `components/Footer.tsx`
