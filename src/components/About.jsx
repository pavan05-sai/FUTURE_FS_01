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
            <h3 className="about-card-name">Rekapalli Pavan Sai</h3>
            <p className="about-card-title">CSE Undergraduate @ Anurag University</p>

            <div className="about-card-stats">
              <div className="stat-item">
                <div className="stat-number">5</div>
                <div className="stat-label">Internships</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">8+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">8.00</div>
                <div className="stat-label">CGPA</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">2027</div>
                <div className="stat-label">Goal Year</div>
              </div>
            </div>
          </div>

          {/* About Text */}
          <div className="about-text">
            <h3>
              Hi <em className="wave">👋</em>, I'm Pavan Sai
            </h3>
            <p className="about-bio">
              I am a Computer Science and Engineering student at Anurag University with a strong interest in Full-Stack Web Development, AI/ML, Cloud Computing, and DevOps. I enjoy building practical technology solutions and continuously improving my problem-solving and programming skills.
            </p>
            <p className="about-bio">
              I have hands-on experience with technologies such as MERN Stack, Python, SQL, MongoDB, Git, and GitHub, and I am currently strengthening my skills in Data Structures and Algorithms and core Computer Science concepts. My current goal is to become placement-ready by June 2027 and build a strong career in software development. I am focused on learning consistently, building real-world projects, participating in hackathons and internships, and developing the skills required to secure a strong software engineering role.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <span className="emoji">🌐</span>
                <span><strong>Core Focus:</strong> Full-Stack Web Development, AI/ML, Cloud Computing & DevOps.</span>
              </div>
              <div className="highlight-item">
                <span className="emoji">🛠️</span>
                <span><strong>Tech Stack:</strong> MERN Stack, Python, SQL, MongoDB, Git & GitHub.</span>
              </div>
              <div className="highlight-item">
                <span className="emoji">🧩</span>
                <span><strong>CS Foundations:</strong> Strengthening Data Structures, Algorithms & Core CS Concepts.</span>
              </div>
              <div className="highlight-item">
                <span className="emoji">🎯</span>
                <span><strong>Target Goal:</strong> Becoming placement-ready by <strong>June 2027</strong> for top software engineering roles.</span>
              </div>
            </div>

            <div className="about-currently">
              <h4>🌱 Current Focus</h4>
              <ul>
                <li>Building real-world web apps & AI compliance systems</li>
                <li>Participating in hackathons & technical internships</li>
                <li>Continuous learning & DSA problem solving</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

