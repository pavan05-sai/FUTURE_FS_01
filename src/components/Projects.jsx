import './Projects.css'

const projects = [
  {
    icon: '🤖',
    title: 'GenAI-Powered Enterprise Compliance System',
    description:
      'An AI-driven enterprise platform utilizing xAI Grok API for automated regulatory compliance tracking, risk reporting, personalized learning roadmaps, and real-time AI assistance.',
    features: [
      'xAI Grok GenAI integration',
      'Automated compliance reporting',
      'Interactive AI chatbot',
    ],
    tech: ['Python', 'Flask', 'xAI Grok API', 'SQLite', 'React.js'],
    github: 'https://github.com/pavan05-sai/GenAI-Powered-Enterprise-Compliance-System',
    demo: '#',
  },
  {
    icon: '📝',
    title: 'Full-Stack Blog Platform',
    description:
      'A feature-rich full-stack blogging platform with JWT user authentication, protected routes, post CRUD operations, and responsive React UI.',
    features: [
      'JWT user authentication',
      'Full CRUD post operations',
      'RESTful API architecture',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    github: 'https://github.com/pavan05-sai/Blog-Platform',
    demo: '#',
  },
  {
    icon: '🛍️',
    title: 'ShopEZ – E-Commerce Platform',
    description:
      'A scalable full-stack e-commerce application featuring customer and seller portals, Redux Toolkit state management, analytics dashboard with Recharts, and file uploads.',
    features: [
      'Seller & Customer portals',
      'Redux Toolkit state management',
      'Analytics with Recharts',
    ],
    tech: ['MERN Stack', 'Redux Toolkit', 'Tailwind CSS', 'JWT', 'MongoDB'],
    github: 'https://github.com/pavan05-sai/E-Commercem-Platform',
    demo: '#',
  },
  {
    icon: '📊',
    title: 'Client Lead Management System',
    description:
      'A practical enterprise web solution developed during internship to manage sales leads, track client status pipelines, and visualize conversion metrics.',
    features: [
      'Lead pipeline tracking',
      'Status reporting dashboard',
      'Automated lead management',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    github: 'https://github.com/pavan05-sai/Client-Lead-Management-System',
    demo: '#',
  },
  {
    icon: '📚',
    title: 'Learning Recommendation System',
    description:
      'A smart AI platform that recommends personalized academic roadmaps and learning resources based on student interests and goals.',
    features: [
      'Personalized recommendations',
      'Learning resource suggestions',
      'Interactive user interface',
    ],
    tech: ['Python', 'Flask', 'SQLite', 'xAI Grok API'],
    github: 'https://github.com/pavan05-sai',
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
    github: 'https://github.com/pavan05-sai',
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
    github: 'https://github.com/pavan05-sai',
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
    github: 'https://github.com/pavan05-sai',
    demo: '#',
  },
]

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Real-world applications and innovative solutions built with passion</p>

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
                  <span className="project-feature" key={i}>
                    ✓ {f}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span className="project-tech-tag" key={i}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.github}
                    className="project-link github"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ⟨/⟩ Code
                  </a>
                  <a
                    href={project.demo !== '#' ? project.demo : project.github}
                    className="project-link demo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    🔗 View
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
