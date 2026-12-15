function ProjectCard({ index, title, description, technologies }) {
    return (
        <article className="project-card">
            <div className="project-card-top">
                <span className="project-number">0{index}</span>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>

            <div className="project-tech">
                {Array.isArray(technologies) ? (
                    technologies.map((tech) => (
                        <span key={tech} className="tech-badge">
                            {tech}
                        </span>
                    ))
                ) : (
                    <span className="tech-badge">{technologies}</span>
                )}
            </div>
        </article>
    )
}

export default ProjectCard
