// Build-time only: renders a public route to HTML so search engines and
// AI crawlers that don't run JavaScript still see each page's content and
// its own <title>, description and canonical. Used by scripts/prerender.mjs.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppContent } from './App.jsx';

export function render(url) {
    // With React 19, react-helmet-async renders real <title>/<meta>/<link>
    // elements, which appear at the start of this HTML (see prerender.mjs).
    const html = renderToString(
        <HelmetProvider>
            <StaticRouter location={url}>
                <AppContent />
            </StaticRouter>
        </HelmetProvider>
    );
    return { html };
}
