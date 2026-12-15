function ProjectCard({ title, description, technologies }) {
    return (
        <div className="project-card">
            <div className="project-card-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
            <div className="project-tech">
                {Array.isArray(technologies) ? (
                    technologies.map((tech, index) => (
                        <span key={index} className="tech-badge">
                            {tech}
                        </span>
                    ))
                ) : (
                    <span className="tech-badge">{technologies}</span>
                )}
            </div>
        </div>
    )
}

export default ProjectCard
