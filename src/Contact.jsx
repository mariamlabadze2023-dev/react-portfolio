function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="section-container">
                <div className="section-heading">
                    <span className="section-pill">Get In Touch</span>
                    <h2>Contact Me</h2>
                </div>

                <p className="contact-intro">
                    I&apos;m always open to discussing new projects, creative ideas,
                    or opportunities to learn and collaborate.
                </p>

                <div className="contact-info">
                    <div className="contact-item">
                        <h3>Email</h3>
                        <a href="mailto:mariam@example.com">mariam@example.com</a>
                    </div>

                    <div className="contact-item">
                        <h3>LinkedIn</h3>
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                            linkedin.com/in/mariam-labadze
                        </a>
                    </div>

                    <div className="contact-item">
                        <h3>GitHub</h3>
                        <a
                            href="https://github.com/mariamlabadze2023-dev"
                            target="_blank"
                            rel="noreferrer"
                        >
                            github.com/mariamlabadze2023-dev
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
