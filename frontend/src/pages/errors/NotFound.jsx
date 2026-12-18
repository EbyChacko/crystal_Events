import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';

// 404 page in the site's deep-teal & gold style. Kept free of JS-driven
// entrance animations so the pre-rendered dist/404.html (served by Vercel
// for unknown URLs) is fully visible before the app script loads.
const QUICK_LINKS = [
    { to: '/services', label: 'Services' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
];

const NotFound = () => (
    <>
        <Helmet>
            <title>Page Not Found | Crystal Events Ireland</title>
            <meta name="robots" content="noindex" />
        </Helmet>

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
                    Error 404
                </p>

                <div
                    aria-hidden="true"
                    className="font-serif font-black leading-none tracking-tight text-[7rem] sm:text-[10rem] md:text-[12rem] bg-gradient-to-b from-[#F8E0A0] via-mustard-gold to-[#9C7A2E] bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(238,192,89,0.25)] select-none"
                >
                    404
                </div>

                {/* Ornamental divider */}
                <div aria-hidden="true" className="my-8 flex items-center justify-center gap-4">
                    <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-mustard-gold/70" />
                    <span className="h-2.5 w-2.5 rotate-45 border border-mustard-gold" />
                    <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-mustard-gold/70" />
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-5">
                    This page has left{' '}
                    <span className="italic text-mustard-gold">the celebration</span>
                </h1>

                <p className="mx-auto max-w-lg text-base md:text-lg font-light leading-relaxed text-white/70 mb-10">
                    The page you're looking for doesn't exist or may have been moved.
                    Let's get you back to where the magic happens.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                    <Link
                        to="/"
                        className="group w-full sm:w-auto min-w-[220px] inline-flex items-center justify-center gap-3 rounded-full bg-mustard-gold px-8 py-4 text-sm font-bold uppercase tracking-widest text-deep-teal shadow-[0_0_24px_rgba(238,192,89,0.4)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_36px_rgba(238,192,89,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-teal"
                    >
                        <ArrowLeft size={18} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
                        Back to Home
                    </Link>
                    <Link
                        to="/contact"
                        className="w-full sm:w-auto min-w-[220px] inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-all duration-300 hover:border-mustard-gold/50 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard-gold"
                    >
                        Contact Us
                    </Link>
                </div>

                <nav aria-label="Popular pages" className="mt-12">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                        Or explore
                    </p>
                    <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                        {QUICK_LINKS.map(({ to, label }) => (
                            <li key={to}>
                                <Link
                                    to={to}
                                    className="text-sm font-medium text-white/70 underline-offset-4 transition-colors duration-300 hover:text-mustard-gold hover:underline"
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </section>
    </>
);

export default NotFound;
