import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import About from './About'
import './App.css'
import ProtectedRoute from './components/ProtectedRoute'
import Contact from './Contact'
import Header from './Header'
import Hero from './Hero'
import Login from './Login'
import Projects from './Projects'
import Register from './Register'
import Users from './Users'

function App() {
    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            const target = document.querySelector(location.hash)
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' })
                return
            }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [location.pathname, location.hash])

    return (
        <div className="app-shell">
            <Header />

            <main className="main-content">
                <Routes>
                    <Route
                        path="/"
                        element={
                            <>
                                <Hero />
                                <About />
                                <Projects />
                                <Contact />
                            </>
                        }
                    />

                    <Route
                        path="/users"
                        element={
                            <ProtectedRoute>
                                <Users />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Routes>
            </main>
        </div>
    )
}

export default App
