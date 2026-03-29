import './Projects.css'

const projects = [
  {
    icon: '📚',
    title: 'Learning Recommendation System',
    description:
      'A smart platform that recommends personalized learning resources based on user interests and goals.',
    features: [
      'Personalized recommendations',
      'Learning resource suggestions',
      'Interactive user interface',
    ],
    tech: ['JavaScript', 'Node.js', 'MongoDB'],
    github: '#',
    demo: '#',
  },
  {
    icon: '🎓',
    title: 'Curriculum Design System',
    description:
      'A platform that generates structured learning paths and curriculum plans for students based on skills and career goals.',
    features: [
      'Skill-based curriculum generation',
      'Roadmap creation',
      'Learning structure automation',
    ],
    tech: ['JavaScript', 'Node.js', 'Database'],
    github: '#',
    demo: '#',
  },
  {
    icon: '🎨',
    title: 'Branding Automation System',
    description:
      'A system that automates brand identity creation including logo suggestions, color palettes, and branding assets for startups.',
    features: [
      'Automated branding',
      'Brand kit generation',
      'Dashboard interface',
    ],
    tech: ['JavaScript', 'Node.js', 'API Integration'],
    github: '#',
    demo: '#',
  },
  {
    icon: '🎪',
    title: 'Event Management System',
    description:
      'A web platform that helps manage events, registrations, schedules, and participants efficiently.',
    features: [
      'Event creation and management',
      'Participant registration',
      'Admin dashboard',
    ],
    tech: ['JavaScript', 'Node.js', 'Database'],
    github: '#',
    demo: '#',
  },
]

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Things I've built with passion and code</p>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div className="project-card glass-card reveal" key={idx}>
              <div className="project-header">
                <div className="project-icon">{project.icon}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>

              <div className="project-features">
                {project.features.map((f, i) => (
                  <span className="project-feature" key={i}>{f}</span>
                ))}
              </div>

              <div className="project-footer">
                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span className="project-tech-tag" key={i}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} className="project-link github" target="_blank" rel="noopener noreferrer">
                    ⟨/⟩ GitHub
                  </a>
                  <a href={project.demo} className="project-link demo" target="_blank" rel="noopener noreferrer">
                    🔗 Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
