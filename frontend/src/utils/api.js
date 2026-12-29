import axios from 'axios';

// Guarded so this module can also be imported during build-time pre-rendering (no window in Node).
const isProd = typeof window === 'undefined' || (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1');
export const API_BASE_URL = isProd ? 'https://crystal-events-backend.onrender.com/api' : 'http://127.0.0.1:8000/api';
export const AUTH_BASE_URL = isProd ? 'https://crystal-events-backend.onrender.com/api/auth' : 'http://127.0.0.1:8000/api/auth';


const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 60000, // 60s — covers Render free tier cold-start time
});

// Attach JWT access token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Auto-refresh expired access tokens using the refresh token
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            const refreshToken = localStorage.getItem('refresh_token');

            // Only attempt refresh/redirect if user was previously logged in
            if (refreshToken) {
                try {
                    const res = await axios.post(`${AUTH_BASE_URL}/refresh/`, {
                        refresh: refreshToken,
                    });
                    const { access, refresh } = res.data;
                    localStorage.setItem('access_token', access);
                    if (refresh) localStorage.setItem('refresh_token', refresh);
                    originalRequest.headers.Authorization = `Bearer ${access}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    localStorage.removeItem('access_token');
                    localStorage.removeItem('refresh_token');
                    // Only redirect if on an admin page
                    if (window.location.pathname.startsWith('/admin')) {
                        window.location.href = '/admin/login';
                    }
                    return Promise.reject(refreshError);
                }
            } else if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
                // Only redirect to login from admin pages, not the login page itself
                window.location.href = '/admin/login';
            }
        }

        return Promise.reject(error);
    }
);

/**
 * Download a PDF from an authenticated endpoint without leaking the JWT in the URL.
 * Saves the file through a temporary link: window.open() after an await is
 * blocked as a pop-up by mobile browsers.
 */
export async function downloadPdf(path, filename) {
    try {
        const res = await api.get(path, { responseType: 'blob' });
        const serverName = /filename="([^"]+)"/.exec(res.headers['content-disposition'] || '')?.[1];
        const fallbackName = `${path.split('?')[0].split('/').filter(Boolean).join('_')}.pdf`;
        const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = filename || serverName || fallbackName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        // Clean up after a delay so the browser can finish saving
        setTimeout(() => window.URL.revokeObjectURL(url), 60000);
    } catch (err) {
        console.error('PDF download failed:', err);
        throw err;
    }
}

export default api;
