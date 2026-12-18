import { Sparkles } from 'lucide-react';

// Shared branded layout for the 404, 403 and 500 pages: deep teal with a
// soft gold glow, a large gold Playfair code and an ornamental divider.
// It uses no router hooks and no JS-driven entrance animations, so it can
// render inside the ErrorBoundary and in the pre-rendered dist/404.html.

const ErrorPage = ({ code, title, description, actions, children }) => (
    <section className="relative min-h-screen overflow-hidden bg-deep-teal font-sans text-white flex items-center justify-center px-6 pt-32 pb-24">
        {/* Soft gold glow and fine grid texture */}
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
                background:
                    'radial-gradient(ellipse 60% 45% at 50% 40%, rgba(238,192,89,0.16), transparent 70%), radial-gradient(ellipse 80% 60% at 50% 110%, rgba(0,193,193,0.08), transparent 70%)',
            }}
        />
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
                backgroundImage:
                    'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
                backgroundSize: '64px 64px',
            }}
        />

        <div className="relative z-10 mx-auto max-w-2xl text-center">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-mustard-gold/30 bg-mustard-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-mustard-gold">
                <Sparkles size={14} aria-hidden="true" />
                Error {code}
            </p>

            <div
                aria-hidden="true"
                className="font-serif font-black leading-none tracking-tight text-[7rem] sm:text-[10rem] md:text-[12rem] bg-gradient-to-b from-[#F8E0A0] via-mustard-gold to-[#9C7A2E] bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(238,192,89,0.25)] select-none"
            >
                {code}
            </div>

            {/* Ornamental divider */}
            <div aria-hidden="true" className="my-8 flex items-center justify-center gap-4">
                <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-mustard-gold/70" />
                <span className="h-2.5 w-2.5 rotate-45 border border-mustard-gold" />
                <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-mustard-gold/70" />
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-5">
                {title}
            </h1>

            <p className="mx-auto max-w-lg text-base md:text-lg font-light leading-relaxed text-white/70 mb-10">
                {description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                {actions}
            </div>

            {children}
        </div>
    </section>
);

export default ErrorPage;
