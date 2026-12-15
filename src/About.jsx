function About() {
    return (
        <section id="about" className="about">
            <div className="section-container">
                <div className="section-heading">
                    <span className="section-pill">About</span>
                    <h2>About Me</h2>
                </div>

                <div className="about-grid">
                    <div className="about-text">
                        <p>
                            I&apos;m Mariam, a student interested in technology,
                            marketing and communication.
                        </p>

                        <p>
                            I&apos;m currently learning web development and
                            exploring new opportunities to improve my skills.
                        </p>
                    </div>

                    <div className="about-highlights">
                        <div className="highlight-card">
                            <strong>Front-End</strong>
                            <span>React, React Router, Axios &amp; Responsive CSS</span>
                        </div>
                        <div className="highlight-card">
                            <strong>Back-End</strong>
                            <span>Node.js, Express, MongoDB &amp; JWT Security</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
