// Genera dist/index.html (es) y dist/en/index.html (en) a partir de la plantilla compilada.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const server = pathToFileURL('dist-ssr/entry-server.js').href
const { render, content, localePath, SITE_URL, GITHUB_URL, LINKEDIN_URL, WEB3FORMS_KEY } = await import(server)

if (!WEB3FORMS_KEY) {
  const aviso = 'Falta WEB3FORMS_KEY en src/config.ts: el formulario de contacto no funcionará.'
  if (process.env.CI) throw new Error(aviso)
  console.warn(`\n⚠ ${aviso}\n`)
}

const HCAPTCHA = 'https://hcaptcha.com https://*.hcaptcha.com'
const csp = [
  "default-src 'none'",
  `script-src 'self' ${HCAPTCHA}`,
  `style-src 'self' ${HCAPTCHA}`,
  "font-src 'self'",
  "img-src 'self'",
  `frame-src ${HCAPTCHA}`,
  `connect-src 'self' https://api.web3forms.com ${HCAPTCHA}`,
  'form-action https://api.web3forms.com',
  "base-uri 'none'",
].join('; ')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const url = (locale) => SITE_URL + localePath[locale]
const template = await readFile('dist/index.html', 'utf8')
const locales = Object.keys(content)

for (const locale of locales) {
  const { meta, hero } = content[locale]
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Willmer González',
    jobTitle: hero.role,
    url: url(locale),
    image: `${SITE_URL}/perfil.jpg`,
    sameAs: [GITHUB_URL, LINKEDIN_URL],
  }
  const head = [
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${url(locale)}" />`,
    ...locales.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${url('es')}" />`,
    '<meta property="og:type" content="profile" />',
    `<meta property="og:locale" content="${locale === 'es' ? 'es_CO' : 'en_US'}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url(locale)}" />`,
    `<meta property="og:image" content="${SITE_URL}/perfil.jpg" />`,
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')

  const replacements = [
    ['<html lang="es">', `<html lang="${locale}">`],
    // La CSP va lo antes posible: solo afecta a lo que aparece después.
    ['<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`],
    ['<title>Willmer González</title>', `<title>${esc(meta.title)}</title>`],
    ['<!--head-->', head],
    ['<!--app-->', render(locale)],
  ]
  let html = template
  for (const [from, to] of replacements) {
    if (!html.includes(from)) throw new Error(`No se encontró en la plantilla: ${from}`)
    html = html.replace(from, () => to)
  }

  const dir = `dist${localePath[locale]}`
  await mkdir(dir, { recursive: true })
  await writeFile(`${dir}index.html`, html)
  console.log(`✓ ${dir}index.html`)
}

await rm('dist-ssr', { recursive: true })
