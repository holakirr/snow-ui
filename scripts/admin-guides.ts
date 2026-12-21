import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Button } from '../packages/ui/src/components/Button'

const site = 'https://snow-ui.holakirr.com'
const output = new URL('../storybook-static/', import.meta.url)
const demo = '/?path=/docs/guides-admin-starter--docs'
const starter = '/react-admin-dashboard/'
const install = '/shadcn-admin-template/'
const image = '/admin-starter.png'
const source =
  'https://github.com/holakirr/snow-ui/blob/main/docs/AdminStarter.tsx'
const pro = 'https://pro.snow-ui.holakirr.com/react'
const action = (label: string, href = demo) =>
  renderToStaticMarkup(
    createElement(
      Button,
      { asChild: true, variant: 'filled', size: 'lg', label },
      createElement('a', { className: 'primary', href }),
    ),
  )
copyFileSync(
  new URL('../packages/ui/dist/index.css', import.meta.url),
  new URL('snow-ui.css', output),
)
const crm = '/react-crm-dashboard/'
const crmDemo = '/?path=/docs/guides-crm-starter--docs'
const sampler = '/react-pro-sampler/'
const samplerRepo = 'https://github.com/holakirr/snow-ui-pro-sampler'
copyFileSync(
  new URL('../docs/pro-sampler.png', import.meta.url),
  new URL('pro-sampler.png', output),
)
const pages = [
  {
    path: sampler,
    title: 'Three free React components for CRM, orders and SaaS',
    description:
      'Run Snow UI Pro Sampler locally with React 19, TypeScript and Tailwind CSS 4. Try a deal pipeline, an order summary and a team usage meter without an API key.',
    content: `
 <div class="actions">${action('Download Sampler ZIP', `${samplerRepo}/archive/refs/heads/main.zip`)}<a href="${samplerRepo}">Read the setup guide ↗</a></div>
 <img src="/pro-sampler.png" alt="Studio West deal worth $1,800, a $54 order and a team using eight of ten seats">
 <h2>Try three edge cases</h2>
 <p><strong>StagePath.</strong> Move the $1,800 deal to Won, then return it to Proposal. The parent component controls the current stage.</p>
 <p><strong>OrderSummary.</strong> The $56 subtotal drops to $50 after a discount. Shipping brings it to $54. Pass amounts in cents and supply the final total yourself.</p>
 <p><strong>UsageMeters.</strong> Click Add seat three times. The bar stops at 100% while the label shows 11 of 10 and a warning appears.</p>
 <h2>Run the demo</h2>
 <p>Unzip the project, open its directory with Node.js 24 installed and run:</p>
 <pre><code>npm ci
npm run dev</code></pre>
 <p>Open the local address printed by Vite. Reload to reset the demo.</p>
 <p>You can use the blocks in commercial end products, including client work. Keep the <a href="${samplerRepo}/blob/main/LICENSE">licence notice</a> with the source. Standalone redistribution is prohibited.</p>
 <h2>Build the rest of the screen</h2>
 <p>Try the free <a href="${crm}">CRM board</a> or <a href="${starter}">orders dashboard</a>. For full paid templates, <a href="https://pro.snow-ui.holakirr.com/#via-sampler">explore Snow UI Pro →</a></p>`,
  },
  {
    path: crm,
    title: 'Free React CRM dashboard with a Kanban board',
    description:
      'Move six sample deals through three sales stages, search by company or contact and see how the totals change. Install the editable React 19 and TypeScript board under MIT.',
    content: `
 <div class="actions">${action('Try the CRM board', crmDemo)}<a href="${pro}/crm">Explore Pro CRM →</a></div>
 <a href="${crmDemo}"><img src="/crm-starter.png" alt="Six deals grouped by New, Proposal and Won, with totals by stage"></a>
 <h2>Which deals are still open?</h2>
 <p>Move Forma from New to Won. The open pipeline drops from $12,000 to $8,800. Search for Nina and the board shows just her $3,200 deal. Clear the search to see the rest of the team’s deals.</p>
 <h2>Install with shadcn</h2>
 <p>In a React 19 TypeScript project with shadcn initialized, run:</p>
 <pre><code>npx shadcn@latest add ${site}/crm-starter.json</code></pre>
 <p>Import @holakirr/snow-ui/index.css once and render CrmStarter from your snow-crm component directory. The board keeps changes in memory. Connect your API to save edits across visits.</p>
 <p>Need order management instead? <a href="${starter}">Try the store dashboard</a>.</p>`,
  },

  {
    path: starter,
    title: 'Free React admin dashboard template',
    description:
      'Try a store dashboard with weekly revenue, searchable orders and dark mode. Install the editable React 19 component and CSS for free under MIT.',
    content: `
      <div class="actions">${action('Try the dashboard')}<a href="${install}">Install with shadcn →</a><a href="${crm}">CRM Starter</a></div>
      <a href="${demo}"><img width="1000" height="932" src="${image}" alt="Open the interactive demo of the Atelier dashboard with a weekly chart and seven orders"></a>
      <h2>Find the order for a canvas tote</h2>
      <p>In the <a href="${demo}">live demo</a>, select <strong>Packing</strong> and search for <strong>1084</strong>. The table shows one order and a $56 subtotal. Revenue stays at $765 because the chart covers the whole week. Switch to Orders to focus on the packing queue.</p>
      <h2>What you can change</h2>
      <p>The dashboard uses Snow UI’s Button for navigation, Input for search, Tag for order status, Card for totals and Table for orders. Switch on dark mode in the demo to see how the same components adapt.</p>
      <p>The <a href="${source}">React source</a> keeps the seven sample orders in one array. The subtotal sums the visible rows. The chart uses all seven orders. No account or licence key is required.</p>
      <h2>When you need more screens</h2>
      <p>The free starter covers a single store. Snow UI Pro offers separate paid templates for an <a href="${pro}/commerce">ecommerce dashboard with returns</a> and a <a href="${pro}/crm">React CRM dashboard with deals and contacts</a>. Both demos use sample data. You connect your own backend.</p>`,
  },
  {
    path: install,
    title: 'Install a React admin template with shadcn',
    description:
      'Add Snow UI Admin Starter to a React 19 TypeScript project. The shadcn CLI installs the library and copies two files you can edit.',
    content: `
      <div class="actions">${action('Open live example')}<a href="${starter}">Dashboard overview →</a></div>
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
copyFileSync(
  new URL('../docs/crm-starter.png', import.meta.url),
  new URL('crm-starter.png', output),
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
<meta property="og:image" content="${site}${path === sampler ? '/pro-sampler.png' : path === crm ? '/crm-starter.png' : image}">
<link rel="stylesheet" href="/snow-ui.css">
<style>
body{margin:auto;max-width:980px;padding:24px clamp(16px,5vw,64px) 72px;font:18px/1.6 var(--font-sans);color:var(--color-black);background:var(--color-background-1);overflow-wrap:anywhere}
nav,.actions{display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center}
nav{justify-content:space-between;border-bottom:1px solid var(--color-black-10);padding-bottom:20px;font-size:16px}
a:not(.primary){color:inherit;text-decoration:underline;text-underline-offset:4px}nav a:first-child{font-weight:750;text-decoration:none}
h1,h2{font-weight:600;line-height:1.08;letter-spacing:-.04em;text-wrap:balance}
h1{font-size:clamp(36px,6vw,68px);margin:56px 0 20px}
h2{font-size:clamp(26px,4vw,36px);margin:44px 0 12px}
p{max-width:68ch;margin:12px 0}main>p:first-of-type{font-size:1.12em;color:var(--color-black-80)}
.actions{margin:28px 0 36px;font-size:16px;font-weight:600}
.primary{text-decoration:none}
img{box-sizing:border-box;width:100%;height:auto;border-radius:18px;border:1px solid var(--color-black-10)}
pre{background:var(--color-background-2);color:var(--color-black);border-radius:14px;padding:20px;white-space:pre-wrap;overflow-wrap:anywhere}
strong{font-weight:600}code{font-size:.88em}
</style></head>
<body><nav><a href="/">✳ Snow UI</a><a href="${path === sampler ? samplerRepo : path === crm ? source.replace('AdminStarter', 'CrmStarter') : source}">Source on GitHub ↗</a></nav>
<main><h1>${title}</h1><p>${description}</p>${content}${path === sampler ? '' : `<p><a href="${sampler}">Try three free React blocks from Snow UI Pro Sampler →</a></p>`}</main></body></html>`,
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
