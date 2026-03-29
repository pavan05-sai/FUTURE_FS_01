import './About.css'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Get to know me and my journey</p>

        <div className="about-grid reveal">
          {/* Profile Card */}
          <div className="about-card glass-card">
            <div className="about-avatar">👨‍💻</div>
            <h3 className="about-card-name">Pavan Sai</h3>
            <p className="about-card-title">CS Engineering Student</p>

            <div className="about-card-stats">
              <div className="stat-item">
                <div className="stat-number">4+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5+</div>
                <div className="stat-label">Skills</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">1</div>
                <div className="stat-label">Internship</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">∞</div>
                <div className="stat-label">Curiosity</div>
              </div>
            </div>
          </div>

          {/* About Text */}
          <div className="about-text">
            <h3>
              Hi <em className="wave">👋</em>, I'm Pavan Sai
            </h3>
            <p className="about-bio">
              A passionate Computer Science Engineering student at Anurag University
              who loves building things with code. I believe in the power of technology
              to transform ideas into reality.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <span className="emoji">💻</span>
                <span>Currently learning and building projects in Full Stack Web Development.</span>
              </div>
              <div className="highlight-item">
                <span className="emoji">🚀</span>
                <span>I enjoy working with JavaScript, Node.js, databases, and modern web technologies.</span>
              </div>
              <div className="highlight-item">
                <span className="emoji">🧠</span>
                <span>Always curious about AI, software development, and solving real-world problems through technology.</span>
              </div>
              <div className="highlight-item">
                <span className="emoji">🏆</span>
                <span>Recently started working as a Full Stack Web Developer Intern at Future Interns, gaining practical development experience.</span>
              </div>
              <div className="highlight-item">
                <span className="emoji">🎯</span>
                <span>My goal is to become a skilled software developer and build impactful tech products.</span>
              </div>
              <div className="highlight-item">
                <span className="emoji">📫</span>
                <span>Always open to learning, collaboration, and exciting opportunities.</span>
              </div>
            </div>

            <div className="about-currently">
              <h4>🌱 Currently</h4>
              <ul>
                <li>Building real-world web development projects</li>
                <li>Exploring AI-powered applications</li>
                <li>Improving my DSA and development skills</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
