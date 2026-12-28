# AlphaSeal Operations

Marketing website for **AlphaSeal Operations**, a fractional COO practice helping founder-led businesses in Lagos build the operations, automation, and sales systems needed to grow without relying on the founder for every decision.

The site is a single-page Next.js application with a responsive navigation menu, service overview, client results, testimonials carousel, WhatsApp contact actions, and a custom 404 page.

## Tech stack

- [Next.js 16](https://nextjs.org/) with the App Router
- React 19 and TypeScript
- CSS Modules and global design tokens
- `next/font` with Fraunces and Public Sans
- [Lucide](https://lucide.dev/) icons
- ESLint 10 with the Next.js core web vitals and TypeScript configurations

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer (the repository includes `package-lock.json`)

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser. The page updates automatically as files are edited.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

To run a standalone TypeScript check:

```bash
npx tsc --noEmit
```

## Project structure

```text
app/
  _sections/            Homepage sections and their CSS Modules
  globals.css           Global reset, color palette, spacing, and typography tokens
  layout.tsx            Root layout, metadata, fonts, navigation, and footer
  not-found.tsx         Custom 404 page
  page.tsx              Homepage composition
ui/
  components/           Navbar, Footer, Reveal, CountUp, and WhatsApp button
  contact.ts            WhatsApp and Instagram links
  fonts.ts              Fraunces and Public Sans configuration
public/
  gold-monogram-logo.svg
```

### Homepage sections

The homepage is composed in `app/page.tsx` in this order:

1. `Hero` — positioning statement and primary calls to action
2. `Feature` — launch planning, operations, automation, and sales services
3. `WhyUs` — engagement principles and animated result counters
4. `Testimonials` — accessible, auto-rotating client testimonial carousel
5. `Cta` — rotating Ideation / Clarity / Execution message and booking link

## Customization

### Contact details

Update the WhatsApp number and Instagram URL in `ui/contact.ts`. The current WhatsApp number is a placeholder (`2348000000000`) and must be replaced with the real AlphaSeal line before launch.

The same file controls the call links used by the hero, navigation, CTA, footer, and floating WhatsApp button.

### Colors and spacing

Global design tokens are defined in `app/globals.css`. Reusable tokens include:

- Semantic colors such as `--color-bg`, `--color-surface`, `--color-accent`, and `--color-cta`
- A fixed spacing scale from `--space-1` through `--space-40`
- Fluid section spacing and gutter tokens for responsive layouts
- Fraunces and Public Sans font variables

### Content requiring client approval

Before publishing production content, verify the placeholder business metrics in `app/_sections/WhyUs.tsx` and confirm that the testimonials in `app/_sections/Testimonials.tsx` are approved for publication.

## Implementation notes

- `next.config.ts` enables React Compiler, Cache Components, partial prefetching, and Next.js agent feedback.
- Components respect `prefers-reduced-motion` for reveal animations, counters, the testimonial carousel, and the rotating CTA text.
- The navigation menu supports keyboard dismissal, outside-click dismissal, scroll locking, and animated panel sizing.
- No environment variables are required by the current application.
- The favicon and brand mark are served from `public/gold-monogram-logo.svg`; `app/favicon.ico` remains as the fallback favicon.

## Production build

Validate the project locally before deploying:

```bash
npm run lint
npm run build
npm run start
```

The site can be deployed to Vercel or any Node.js host that supports Next.js. For Vercel, import the repository and use the default Next.js build settings; no additional environment configuration is currently needed.

## Deployment checklist

- Replace the placeholder WhatsApp number in `ui/contact.ts`.
- Replace or approve the placeholder metrics in `app/_sections/WhyUs.tsx`.
- Confirm all testimonials and business names are approved for publication.
- Verify navigation links, WhatsApp deep links, and the Instagram profile URL.
- Run linting, type checking, and a production build.
