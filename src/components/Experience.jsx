import './Experience.css'

const experiences = [
  {
    date: 'Present',
    title: 'Full Stack Web Developer Intern',
    company: 'Future Interns',
    description:
      'Working on real-world full stack applications and gaining practical development experience using modern web technologies. Collaborating on building scalable web solutions with JavaScript, Node.js, and databases.',
    tags: ['JavaScript', 'Node.js', 'Full Stack', 'Web Development', 'MongoDB'],
  },
]

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">My professional journey so far</p>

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
                  <span className="timeline-tag" key={i}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
