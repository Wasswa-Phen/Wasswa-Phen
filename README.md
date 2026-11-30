# PHENY — Wasswa Stephen

> **Creative Technologist · Software Engineering Student · Digital Production**  
> *Where visual thinking meets purposeful technology.*  
> Kampala, Uganda

---

## About the Project

Official personal portfolio website for **Wasswa Stephen** under the brand identity **PHENY**, built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, configured for multi-page clean-URL hosting on **Vercel**.

---

## Architecture & Routes

| Route | Page | Purpose |
| :--- | :--- | :--- |
| `/` | Home | Hero stage with portrait, About preview, featured Services, T&T Junior School highlight, and CTA |
| `/about` | About | Biography, Victoria University Kampala academic background, competencies, and Design Philosophy |
| `/services` | Services | Complete 9-discipline creative and technical services grid with direct brief pre-selection |
| `/work` | Work | Live client showcase (`tandtjuniorschool.com`) and client testimonial section |
| `/contact` | Contact | Direct communication channels (WhatsApp, MTN, Email, Socials) and inquiry form |
| `/start-project` | Start a Project | Scoped project intake brief with service, UGX budget tier, and timeline selection |

At build time, [vite.config.ts](vite.config.ts) generates route-specific HTML shells (`about.html`, `services.html`, `work.html`, `contact.html`, `start-project.html`, `404.html`) paired with `cleanUrls: true` in [vercel.json](vercel.json) so direct links have tailored SEO/Open Graph tags while in-app navigation runs instantaneously via React Router.

---

## Tech Stack

- **UI Framework**: React 19 + TypeScript
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography**: `Manrope` (Display) & `DM Sans` (Body)
- **Build Tooling**: Vite 8
- **Form Ingestion**: Google Apps Script Web App (`wasswastephen24@gmail.com`) with honeypot and 30-second client cooldown
- **Hosting & Security**: Vercel (`cleanUrls: true`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `HSTS`)

---

## Local Development

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

---

## Contact

- **WhatsApp / Airtel**: [+256 701 951404](https://wa.me/256701951404)
- **MTN Phone**: [+256 763 260974](tel:+256763260974)
- **Email**: [wasswastephen24@gmail.com](mailto:wasswastephen24@gmail.com)
- **LinkedIn**: [linkedin.com/in/stephen-wasswa](https://linkedin.com/in/stephen-wasswa)
- **GitHub**: [github.com/Wasswa-Phen](https://github.com/Wasswa-Phen)
- **Instagram**: [@wasswa_phen](https://instagram.com/wasswa_phen)
- **Facebook**: [facebook.com/WasswaPhenDaniel](https://facebook.com/WasswaPhenDaniel)
