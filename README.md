# NKS Digital Website

Corporate website for NKS Digital, built with Astro (static output), TypeScript, Tailwind CSS v4 and Lucide icons. Intended for Cloudflare Pages.

## Getting started

```bash
npm install
npm run dev        # local development
npm run build      # type check (astro check) and static build to dist/
npm run preview    # serve dist/ locally
```

## Project structure

```
src/
  components/   Reusable Astro components (header, footer, hero, cards, form)
  config/       Site-wide settings: name, URL, navigation, contact and social links
  data/         Typed content: services, industries, projects, approach steps
  layouts/      BaseLayout with SEO metadata, Open Graph and the page shell
  pages/        Routes: home, services, industries, our-work (+ case study), about, contact, 404
  styles/       Global stylesheet with design tokens (@theme)
  types/        Shared content types and the icon name registry
public/images/  Logo and other static images
```

## Configuration

- `src/config/site.ts`: set the production `url` (currently a placeholder). Contact details and social URLs stay empty until confirmed, and are only rendered when set.
- `.env`: set `PUBLIC_CONTACT_FORM_ENDPOINT` to a form provider or backend endpoint (see `.env.example`). Until it is set, the contact form is shown but its submit button is disabled, so no enquiry is shown as sent.

## Content rules

- Only confirmed work appears on Our Work. Prototypes or internal initiatives must be labelled with their status (`ProjectStatus` in `src/types/content.ts`).
- Do not add client names, testimonials, results or team and history claims without confirmation.

## Open items before launch

- Confirm the licence for the hero image (`public/images/software-hero.jpg`) and consider a Kuala Lumpur skyline photograph in its place.
- Replace the placeholder industry tiles (`src/components/IndustryCard.astro`) and the Pasaraya Desa Segar project image (`image` in `src/data/projects.ts`) with optimised photography or screenshots.
- Confirm the production domain in `src/config/site.ts`, and add a default Open Graph image sized 1200×630.
- Add a favicon.
- Connect the contact form endpoint.
