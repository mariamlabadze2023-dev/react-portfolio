import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import api from './api/axios'
import { useAuth } from './context/authContext'

const getInitials = (name) => {
    if (!name) return 'U'
    const parts = name.trim().split(/\s+/)
    return parts
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('')
}

function Users() {
    const { user: currentUser } = useAuth()
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true)
                setError('')
                const response = await api.get('/users')
                setUsers(Array.isArray(response.data) ? response.data : [])
            } catch (err) {
                const message =
                    err.response?.data?.message ||
                    'Failed to load users. Please make sure you are logged in and the backend server is running.'
                setError(message)
            } finally {
                setLoading(false)
            }
        }

        fetchUsers()
    }, [])

    const filteredUsers = users.filter((user) =>
        (user.name || '').toLowerCase().includes(search.toLowerCase())
    )

    return (
        <section className="users-page">
            <div className="users-header">
                <div>
                    <span className="section-pill">Protected Directory</span>
                    <h1>Community Users</h1>
                    <p className="users-description">
                        Loaded securely from MongoDB through your JWT-protected Express API.
                    </p>
                </div>

                <div className="users-meta">
                    {currentUser?.name && (
                        <span className="users-welcome-chip">
                            Signed in as <strong>{currentUser.name}</strong>
                        </span>
                    )}
                    {!loading && !error && (
                        <span className="users-count-chip">
                            {users.length} {users.length === 1 ? 'Member' : 'Members'}
                        </span>
                    )}
                </div>
            </div>

            <div className="users-toolbar">
                <input
                    className="users-search"
                    type="text"
                    placeholder="Search users by name..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            {loading && (
                <div className="users-status-card">
                    <div className="spinner" aria-hidden="true" />
                    <p>Loading community users...</p>
                </div>
            )}

            {!loading && error && (
                <div className="users-error-box" role="alert">
                    <p>{error}</p>
                    <Link to="/login" className="btn btn-primary btn-sm">
                        Sign In Again
                    </Link>
                </div>
            )}

            {!loading && !error && users.length === 0 && (
                <div className="users-status-card">
                    <p>No users found in the database yet.</p>
                </div>
            )}

            {!loading && !error && users.length > 0 && filteredUsers.length === 0 && (
                <div className="users-status-card">
                    <p>No users match &ldquo;{search}&rdquo;.</p>
                </div>
            )}

            {!loading && !error && filteredUsers.length > 0 && (
                <div className="users-grid">
                    {filteredUsers.map((user) => (
                        <article className="user-card" key={user._id}>
                            <div className="user-card-top">
                                <div className="user-avatar" aria-hidden="true">
                                    {getInitials(user.name)}
                                </div>
                                <div>
                                    <h2>{user.name}</h2>
                                    <span className="user-role-tag">
                                        {user.profession || 'Community Member'}
                                    </span>
                                </div>
                            </div>

                            <div className="user-card-details">
                                {user.email && (
                                    <p>
                                        <span>Email</span>
                                        <strong>{user.email}</strong>
                                    </p>
                                )}
                                {user.age !== undefined && user.age !== null && (
                                    <p>
                                        <span>Age</span>
                                        <strong>{user.age}</strong>
                                    </p>
                                )}
                                {!user.email && !user.profession && (
                                    <p>
                                        <span>Status</span>
                                        <strong>Registered Member</strong>
                                    </p>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    )
}

export default Users
