import axios from 'axios'

const rawEnvUrl = (import.meta.env.VITE_API_URL || '').trim()
const devFallback = import.meta.env.DEV ? 'http://localhost:3000/api' : ''

const normalizeApiUrl = (url) => {
    if (!url) return ''
    const clean = url.replace(/\/+$/, '')
    return clean.endsWith('/api') ? clean : `${clean}/api`
}

const API_BASE_URL = normalizeApiUrl(rawEnvUrl || devFallback)

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

// Automatically attach JWT Bearer token and verify API baseURL is configured
api.interceptors.request.use(
    (config) => {
        if (!API_BASE_URL) {
            return Promise.reject(
                new Error('VITE_API_URL is not configured for production.')
            )
        }

        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

// Notify auth state when a protected request returns 401 (expired or invalid token)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && localStorage.getItem('token')) {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            window.dispatchEvent(new Event('auth:expired'))
        }
        return Promise.reject(error)
    }
)

export default api
