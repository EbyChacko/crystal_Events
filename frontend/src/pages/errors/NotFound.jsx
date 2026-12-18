import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ErrorPage from './ErrorPage';
import { primaryButtonClass, secondaryButtonClass } from './errorStyles';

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

        <ErrorPage
            code="404"
            title={<>This page has left{' '}<span className="italic text-mustard-gold">the celebration</span></>}
            description="The page you're looking for doesn't exist or may have been moved. Let's get you back to where the magic happens."
            actions={
                <>
                    <Link to="/" className={primaryButtonClass}>
                        <ArrowLeft size={18} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
                        Back to Home
                    </Link>
                    <Link to="/contact" className={secondaryButtonClass}>
                        Contact Us
                    </Link>
                </>
            }
        >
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
        </ErrorPage>
    </>
);

export default NotFound;
