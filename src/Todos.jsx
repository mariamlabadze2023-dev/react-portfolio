import { useEffect, useState } from 'react'
import api from './api/axios'

function Todos() {
    const [todos, setTodos] = useState([])
    const [newTitle, setNewTitle] = useState('')
    const [useAI, setUseAI] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [filter, setFilter] = useState('all')
    const [isLoading, setIsLoading] = useState(true)
    const [isAdding, setIsAdding] = useState(false)
    const [busyId, setBusyId] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchTodos = async () => {
            try {
                setIsLoading(true)
                setError('')
                const response = await api.get('/todos')
                setTodos(Array.isArray(response.data) ? response.data : [])
            } catch (err) {
                const message =
                    err.response?.data?.message ||
                    err.message ||
                    'Failed to load tasks. Please make sure the backend server is running.'
                setError(message)
            } finally {
                setIsLoading(false)
            }
        }

        fetchTodos()
    }, [])

    const handleAddTodo = async (event, overrideUseAI = useAI) => {
        if (event) event.preventDefault()

        const cleanTitle = newTitle.trim()
        if (!cleanTitle) {
            setError('Please enter a task title.')
            return
        }

        try {
            setIsAdding(true)
            setError('')
            const response = await api.post('/todos', {
                title: cleanTitle,
                useAI: overrideUseAI
            })
            setTodos((prev) => [response.data, ...prev])
            setNewTitle('')
            setSearchQuery('')
        } catch (err) {
            const message =
                err.response?.data?.message ||
                err.message ||
                'Failed to create task. Please try again.'
            setError(message)
        } finally {
            setIsAdding(false)
        }
    }

    const handleToggleComplete = async (todo) => {
        try {
            setBusyId(todo._id)
            setError('')
            const response = await api.patch(`/todos/${todo._id}`, {
                completed: !todo.completed
            })
            setTodos((prev) =>
                prev.map((item) => (item._id === todo._id ? response.data : item))
            )
        } catch (err) {
            const message =
                err.response?.data?.message || 'Failed to update task status.'
            setError(message)
        } finally {
            setBusyId('')
        }
    }

    const handleGenerateDescription = async (todoId) => {
        try {
            setBusyId(todoId)
            setError('')
            const response = await api.post(`/todos/${todoId}/ai-describe`)
            setTodos((prev) =>
                prev.map((item) => (item._id === todoId ? response.data : item))
            )
        } catch (err) {
            const message =
                err.response?.data?.message ||
                'Failed to generate AI description for this task.'
            setError(message)
        } finally {
            setBusyId('')
        }
    }

    const handleDeleteTodo = async (todoId) => {
        try {
            setBusyId(todoId)
            setError('')
            await api.delete(`/todos/${todoId}`)
            setTodos((prev) => prev.filter((item) => item._id !== todoId))
        } catch (err) {
            const message =
                err.response?.data?.message || 'Failed to delete task.'
            setError(message)
        } finally {
            setBusyId('')
        }
    }

    const completedCount = todos.filter((todo) => todo.completed).length
    const totalCount = todos.length
    const progressPercent =
        totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

    const filteredTodos = todos.filter((todo) => {
        const matchesSearch =
            (todo.title || '').toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
            (todo.description || '')
                .toLowerCase()
                .includes(searchQuery.toLowerCase().trim())

        if (filter === 'active') return matchesSearch && !todo.completed
        if (filter === 'completed') return matchesSearch && todo.completed
        return matchesSearch
    })

    return (
        <section className="todos-page">
            <div className="todos-header">
                <div>
                    <span className="section-pill">MongoDB + Gemini AI</span>
                    <h1>To-Do List</h1>
                    <p className="todos-description">
                        Organize your tasks and let Google Gemini automatically write
                        helpful action descriptions.
                    </p>
                </div>

                <div className="todos-progress-card">
                    <div className="todos-progress-top">
                        <span>Progress</span>
                        <strong>
                            {completedCount} / {totalCount} ({progressPercent}%)
                        </strong>
                    </div>
                    <div className="todos-progress-bar">
                        <div
                            className="todos-progress-fill"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                </div>
            </div>

            <div className="todos-composer-card">
                <form className="todos-add-form" onSubmit={handleAddTodo}>
                    <input
                        type="text"
                        className="todos-input"
                        placeholder="Enter a new task..."
                        value={newTitle}
                        maxLength={200}
                        onChange={(event) => {
                            setNewTitle(event.target.value)
                            if (error) setError('')
                        }}
                        disabled={isAdding}
                    />
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isAdding || !newTitle.trim()}
                    >
                        {isAdding ? (
                            <>
                                <span className="spinner spinner-light" aria-hidden="true" />
                                {useAI ? 'AI generating...' : 'Adding...'}
                            </>
                        ) : (
                            'Add Task'
                        )}
                    </button>
                </form>

                <div className="todos-composer-options">
                    <label className="todos-ai-toggle">
                        <input
                            type="checkbox"
                            checked={useAI}
                            onChange={(event) => setUseAI(event.target.checked)}
                            disabled={isAdding}
                        />
                        <span>Generate short task description with Gemini AI</span>
                    </label>
                </div>
            </div>

            {error && (
                <div className="todos-error-banner" role="alert">
                    <span>{error}</span>
                    {newTitle.trim() && useAI && (
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleAddTodo(null, false)}
                            disabled={isAdding}
                        >
                            Save Without AI
                        </button>
                    )}
                </div>
            )}

            <div className="todos-controls">
                <input
                    type="text"
                    className="users-search todos-search"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                />

                <div className="todos-filter-tabs" role="tablist" aria-label="Filter tasks">
                    {['all', 'active', 'completed'].map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            role="tab"
                            aria-selected={filter === tab}
                            className={`todos-filter-btn ${filter === tab ? 'active' : ''}`}
                            onClick={() => setFilter(tab)}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {isLoading && (
                <div className="users-status-card">
                    <div className="spinner" aria-hidden="true" />
                    <p>Loading tasks from MongoDB...</p>
                </div>
            )}

            {!isLoading && todos.length === 0 && (
                <div className="users-status-card">
                    <p>No tasks yet. Add your first task above to get started.</p>
                </div>
            )}

            {!isLoading && todos.length > 0 && filteredTodos.length === 0 && (
                <div className="users-status-card">
                    <p>No tasks match the current filter or search.</p>
                </div>
            )}

            {!isLoading && filteredTodos.length > 0 && (
                <div className="todos-list">
                    {filteredTodos.map((todo) => {
                        const isBusy = busyId === todo._id
                        return (
                            <article
                                key={todo._id}
                                className={`todo-card ${todo.completed ? 'completed' : ''}`}
                            >
                                <div className="todo-card-main">
                                    <button
                                        type="button"
                                        className={`todo-check ${todo.completed ? 'checked' : ''}`}
                                        aria-label={
                                            todo.completed
                                                ? `Mark "${todo.title}" as incomplete`
                                                : `Mark "${todo.title}" as completed`
                                        }
                                        onClick={() => handleToggleComplete(todo)}
                                        disabled={isBusy}
                                    >
                                        {todo.completed ? '✓' : ''}
                                    </button>

                                    <div className="todo-text">
                                        <h3>{todo.title}</h3>
                                        {todo.description ? (
                                            <p>{todo.description}</p>
                                        ) : (
                                            <p className="todo-no-desc">No description added.</p>
                                        )}
                                    </div>
                                </div>

                                <div className="todo-card-actions">
                                    {!todo.description && (
                                        <button
                                            type="button"
                                            className="btn btn-secondary btn-sm"
                                            onClick={() => handleGenerateDescription(todo._id)}
                                            disabled={isBusy}
                                        >
                                            {isBusy ? 'Working...' : 'AI Describe'}
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        className="btn btn-danger-soft btn-sm"
                                        onClick={() => handleDeleteTodo(todo._id)}
                                        disabled={isBusy}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        )
                    })}
                </div>
            )}
        </section>
    )
}

export default Todos
