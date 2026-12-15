import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import api from './api/axios'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Register() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (error) setError('')
    }

    const validateForm = () => {
        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            return 'Please fill in all required fields.'
        }

        if (!EMAIL_REGEX.test(formData.email.trim())) {
            return 'Please enter a valid email address.'
        }

        if (formData.password.length < 6) {
            return 'Password must be at least 6 characters long.'
        }

        if (formData.password !== formData.confirmPassword) {
            return 'Passwords do not match.'
        }

        return ''
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        setSuccess('')

        const validationError = validateForm()
        if (validationError) {
            setError(validationError)
            return
        }

        try {
            setLoading(true)
            await api.post('/auth/register', {
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password
            })

            setSuccess('Account created successfully! You can now log in.')
            setFormData({
                name: '',
                email: '',
                password: '',
                confirmPassword: ''
            })
        } catch (err) {
            const message =
                err.response?.data?.message ||
                'Registration failed. Please check your details and try again.'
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
                        <span className="auth-badge">Join the Portfolio Community</span>
                        <h2>Create your account in seconds.</h2>
                        <p>
                            Get secure access to the community directory and explore
                            projects built with Express, MongoDB, and React.
                        </p>

                        <div className="auth-glass-card">
                            <div className="auth-glass-item">
                                <span className="auth-dot" />
                                <div>
                                    <strong>Bcrypt Password Security</strong>
                                    <span>Passwords are hashed before saving to MongoDB</span>
                                </div>
                            </div>
                            <div className="auth-glass-item">
                                <span className="auth-dot auth-dot-pink" />
                                <div>
                                    <strong>JWT Session Access</strong>
                                    <span>Protected API routes with Bearer authentication</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="auth-form-panel">
                    <div className="auth-form-header">
                        <span className="section-pill">Register</span>
                        <h1>Create Account</h1>
                        <p>Fill in your details below to get started.</p>
                    </div>

                    {error && (
                        <div className="form-alert form-alert-error" role="alert">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="form-alert form-alert-success" role="status">
                            <p>{success}</p>
                            <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => navigate('/login')}
                            >
                                Go to Login
                            </button>
                        </div>
                    )}

                    <form className="auth-form" onSubmit={handleSubmit} noValidate>
                        <div className="form-group">
                            <label htmlFor="register-name">Full Name</label>
                            <input
                                id="register-name"
                                name="name"
                                type="text"
                                placeholder="Mariam Labadze"
                                value={formData.name}
                                onChange={handleChange}
                                autoComplete="name"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="register-email">Email Address</label>
                            <input
                                id="register-email"
                                name="email"
                                type="email"
                                placeholder="mariam@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="email"
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="register-password">Password</label>
                                <input
                                    id="register-password"
                                    name="password"
                                    type="password"
                                    placeholder="Min. 6 characters"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="register-confirm">Confirm Password</label>
                                <input
                                    id="register-confirm"
                                    name="confirmPassword"
                                    type="password"
                                    placeholder="Repeat password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : 'Register'}
                        </button>
                    </form>

                    <p className="auth-switch">
                        Already have an account?{' '}
                        <Link to="/login">Sign in here</Link>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Register
