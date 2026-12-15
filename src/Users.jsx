import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:3000/api/users'

function Users() {
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true)
                setError('')
                const response = await axios.get(API_URL)
                setUsers(Array.isArray(response.data) ? response.data : [])
            } catch (err) {
                const message =
                    err.response?.data?.message ||
                    'Failed to load users. Please make sure the backend server is running.'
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
        <div className="users-page">
            <h1>Our Users</h1>

            <p className="users-description">
                Meet the people from our community.
            </p>

            <input
                className="users-search"
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            {loading && <p className="users-status">Loading users...</p>}

            {!loading && error && <p className="users-error">{error}</p>}

            {!loading && !error && users.length === 0 && (
                <p className="users-status">No users found in the database.</p>
            )}

            {!loading && !error && users.length > 0 && filteredUsers.length === 0 && (
                <p className="users-status">No users match your search.</p>
            )}

            {!loading && !error && filteredUsers.length > 0 && (
                <div className="users-grid">
                    {filteredUsers.map((user) => (
                        <div className="user-card" key={user._id}>
                            <h2>{user.name}</h2>
                            <p>Age: {user.age}</p>
                            <p>Profession: {user.profession}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Users
