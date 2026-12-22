import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { useAuth } from './context/authContext'

function Header() {
    const { isAuthenticated, user, logout } = useAuth()
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    const handleLogout = () => {
        logout()
        closeMenu()
        navigate('/login')
    }

    return (
        <header className="site-header">
            <div className="header-inner">
                <Link to="/" className="brand-logo" onClick={closeMenu}>
                    <span className="brand-dot" aria-hidden="true" />
                    <span>MARIAM.</span>
                </Link>

                <button
                    type="button"
                    className="menu-toggle"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((prev) => !prev)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
                    <div className="nav-links">
                        <NavLink to="/" end onClick={closeMenu}>
                            Home
                        </NavLink>
                        <Link to="/#about" onClick={closeMenu}>
                            About
                        </Link>
                        <Link to="/#projects" onClick={closeMenu}>
                            Projects
                        </Link>
                        <NavLink to="/todos" onClick={closeMenu}>
                            To-Do
                        </NavLink>
                        <Link to="/#assistant" onClick={closeMenu}>
                            AI Assistant
                        </Link>
                        <Link to="/#contact" onClick={closeMenu}>
                            Contact
                        </Link>
                        <NavLink to="/users" onClick={closeMenu}>
                            Users
                        </NavLink>
                    </div>

                    <div className="nav-auth">
                        {isAuthenticated ? (
                            <>
                                <span className="nav-user-pill">
                                    {user?.name || 'Member'}
                                </span>
                                <button
                                    type="button"
                                    className="btn btn-secondary btn-sm"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="btn btn-ghost btn-sm"
                                    onClick={closeMenu}
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn btn-primary btn-sm"
                                    onClick={closeMenu}
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Header
