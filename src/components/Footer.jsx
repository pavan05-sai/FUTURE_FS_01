import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <a href="#home" className="footer-logo">
            PS<span>.dev</span>
          </a>
          <p className="footer-text">
            Designed & built with <span className="heart">♥</span> by Pavan Sai
          </p>
          <p className="footer-text">
            © {new Date().getFullYear()} All rights reserved.
          </p>
          <div className="footer-links">
            <a href="https://github.com/pavan05-sai" target="_blank" rel="noopener noreferrer" className="footer-social" title="GitHub">
              🐙
            </a>
            <a href="https://linkedin.com/in/rekapallipavansai" target="_blank" rel="noopener noreferrer" className="footer-social" title="LinkedIn">
              💼
            </a>
            <a href="mailto:pavansai050307@gmail.com" className="footer-social" title="Email">
              📧
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
