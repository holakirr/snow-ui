import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const site = 'https://snow-ui.holakirr.com'
const output = new URL('../storybook-static/', import.meta.url)
const demo = '/?path=/docs/guides-admin-starter--docs'
const starter = '/react-admin-dashboard/'
const install = '/shadcn-admin-template/'
const image = '/admin-starter.png'
const source =
  'https://github.com/holakirr/snow-ui/blob/main/docs/AdminStarter.tsx'
const pro = 'https://pro.snow-ui.holakirr.com/react'
const pages = [
  {
    path: starter,
    title: 'Free React admin dashboard template',
    description:
      'Try a store dashboard with weekly revenue, searchable orders and dark mode. Install the editable React 19 component and CSS for free under MIT.',
    content: `
      <div class="actions"><a class="primary" href="${demo}">Try the dashboard</a><a href="${install}">Install with shadcn →</a></div>
      <a href="${demo}"><img width="1220" height="944" src="${image}" alt="Open the interactive demo of the Atelier dashboard with a weekly chart and seven orders"></a>
      <h2>Find the order for a canvas tote</h2>
      <p>In the <a href="${demo}">live demo</a>, select <strong>Packing</strong> and search for <strong>1084</strong>. The table narrows to a $56 order. Revenue stays at $765 because the chart covers the whole week. Switch to Orders to focus on the packing queue.</p>
      <h2>What you can change</h2>
      <p>The <a href="${source}">React source</a> keeps the seven sample orders in one array. Replace it with a week of your own data or use the filtered rows to calculate a separate subtotal. No account or licence key is required.</p>
      <h2>When you need more screens</h2>
      <p>The free starter covers a single store. Snow UI Pro offers separate paid templates for an <a href="${pro}/commerce">ecommerce dashboard with returns</a> and a <a href="${pro}/crm">React CRM dashboard with deals and contacts</a>. Both demos use sample data. You connect your own backend.</p>`,
  },
  {
    path: install,
    title: 'Install a React admin template with shadcn',
    description:
      'Add Snow UI Admin Starter to a React 19 TypeScript project. The shadcn CLI installs the library and copies two files you can edit.',
    content: `
      <div class="actions"><a class="primary" href="${demo}">Open live example</a><a href="${starter}">Dashboard overview →</a></div>
      <h2>1. Add the dashboard</h2>
      <p>Start in a project with <a href="https://ui.shadcn.com/docs/installation">shadcn configured</a>. Run this from the directory containing <code>components.json</code>.</p>
      <pre><code>npx shadcn@latest add ${site}/admin-starter.json</code></pre>
      <p>Check your components directory for <code>snow-admin/AdminStarter.tsx</code> and <code>snow-admin/AdminStarter.css</code>. The <a href="/admin-starter.json">registry item</a> includes the MIT licence.</p>
      <h2>2. Render it in your app</h2>
      <p>Adjust the component import to match your alias. Load the library stylesheet once. Skip the first line if you already use the Snow UI <a href="/?path=/docs/guides-getting-started--docs">Tailwind theme setup</a>.</p>
      <pre><code>import '@holakirr/snow-ui/index.css'
import { AdminStarter } from '@/components/snow-admin/AdminStarter'

export default function App() {
  return &lt;AdminStarter /&gt;
}</code></pre>
      <h2>3. Check the filters</h2>
      <p>Search for <strong>1084</strong>. Packing shows one row and Shipped shows none. Clear the search and choose All to bring back all seven orders.</p>
      <p>If the component import fails, check the components alias in <code>components.json</code>. If the table looks unstyled, check the library stylesheet and the local CSS import in <a href="${source}">AdminStarter.tsx</a>.</p>`,
  },
]

copyFileSync(
  new URL('../docs/admin-starter.png', import.meta.url),
  new URL(image.slice(1), output),
)
for (const { path, title, description, content } of pages) {
  const folder = new URL(path.slice(1), output)
  mkdirSync(folder, { recursive: true })
  writeFileSync(
    new URL('index.html', folder),
    `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Snow UI</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${site}${path}">
<meta property="og:title" content="${title} | Snow UI">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${site}${path}">
<meta property="og:image" content="${site}${image}">
<style>
body{margin:auto;max-width:980px;padding:24px clamp(16px,5vw,64px) 72px;font:18px/1.6 system-ui;color:#162e2c;background:#fafcfb;overflow-wrap:anywhere}
nav,.actions{display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center}
nav{justify-content:space-between;border-bottom:1px solid #d5e4de;padding-bottom:20px;font-size:16px}
a{color:#006452;text-underline-offset:4px}nav a:first-child{font-weight:750;text-decoration:none}
h1,h2{line-height:1.08;letter-spacing:-.04em;text-wrap:balance}
h1{font-size:clamp(36px,6vw,68px);margin:56px 0 20px}
h2{font-size:clamp(26px,4vw,36px);margin:44px 0 12px}
p{max-width:68ch;margin:12px 0}main>p:first-of-type{font-size:1.12em;color:#405854}
.actions{margin:28px 0 36px;font-size:16px;font-weight:600}
.primary{padding:12px 20px;border-radius:12px;color:white;background:#066454;text-decoration:none}
img{box-sizing:border-box;width:100%;height:auto;border-radius:18px;border:1px solid #d5e4de}
pre{background:#102e2a;color:#def6eb;border-radius:14px;padding:20px;white-space:pre-wrap;overflow-wrap:anywhere}
code{font-size:.88em}
</style></head>
<body><nav><a href="/">✳ Snow UI</a><a href="${source}">Source on GitHub ↗</a></nav>
<main><h1>${title}</h1><p>${description}</p>${content}</main></body></html>`,
  )
}

const home = new URL('index.html', output)
const html = readFileSync(home, 'utf8')
writeFileSync(
  home,
  html.replace(
    '<title>storybook - Storybook</title>',
    '<title>Snow UI · React components and admin dashboard templates</title><meta name="description" content="Browse Snow UI components, charts and icons. Try the free React admin dashboard and install editable examples with shadcn.">',
  ),
)
writeFileSync(
  new URL('robots.txt', output),
  `User-agent: *
Allow: /
Sitemap: ${site}/sitemap.xml
`,
)
writeFileSync(
  new URL('sitemap.xml', output),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...pages.map((p) => p.path)].map((path) => `<url><loc>${site}${path}</loc></url>`).join('\n')}
</urlset>
`,
)
writeFileSync(
  new URL('googlee6926c6eeba32fcd.html', output),
  'google-site-verification: googlee6926c6eeba32fcd.html\n',
)
writeFileSync(
  new URL('yandex_dde5698f35cd3232.html', output),
  `<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    </head>
    <body>Verification: dde5698f35cd3232</body>
</html>
`,
)
