import { useEffect, useState } from 'react'
import { AuthContext } from './authContext'

const readStoredUser = () => {
    try {
        const raw = localStorage.getItem('user')
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}

export function AuthProvider({ children }) {
    const [token, setToken] = useState(() => localStorage.getItem('token') || '')
    const [user, setUser] = useState(() => readStoredUser())

    useEffect(() => {
        const handleExpired = () => {
            setToken('')
            setUser(null)
        }

        window.addEventListener('auth:expired', handleExpired)
        return () => window.removeEventListener('auth:expired', handleExpired)
    }, [])

    const login = (newToken, newUser) => {
        localStorage.setItem('token', newToken)
        localStorage.setItem('user', JSON.stringify(newUser))
        setToken(newToken)
        setUser(newUser)
    }

    const logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setToken('')
        setUser(null)
    }

    const value = {
        token,
        user,
        isAuthenticated: Boolean(token),
        login,
        logout
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
