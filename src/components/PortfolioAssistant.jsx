import { useState } from 'react'
import api, { getApiErrorMessage } from '../api/axios'

const QUICK_PROMPTS = [
    "What projects has Mariam built?",
    "What technologies power this portfolio?",
    "How does authentication work here?"
]

function PortfolioAssistant() {
    const [prompt, setPrompt] = useState('')
    const [answer, setAnswer] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const askAssistant = async (questionText) => {
        const cleanQuestion = questionText.trim()
        if (!cleanQuestion) {
            setError('Please enter a question to ask the AI Assistant.')
            return
        }

        try {
            setLoading(true)
            setError('')
            const response = await api.post('/ai/ask', { prompt: cleanQuestion })
            setAnswer(response.data?.answer || '')
        } catch (err) {
            setError(
                getApiErrorMessage(
                    err,
                    'Unable to reach the AI Assistant right now. Please try again.'
                )
            )
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        askAssistant(prompt)
    }

    const handleQuickPrompt = (text) => {
        setPrompt(text)
        askAssistant(text)
    }

    return (
        <section id="assistant" className="assistant-section">
            <div className="section-container">
                <div className="assistant-shell">
                    <div className="assistant-header">
                        <span className="section-pill">Powered by Google Gemini</span>
                        <h2>Ask My AI Portfolio Assistant</h2>
                        <p>
                            Ask anything about Mariam&apos;s projects, technical stack,
                            or web development background.
                        </p>
                    </div>

                    <div className="assistant-chips">
                        {QUICK_PROMPTS.map((item) => (
                            <button
                                key={item}
                                type="button"
                                className="assistant-chip"
                                onClick={() => handleQuickPrompt(item)}
                                disabled={loading}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <form className="assistant-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            className="assistant-input"
                            placeholder="Ask a question about Mariam's portfolio..."
                            value={prompt}
                            maxLength={1000}
                            onChange={(event) => {
                                setPrompt(event.target.value)
                                if (error) setError('')
                            }}
                        />
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'Thinking...' : 'Ask AI'}
                        </button>
                    </form>

                    {loading && (
                        <div className="assistant-status">
                            <div className="spinner" aria-hidden="true" />
                            <span>Generating response with Gemini...</span>
                        </div>
                    )}

                    {!loading && error && (
                        <div className="form-alert form-alert-error" role="alert">
                            {error}
                        </div>
                    )}

                    {!loading && !error && answer && (
                        <div className="assistant-answer" aria-live="polite">
                            <div className="assistant-answer-badge">
                                <span className="brand-dot" aria-hidden="true" />
                                <span>Gemini Assistant</span>
                            </div>
                            <p>{answer}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

export default PortfolioAssistant
