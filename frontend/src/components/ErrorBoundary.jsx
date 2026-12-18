import { Component } from 'react';
import ServerError from '../pages/errors/ServerError';

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        if (import.meta.env.DEV) {
            console.error('ErrorBoundary caught:', error, info);
        }
    }

    render() {
        if (this.state.hasError) {
            // Branded 500 page; its buttons do full page loads, which also reset this boundary.
            return <ServerError />;
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
