# Azmash Health Care

A responsive marketing website for **Azmash Health Care**, based on the Bangalore website brief. Phase 1 routes are built, plus the header pages for blog, testimonials and careers.

## Stack
- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts: Manrope + DM Sans

## Run locally
Serve the folder. Nested routes such as `/about` and `/services/medical-billing` need a static server. Opening `index.html` directly will not load those pages correctly.

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Pages
- Home, About, Vision and mission, Core values, Infrastructure
- Services overview and six service pages
- Specialties, Why outsource, Our commitment
- FAQs, Contact, Free consultation, Thank you, 404
- Privacy policy and Terms (placeholder legal copy)
- Blog with three sample articles, Testimonials, Careers

Header and footer are shared on every page. Forms redirect to `/thank-you`. They do not email or store enquiries until a backend is connected.

## Before launch
Replace sample copy, testimonials, careers, legal text and contact details.

- `tel:+910000000000` and `https://wa.me/910000000000`
- Email, street address and office hours
- `REPLACE-WITH-DOMAIN` in `sitemap.xml` and `robots.txt`
- Form endpoint, validation and spam protection

Phase 2 pages from the brief (free practice review, case studies, team, technology, security and compliance) are not built yet.
