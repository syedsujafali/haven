# Haven Construction, Inc. — Website

Single-page Next.js 15 / React 19 site.

## Run
```bash
npm install
npm run build && npm run start   # production (http://localhost:3000)
npm run dev                      # development
```

## Structure
- `app/` – layout (fonts: Cormorant Garamond + Manrope), page, global styles & breakpoints
- `components/` – Header, Hero, Story, Services, Portfolio (+ lightbox), Testimonials (carousel), Contact, ContactForm, Footer
- `lib/content.ts` – all text, verbatim from havenconstruction.com
- `lib/images.ts` – original photo imports (exterior/interior portfolio, hero, story, owner portrait)
- `public/images/` – original photographs downloaded from the Haven Construction site

## Notes
- Sections: `#home`, `#our-story`, `#services`, `#portfolio`, `#testimonials`, `#contact`
- Images are served through `next/image` (responsive WebP sizes, blur placeholders, lazy loading).
- The contact form has no backend; it validates and opens a pre-filled email to chris@havenconstruction.com.
  Replace `handleSubmit` in `components/ContactForm.tsx` with an API call/form service when available.
- Breakpoints: ≤1024px tablet, ≤900px hamburger nav + stacked layouts, ≤600px mobile.
