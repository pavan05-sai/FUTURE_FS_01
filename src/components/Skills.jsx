import './Skills.css'

const skillCategories = [
  {
    icon: '🌐',
    title: 'Web Development',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'MERN Stack',
    ],
  },
  {
    icon: '💻',
    title: 'Programming Languages',
    skills: ['Python', 'C', 'Java', 'JavaScript'],
  },
  {
    icon: '🛠️',
    title: 'Tools & Databases',
    skills: ['Git', 'GitHub', 'VS Code', 'SQL', 'MS Excel'],
  },
  {
    icon: '🧠',
    title: 'Core CS Concepts',
    skills: [
      'Data Structures & Algorithms (DSA)',
      'Operating Systems (OS)',
      'Computer Networks (CN)',
      'DBMS',
      'Object-Oriented Programming (OOP)',
    ],
  },
  {
    icon: '✨',
    title: 'Soft Skills',
    skills: [
      'Communication',
      'Optimism',
      'Multi-tasking',
      'Team Building',
      'Creativity',
    ],
  },
]

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">
          Key technologies, tools, and technical domain proficiencies
        </p>

        <div className="skills-grid reveal">
          {skillCategories.map((cat, idx) => (
            <div className="skill-category glass-card" key={idx}>
              <div className="skill-category-header">
                <div className="skill-category-icon">{cat.icon}</div>
                <h3 className="skill-category-title">{cat.title}</h3>
              </div>
              <div className="skill-chips">
                {cat.skills.map((skill, i) => (
                  <span className="skill-chip" key={i}>
                    {skill}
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
