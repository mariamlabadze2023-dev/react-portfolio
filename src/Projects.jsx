import ProjectCard from './ProjectCard'

function Projects() {
    const projectList = [
        {
            title: 'My Portfolio',
            description: 'A responsive personal website built with React to showcase my web development journey, background, and projects.',
            technologies: ['React', 'Vite', 'CSS']
        },
        {
            title: 'To-Do List',
            description: 'An interactive productivity application to create, manage, and check off daily tasks efficiently.',
            technologies: ['React', 'JavaScript', 'CSS']
        },
        {
            title: 'Nato & Chokhos',
            description: 'A creative web project celebrating Georgian cultural heritage, traditional garments, and craftsmanship.',
            technologies: ['HTML', 'CSS', 'JavaScript']
        }
    ]

    return (
        <section id="projects" className="projects">
            <h2>Projects</h2>
            <div className="projects-grid">
                {projectList.map((project, index) => (
                    <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description}
                        technologies={project.technologies}
                    />
                ))}
            </div>
        </section>
    )
}

export default Projects
