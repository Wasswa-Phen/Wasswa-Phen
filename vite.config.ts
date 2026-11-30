import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://www.wasswastephen.online'

const ROUTE_SHELLS = [
  {
    fileName: 'about.html',
    url: `${SITE_URL}/about`,
    title: 'About Wasswa Stephen (PHENY) — Creative Technologist & Designer',
    description:
      'Learn about Wasswa Stephen (PHENY) — Software Engineering student at Victoria University Kampala combining graphic design, web design, UI/UX, and purposeful problem-solving.',
  },
  {
    fileName: 'services.html',
    url: `${SITE_URL}/services`,
    title: 'Services — Graphic Design, Web & UI/UX | PHENY',
    description:
      'Explore 9 visual and digital design services by Wasswa Stephen (PHENY) in Kampala, Uganda: graphic design, brand identity, web design, UI/UX, and presentation design.',
  },
  {
    fileName: 'work.html',
    url: `${SITE_URL}/work`,
    title: 'Selected Work & Testimonials | PHENY — Wasswa Stephen',
    description:
      'Explore selected digital work by Wasswa Stephen (PHENY), featuring the client-hosted website for T&T Junior School and client feedback space.',
  },
  {
    fileName: 'contact.html',
    url: `${SITE_URL}/contact`,
    title: "Contact PHENY — Wasswa Stephen | Let's Create Together",
    description:
      'Get in touch with Wasswa Stephen (PHENY) via WhatsApp, MTN phone, email, or the direct inquiry form for design and technology collaborations.',
  },
  {
    fileName: 'start-project.html',
    url: `${SITE_URL}/start-project`,
    title: 'Start a Project — Project Brief & Inquiries | PHENY',
    description:
      'Submit a structured project brief to Wasswa Stephen (PHENY) with your service requirements, timeline, and estimated budget in UGX.',
  },
  {
    fileName: '404.html',
    url: `${SITE_URL}/`,
    title: 'Page Not Found | PHENY — Wasswa Stephen',
    description:
      'Portfolio of Wasswa Stephen (PHENY) — Creative Technologist working across Graphic Design, Web Design, UI/UX, and Software Engineering in Kampala, Uganda.',
  },
]

function escapeHtmlAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/**
 * Generates per-route static HTML entry shells in `dist/` so Vercel `cleanUrls: true`
 * serves route-specific <title> and Open Graph metadata on direct URL requests.
 */
function multiPageHtmlShells(): Plugin {
  return {
    name: 'pheny-multipage-html-shells',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(import.meta.dirname, 'dist')
      const indexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      const baseHtml = fs.readFileSync(indexPath, 'utf8')
      for (const route of ROUTE_SHELLS) {
        const safeTitle = escapeHtmlText(route.title)
        const safeTitleAttr = escapeHtmlAttr(route.title)
        const safeDescAttr = escapeHtmlAttr(route.description)
        const safeUrlAttr = escapeHtmlAttr(route.url)

        const routeHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /(<meta\s+name="description"\s+content=")[^"]*(")/,
            `$1${safeDescAttr}$2`,
          )
          .replace(
            /(<meta\s+property="og:url"\s+content=")[^"]*(")/,
            `$1${safeUrlAttr}$2`,
          )
          .replace(
            /(<meta\s+property="og:title"\s+content=")[^"]*(")/,
            `$1${safeTitleAttr}$2`,
          )
          .replace(
            /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
            `$1${safeDescAttr}$2`,
          )
          .replace(
            /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/,
            `$1${safeTitleAttr}$2`,
          )
          .replace(
            /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
            `$1${safeDescAttr}$2`,
          )

        fs.writeFileSync(path.join(distDir, route.fileName), routeHtml, 'utf8')
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), multiPageHtmlShells()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
