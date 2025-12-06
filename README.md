# Anna Vassileva — Culture & Words

A sophisticated editorial website for author Anna Vassileva, built with Next.js, TypeScript, and TailwindCSS.

## Features

- **10 Complete Pages**: Home, My Books, In the News, Projects, My Thoughts, Book Club, Events, Newsletter, About, Contact
- **Responsive Design**: Mobile-first approach with elegant breakpoints
- **Editorial Typography**: Three distinct font families creating a refined, literary aesthetic
  - Questrial for navigation (geometric sans-serif)
  - Reenie Beanie for handwritten headings
  - Cormorant Garamond for body and titles (elegant serif)
- **Smooth Animations**: Fade-in effects, animated underlines, and micro-interactions
- **Working Forms**: Newsletter subscription and contact forms with client-side validation
- **Service95-Inspired Design**: Clean, minimal aesthetic with sophisticated use of whitespace

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS with custom configuration
- **Fonts**: Google Fonts (Questrial, Reenie Beanie, Cormorant Garamond)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd anna-vassileva
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
anna-vassileva/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── book-club/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── events/
│   │   └── page.tsx
│   ├── in-the-news/
│   │   └── page.tsx
│   ├── my-books/
│   │   └── page.tsx
│   ├── my-thoughts/
│   │   └── page.tsx
│   ├── newsletter/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Footer.tsx
│   ├── Forms.tsx
│   ├── Header.tsx
│   └── UIComponents.tsx
├── public/
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Deployment to Vercel

### Quick Deploy

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure build settings
6. Click "Deploy"

### Manual Configuration (if needed)

- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### Environment Variables

This project doesn't require any environment variables for the static mockup.

## Customization

### Colors

Edit `tailwind.config.ts` to modify the color palette:

```typescript
colors: {
  'av-bg': '#FFFFFF',
  'av-text': '#020202',
  'av-muted-bg': '#F5F5F5',
  'av-border': '#EAEAEA',
  'av-accent': '#D35027',
  'av-footer-bg': '#0D0D0D',
  'av-footer-text': '#FFFFFF',
}
```

### Typography

Fonts are configured in `app/layout.tsx`. To change fonts:

1. Import new Google Fonts
2. Update the font variables
3. Apply to Tailwind classes

### Content

All content is hardcoded in the page components for this mockup. To make it dynamic:

1. Create a `/data` folder with JSON files
2. Import and map data in components
3. Or integrate a CMS like Sanity or Contentful

## Design Philosophy

This website follows editorial design principles inspired by Service95:

- **Generous whitespace** creates breathing room
- **Typography hierarchy** guides the reader's eye
- **Minimal color palette** with strategic accent use
- **Refined animations** that enhance rather than distract
- **Content-first approach** where design serves the narrative

## Performance

- Uses Next.js App Router for optimal performance
- Fonts are preloaded and optimized
- CSS is purged in production via TailwindCSS
- Static generation for all pages (can be deployed as static site)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Private project for Anna Vassileva.

## Contact

For questions about this website, please contact hello@annavassileva.com
