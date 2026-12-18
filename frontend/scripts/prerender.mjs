// Pre-renders the public pages into static HTML after `vite build`.
// Output: dist/<route>/index.html for each route and dist/404.html.
// The browser app still loads and takes over as before; this only adds
// real content and per-page SEO tags to the HTML that crawlers receive.
// Any failure stops the build, so a broken page can never be deployed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

// Keep in sync with the public routes in src/App.jsx, vercel.json and public/sitemap.xml.
const ROUTES = [
    '/',
    '/about',
    '/services',
    '/services/wedding-planning',
    '/services/birthday-events',
    '/services/corporate-events',
    '/services/stage-decoration',
    '/services/live-music-dj',
    '/services/catering',
    '/gallery',
    '/contact',
];

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
if (!template.includes('<div id="root"></div>') || !template.includes('<!--app-head-->')) {
    throw new Error('prerender: dist/index.html is missing <div id="root"></div> or <!--app-head-->');
}

const entry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f));
if (!entry) throw new Error('prerender: SSR bundle not found in dist-ssr/');
const { render } = await import(pathToFileURL(path.join(ssrDir, entry)).href);

// React 19 renders each page's <title>/<meta>/<link> (from <Helmet>) as a run of
// tags at the very start of the markup. Move that run into <head>, tagged
// data-prerendered so the browser entry can drop them when React takes over
// (React then hoists its own identical copies, so nothing is duplicated).
const HEAD_RUN = /^(?:<(?:link|meta)\b[^>]*>|<title\b[^>]*>[\s\S]*?<\/title>)+/;

function renderPage(url) {
    const { html } = render(url);
    const match = html.match(HEAD_RUN);
    const headTags = match ? match[0] : '';
    const body = html.slice(headTags.length);
    if (!/<title\b[^>]*>[^<]+<\/title>/.test(headTags)) throw new Error(`prerender: ${url} has no <title>`);
    const head = headTags.replace(/<(title|meta|link)\b/g, '<$1 data-prerendered=""');
    return template
        .replace(/<title>[\s\S]*?<\/title>/, '')
        .replace('<!--app-head-->', head)
        .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

for (const url of ROUTES) {
    const out = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html');
    const page = renderPage(url);
    if ((page.match(/rel="canonical"/g) || []).length !== 1 || (page.match(/<title\b/g) || []).length !== 1) {
        throw new Error(`prerender: ${url} must have exactly one <title> and one canonical link`);
    }
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, page);
    console.log(`prerendered ${url} -> ${path.relative(root, out)}`);
}

// The SPA shell for client-only routes (admin). Written from the original template
// before the home page overwrote index.html, with the placeholder removed.
fs.writeFileSync(path.join(dist, 'app.html'), template.replace('<!--app-head-->', ''));
console.log('wrote dist/app.html (admin shell)');

fs.writeFileSync(path.join(dist, '404.html'), renderPage('/__not-found__'));
console.log('prerendered 404 -> dist/404.html');

fs.rmSync(ssrDir, { recursive: true, force: true });
