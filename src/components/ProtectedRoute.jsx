import { Link } from 'react-router'
import { useAuth } from '../context/authContext'

function ProtectedRoute({ children }) {
    const { isAuthenticated } = useAuth()

    if (!isAuthenticated) {
        return (
            <section className="protected-notice-wrapper">
                <div className="protected-notice-card">
                    <span className="section-pill">Protected Area</span>
                    <h1>Sign in to view our community</h1>
                    <p>
                        The Users directory is protected with JWT authentication.
                        Please log in with your account or register a new one to continue.
                    </p>
                    <div className="protected-notice-actions">
                        <Link to="/login" className="btn btn-primary">
                            Go to Login
                        </Link>
                        <Link to="/register" className="btn btn-secondary">
                            Create Account
                        </Link>
                    </div>
                </div>
            </section>
        )
    }

    return children
}

export default ProtectedRoute
