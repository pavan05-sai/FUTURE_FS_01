import { useState } from 'react'
import './Achievements.css'

const achievements = {
  hackathons: [
    {
      icon: '🏆',
      title: 'Hackathon Participation',
      desc: 'Participated in competitive hackathons, building innovative solutions under time-constrained environments.',
    },
    {
      icon: '🥇',
      title: 'Hackathon Winner',
      desc: 'Won hackathon competitions by developing creative and technically sound projects that impressed judges.',
    },
    {
      icon: '💡',
      title: 'Innovation Awards',
      desc: 'Recognized for innovative problem-solving and creative approaches to technical challenges during hackathons.',
    },
  ],
  certifications: [
    {
      icon: '📜',
      title: 'Online Course Certificates',
      desc: 'Completed multiple online courses in web development, programming, and computer science fundamentals.',
    },
    {
      icon: '🏢',
      title: 'Internship Certificate',
      desc: 'Earned internship certification from Future Interns for Full Stack Web Development work and contributions.',
    },
    {
      icon: '🎓',
      title: 'Technical Training',
      desc: 'Completed technical training programs covering modern web technologies, databases, and software engineering practices.',
    },
  ],
}

const tabs = [
  { key: 'all', label: '🎯 All' },
  { key: 'hackathons', label: '🏆 Hackathons' },
  { key: 'certifications', label: '📜 Certifications' },
]

export default function Achievements() {
  const [activeTab, setActiveTab] = useState('all')
  const [modal, setModal] = useState(null)

  const getItems = () => {
    if (activeTab === 'all') return [...achievements.hackathons, ...achievements.certifications]
    return achievements[activeTab] || []
  }

  return (
    <section className="achievements" id="achievements">
      <div className="container">
        <h2 className="section-title">Achievements</h2>
        <p className="section-subtitle">Milestones and recognitions along my journey</p>

        <div className="achievements-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`achievements-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="achievements-grid reveal">
          {getItems().map((item, idx) => (
            <div
              className="achievement-card glass-card"
              key={idx}
              onClick={() => setModal(item)}
            >
              <div className="achievement-icon">{item.icon}</div>
              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-desc">{item.desc}</p>
              <span className="achievement-view">View Details →</span>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <div className="achievement-modal-overlay" onClick={() => setModal(null)}>
          <div className="achievement-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            <div className="modal-icon">{modal.icon}</div>
            <h3 className="modal-title">{modal.title}</h3>
            <p className="modal-description">{modal.desc}</p>
          </div>
        </div>
      )}
    </section>
  )
}
