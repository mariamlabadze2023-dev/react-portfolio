import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import api from './api/axios'
import { useAuth } from './context/authContext'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Login() {
    const navigate = useNavigate()
    const { login } = useAuth()

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (error) setError('')
    }

    const validateForm = () => {
        if (!formData.email.trim() || !formData.password) {
            return 'Please enter both email and password.'
        }

        if (!EMAIL_REGEX.test(formData.email.trim())) {
            return 'Please enter a valid email address.'
        }

        return ''
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')

        const validationError = validateForm()
        if (validationError) {
            setError(validationError)
            return
        }

        try {
            setLoading(true)
            const response = await api.post('/auth/login', {
                email: formData.email.trim(),
                password: formData.password
            })

            const { token, user } = response.data
            if (!token) {
                setError('Authentication token was not returned by the server.')
                return
            }

            login(token, user)
            navigate('/users')
        } catch (err) {
            const message =
                err.response?.data?.message ||
                'Login failed. Please verify your email and password.'
            setError(message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="auth-page">
            <div className="auth-shell">
                <div className="auth-visual">
                    <div className="auth-orb auth-orb-one" aria-hidden="true" />
                    <div className="auth-orb auth-orb-two" aria-hidden="true" />

                    <div className="auth-visual-content">
                        <span className="auth-badge">Welcome Back</span>
                        <h2>Sign in to unlock protected features.</h2>
                        <p>
                            Access the community Users directory and interact with
                            authenticated Express API endpoints seamlessly.
                        </p>

                        <div className="auth-glass-card">
                            <div className="auth-glass-item">
                                <span className="auth-dot" />
                                <div>
                                    <strong>Authenticated Directory</strong>
                                    <span>View community members via Bearer JWT</span>
                                </div>
                            </div>
                            <div className="auth-glass-item">
                                <span className="auth-dot auth-dot-pink" />
                                <div>
                                    <strong>Modern Portfolio Experience</strong>
                                    <span>Fast, responsive React + Express integration</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="auth-form-panel">
                    <div className="auth-form-header">
                        <span className="section-pill">Login</span>
                        <h1>Welcome Back</h1>
                        <p>Enter your credentials to access your account.</p>
                    </div>

                    {error && (
                        <div className="form-alert form-alert-error" role="alert">
                            {error}
                        </div>
                    )}

                    <form className="auth-form" onSubmit={handleSubmit} noValidate>
                        <div className="form-group">
                            <label htmlFor="login-email">Email Address</label>
                            <input
                                id="login-email"
                                name="email"
                                type="email"
                                placeholder="mariam@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="email"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="login-password">Password</label>
                            <input
                                id="login-password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={loading}
                        >
                            {loading ? 'Signing In...' : 'Login'}
                        </button>
                    </form>

                    <p className="auth-switch">
                        Don&apos;t have an account?{' '}
                        <Link to="/register">Create one now</Link>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Login
