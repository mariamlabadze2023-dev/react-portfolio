import ProjectCard from './ProjectCard'

function Projects() {
    const projectList = [
        {
            title: 'My Portfolio',
            description:
                'A responsive personal website built with React to showcase my web development journey, background, and projects.',
            technologies: ['React', 'Vite', 'CSS']
        },
        {
            title: 'To-Do List',
            description:
                'An interactive productivity application to create, manage, and check off daily tasks efficiently.',
            technologies: ['React', 'JavaScript', 'CSS']
        },
        {
            title: 'Nato & Chokhos',
            description:
                'A creative web project celebrating Georgian cultural heritage, traditional garments, and craftsmanship.',
            technologies: ['HTML', 'CSS', 'JavaScript']
        }
    ]

    return (
        <section id="projects" className="projects">
            <div className="section-container">
                <div className="section-heading">
                    <span className="section-pill">Selected Work</span>
                    <h2>Projects</h2>
                </div>

                <div className="projects-grid">
                    {projectList.map((project, index) => (
                        <ProjectCard
                            key={project.title}
                            index={index + 1}
                            title={project.title}
                            description={project.description}
                            technologies={project.technologies}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
