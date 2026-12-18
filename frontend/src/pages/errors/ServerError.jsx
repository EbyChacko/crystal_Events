import { Helmet } from 'react-helmet-async';
import { Home, Mail, RotateCcw } from 'lucide-react';
import ErrorPage from './ErrorPage';
import { primaryButtonClass, secondaryButtonClass } from './errorStyles';

// Rendered by ErrorBoundary when the app crashes. It deliberately uses no
// router components and full page loads for its buttons, so it still works
// when the crash came from routing or app state, and the reload starts clean.
const ServerError = () => (
    <>
        <Helmet>
            <title>Something Went Wrong | Crystal Events Ireland</title>
            <meta name="robots" content="noindex" />
        </Helmet>

        <ErrorPage
            code="500"
            title={<>Something went wrong{' '}<span className="italic text-mustard-gold">behind the scenes</span></>}
            description="We hit an unexpected error on our end. Please try again, or head back home while we get things in order."
            actions={
                <>
                    <button type="button" onClick={() => window.location.reload()} className={primaryButtonClass}>
                        <RotateCcw size={18} className="transition-transform duration-500 group-hover:-rotate-180" aria-hidden="true" />
                        Try Again
                    </button>
                    <a href="/" className={secondaryButtonClass}>
                        <Home size={18} aria-hidden="true" />
                        Back to Home
                    </a>
                </>
            }
        >
            <p className="mt-10 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-white/40">
                <Mail size={16} aria-hidden="true" />
                Still having trouble? Email{' '}
                <a href="mailto:info@crystaleventsie.com" className="text-white/70 underline-offset-4 hover:text-mustard-gold hover:underline">
                    info@crystaleventsie.com
                </a>
            </p>
        </ErrorPage>
    </>
);

export default ServerError;
