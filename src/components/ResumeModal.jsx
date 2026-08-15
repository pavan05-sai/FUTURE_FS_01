import './ResumeModal.css'

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <h3>📄 Curriculum Vitae - Rekapalli Pavan Sai</h3>
          <div className="resume-modal-actions">
            <button className="btn-print" onClick={handlePrint}>
              🖨️ Print / Download PDF
            </button>
            <button className="btn-close" onClick={onClose}>
              ✖
            </button>
          </div>
        </div>

        <div className="resume-document" id="printable-resume">
          <header className="resume-header">
            <h1>REKAPALLI PAVAN SAI</h1>
            <p className="resume-contact">
              <span>📞 +91 7032595119</span> |{' '}
              <span>📧 <a href="mailto:pavansai050307@gmail.com">pavansai050307@gmail.com</a></span>
            </p>
            <p className="resume-links">
              LinkedIn: <a href="https://www.linkedin.com/in/rekapallipavansai" target="_blank" rel="noreferrer">linkedin.com/in/rekapallipavansai</a> |{' '}
              GitHub: <a href="https://github.com/pavan05-sai" target="_blank" rel="noreferrer">github.com/pavan05-sai</a>
            </p>
          </header>

          <hr className="resume-divider" />

          <section className="resume-section">
            <h2>SUMMARY</h2>
            <p>
              Driven CSE undergraduate who has completed second year at Anurag University, with a solid foundation in web development using the MERN stack. Built practical experience through academic projects and internships in web development and software engineering. Goal is to become placement-ready by June 2027.
            </p>
          </section>

          <section className="resume-section">
            <h2>EDUCATION</h2>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Anurag University — B.Tech in CSE | CGPA: 8.00</strong>
                <span>2024 – 2028</span>
              </div>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>New Chaitanya Jr College — Intermediate (MPC) | CGPA: 7.89</strong>
                <span>2022 – 2024</span>
              </div>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Geetanjali High School — Senior Secondary | CGPA: 7.72</strong>
                <span>2022</span>
              </div>
            </div>
          </section>

          <section className="resume-section">
            <h2>TECHNICAL SKILLS</h2>
            <ul className="resume-list">
              <li><strong>Web Development:</strong> HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB (MERN Stack)</li>
              <li><strong>Programming Languages:</strong> Python, C, Java, JavaScript</li>
              <li><strong>Tools & Databases:</strong> Git, GitHub, VS Code, MS Excel, SQL</li>
              <li><strong>Core CS:</strong> Data Structures & Algorithms (DSA), Operating Systems (OS), Computer Networks (CN), DBMS, OOP</li>
              <li><strong>Soft Skills:</strong> Communication, Optimism, Multi-tasking, Team Building, Creativity</li>
            </ul>
          </section>

          <section className="resume-section">
            <h2>INTERNSHIPS & EXPERIENCE</h2>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Full Stack Web Developer Intern — Future Interns</strong>
                <span>2025 – Present</span>
              </div>
              <p>Working on real-world full stack applications, building scalable web solutions with JavaScript, Node.js, and MongoDB.</p>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Full Stack Web Developer Intern — Thiranex</strong>
                <span>2025</span>
              </div>
              <p>Built Client Lead Management System to automate sales tracking and client reporting pipeline.</p>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Web Developer Intern — ShadowFox</strong>
                <span>2024 – 2025</span>
              </div>
              <p>Built interactive Event Management System for participant registration and event scheduling.</p>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Full Stack Web Developer Intern — Smartbridge</strong>
                <span>2024</span>
              </div>
              <p>Built ShopEZ e-commerce website with customer/seller portals, JWT authentication, and Redux Toolkit state management.</p>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Software Development Intern — Skillcraft</strong>
                <span>2024</span>
              </div>
              <p>Developed core software projects and optimized algorithms using Python and Web technologies.</p>
            </div>
          </section>

          <section className="resume-section">
            <h2>PROJECTS</h2>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>GenAI-Powered Enterprise Compliance System</strong>
                <span>Python, Flask, xAI Grok API, SQLite</span>
              </div>
              <ul>
                <li>Built an AI-driven compliance and learning platform using xAI Grok API to generate automated reports, roadmaps, and quizzes.</li>
                <li>Flask backend with SQLite database and interactive real-time AI chatbot assistant.</li>
              </ul>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>ShopEZ – E-Commerce Platform</strong>
                <span>MERN Stack, Redux Toolkit, Tailwind CSS, JWT</span>
              </div>
              <ul>
                <li>Built a full-stack e-commerce app with customer and seller portals, analytics dashboard, JWT auth, and Redux state management.</li>
                <li>Integrated Multer for file uploads, Recharts for data visualization, and Mongoose ODM schema design.</li>
              </ul>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Full-Stack Blog Platform</strong>
                <span>MERN Stack</span>
              </div>
              <ul>
                <li>Developed blogging platform with user authentication, CRUD operations for posts, protected routes, and responsive React frontend.</li>
                <li>Built RESTful API with Node.js and Express.js; used MongoDB and Mongoose for schema validation.</li>
              </ul>
            </div>
            <div className="resume-item">
              <div className="resume-item-header">
                <strong>Client Lead Management System</strong>
                <span>React.js, Node.js, Express.js, MongoDB</span>
              </div>
              <ul>
                <li>Built enterprise lead management web application to track client conversion status and lead acquisition metrics.</li>
              </ul>
            </div>
          </section>

          <section className="resume-section">
            <h2>CERTIFICATIONS & HONORS</h2>
            <ul className="resume-list">
              <li><strong>Courses:</strong> C, Data Structures, Software Engineering, AI Virtual Internship 7.0 (Infosys Springboard) | Full Stack Web Development, Python (Cisco Networking Academy) | Introduction to Generative AI (IBM SkillBuild)</li>
              <li><strong>Hackathon:</strong> Visionova 2K26 – 3rd Place</li>
              <li><strong>Job Simulations (Forage):</strong> Software Engineering – JP Morgan Chase & Co. | Data Analytics – Deloitte</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
