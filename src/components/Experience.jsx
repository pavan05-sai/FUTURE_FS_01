import './Experience.css'

const experiences = [
  {
    date: '2026',
    title: 'Full Stack Web Developer Intern',
    company: 'Future Interns',
    description:
      'Working on real-world full stack applications and gaining practical development experience using modern web technologies. Collaborating on building scalable web solutions with JavaScript, Node.js, and databases.',
    tags: ['JavaScript', 'Node.js', 'Full Stack', 'Web Development', 'MongoDB'],
  },
  {
    date: '2026',
    title: 'Full Stack Web Developer Intern',
    company: 'Thiranex',
    description:
      'Engineered a complete Client Lead Management System to streamline lead capture, automated client tracking, and team status reporting.',
    tags: ['MERN Stack', 'React.js', 'Node.js', 'MongoDB', 'Lead Management'],
  },
  {
    date: '2026',
    title: 'Web Developer Intern',
    company: 'ShadowFox',
    description:
      'Developed a responsive Event Management System supporting event creation, real-time participant registration, and an interactive admin dashboard.',
    tags: ['Web Development', 'JavaScript', 'Node.js', 'Event Management', 'Full Stack'],
  },
  {
    date: '2026',
    title: 'Full Stack Web Developer Intern',
    company: 'Smartbridge',
    description:
      'Built ShopEZ – a full-stack e-commerce application featuring customer and seller portals, JWT authentication, Redux Toolkit state management, and file uploads.',
    tags: ['MERN Stack', 'Redux Toolkit', 'Tailwind CSS', 'JWT', 'E-Commerce'],
  },
  {
    date: '2026',
    title: 'Software Development Intern',
    company: 'Skillcraft',
    description:
      'Built practical software development projects and web applications while focusing on core Computer Science fundamentals, clean code, and algorithm design.',
    tags: ['Software Engineering', 'Python', 'Web Development', 'Algorithms'],
  },
]

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">My professional internships and hands-on work</p>

        <div className="timeline reveal">
          {experiences.map((exp, idx) => (
            <div className="timeline-item glass-card" key={idx}>
              <div className="timeline-dot" />
              <span className="timeline-date">{exp.date}</span>
              <h3 className="timeline-title">{exp.title}</h3>
              <p className="timeline-company">{exp.company}</p>
              <p className="timeline-description">{exp.description}</p>
              <div className="timeline-tags">
                {exp.tags.map((tag, i) => (
                  <span className="timeline-tag" key={i}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
