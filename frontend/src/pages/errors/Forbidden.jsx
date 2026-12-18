import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, ShieldX } from 'lucide-react';
import ErrorPage from './ErrorPage';
import { primaryButtonClass, secondaryButtonClass } from './errorStyles';

// Shown by ProtectedRoute when a signed-in user opens a page their role can't access.
const Forbidden = () => {
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>Access Denied | Crystal Events Ireland</title>
                <meta name="robots" content="noindex" />
            </Helmet>

            <ErrorPage
                code="403"
                title={<>This area is{' '}<span className="italic text-mustard-gold">by invitation only</span></>}
                description="You don't have permission to view this page. If you believe this is a mistake, please contact an administrator."
                actions={
                    <>
                        <button type="button" onClick={() => navigate(-1)} className={primaryButtonClass}>
                            <ArrowLeft size={18} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
                            Go Back
                        </button>
                        <Link to="/" className={secondaryButtonClass}>
                            <Home size={18} aria-hidden="true" />
                            Back to Home
                        </Link>
                    </>
                }
            >
                <p className="mt-10 inline-flex items-center gap-2 text-sm text-white/40">
                    <ShieldX size={16} aria-hidden="true" />
                    Signed in with the wrong account? Sign out and log in with one that has access.
                </p>
            </ErrorPage>
        </>
    );
};

export default Forbidden;
