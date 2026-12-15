
import { Link } from 'react-router'

function Header() {
    return (
        <header>
            <h2>
                <Link to="/">MARIAM.</Link>
            </h2>

            <nav>
                <Link to="/">Home</Link>
                <Link to="/#about">About</Link>
                <Link to="/#projects">Projects</Link>
                <Link to="/#contact">Contact</Link>
                <Link to="/users">Users</Link>
            </nav>
        </header>
    )
}

export default Header
