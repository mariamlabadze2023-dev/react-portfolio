import { Link } from 'react-router'

function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero-glow hero-glow-left" aria-hidden="true" />
            <div className="hero-glow hero-glow-right" aria-hidden="true" />

            <div className="hero-inner">
                <div className="hero-content">
                    <span className="hero-badge">Hello, I&apos;m</span>

                    <h1>
                        Mariam <span className="gradient-text">Labadze</span>
                    </h1>

                    <h2>Student &amp; Aspiring Web Developer</h2>

                    <p className="hero-summary">
                        I&apos;m interested in technology, marketing and web development.
                        I enjoy learning new skills and creating modern digital projects.
                    </p>

                    <div className="hero-actions">
                        <a href="#projects" className="btn btn-primary">
                            View My Work
                        </a>
                        <Link to="/users" className="btn btn-secondary">
                            Community Directory
                        </Link>
                    </div>
                </div>

                <div className="hero-visual" aria-hidden="true">
                    <div className="hero-showcase-card">
                        <div className="showcase-top">
                            <span className="showcase-pill">Full-Stack Focus</span>
                            <span className="showcase-status">Available to Learn</span>
                        </div>

                        <h3>Building clean web experiences</h3>
                        <p>
                            Combining React, Express, MongoDB, and thoughtful UI
                            craftsmanship into responsive applications.
                        </p>

                        <div className="showcase-tags">
                            <span className="tech-badge">React</span>
                            <span className="tech-badge">Express.js</span>
                            <span className="tech-badge">MongoDB</span>
                            <span className="tech-badge">JWT Auth</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
