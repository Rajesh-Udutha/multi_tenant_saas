const protocol = import.meta.env.VITE_API_PROTOCOL || 'http';
const port = import.meta.env.VITE_API_PORT || '8000';
const path = import.meta.env.VITE_API_PATH || '/api';

const hostname = window.location.hostname;

export const API_BASE_URL = `${protocol}://${hostname}:${port}${path}`;