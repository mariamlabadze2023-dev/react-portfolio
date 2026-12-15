function Contact() {
    return (
        <section id="contact" className="contact">
            <h2>Contact Me</h2>
            <p className="contact-intro">
                I'm always open to discussing new projects, creative ideas, or opportunities to learn and collaborate.
            </p>

            <div className="contact-info">
                <div className="contact-item">
                    <h3>Email</h3>
                    <a href="mailto:mariam@gmail.com">mariam@example.com</a>
                </div>

                <div className="contact-item">
                    <h3>LinkedIn</h3>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                        linkedin.com/in/mariam-labadze
                    </a>
                </div>

                <div className="contact-item">
                    <h3>GitHub</h3>
                    <a href="https://github.com" target="_blank" rel="noreferrer">
                        github.com/mariam-labadze
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Contact
