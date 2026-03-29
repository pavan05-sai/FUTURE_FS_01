import { useEffect, useRef, useState } from 'react'
import './Skills.css'

const skillCategories = [
  {
    icon: '🖥️',
    title: 'Programming Languages',
    skills: [
      { name: 'C', level: 75 },
      { name: 'Java', level: 70 },
      { name: 'Python', level: 65 },
    ],
  },
  {
    icon: '🌐',
    title: 'Web Technologies',
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 80 },
    ],
  },
  {
    icon: '⚙️',
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Express.js', level: 70 },
    ],
  },
  {
    icon: '🗄️',
    title: 'Database',
    skills: [
      { name: 'SQL', level: 70 },
      { name: 'DBMS', level: 65 },
      { name: 'MongoDB', level: 70 },
    ],
  },
  {
    icon: '🧠',
    title: 'Core Concepts',
    skills: [
      { name: 'Data Structures & Algorithms', level: 65 },
      { name: 'Problem Solving', level: 70 },
    ],
  },
  {
    icon: '🔧',
    title: 'Tools',
    skills: [
      { name: 'Git', level: 75 },
      { name: 'VS Code', level: 90 },
      { name: 'MS Excel', level: 70 },
    ],
  },
]

export default function Skills() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">Technologies I work with and continuously learn</p>

        <div className="skills-grid reveal" ref={ref}>
          {skillCategories.map((cat, idx) => (
            <div
              className="skill-category glass-card"
              key={idx}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="skill-category-icon">{cat.icon}</div>
              <h3 className="skill-category-title">{cat.title}</h3>
              <div className="skill-items">
                {cat.skills.map((skill, i) => (
                  <div className="skill-item" key={i}>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: visible ? `${skill.level}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
