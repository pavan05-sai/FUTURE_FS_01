import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const roles = [
  'Computer Science Engineering Student',
  'Full Stack Web Developer',
  'Tech Enthusiast',
  'Future Software Engineer',
]

const techIcons = ['⚛️', '🟨', '🟩', '🐍', '☕', '🗄️', '🌐', '🔧']

export default function Hero() {
  const canvasRef = useRef(null)
  const [displayText, setDisplayText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  // Typewriter Effect
  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length + 1))
        }, 80)
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length - 1))
        }, 40)
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  // Particle Animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const createParticles = () => {
      particles = []
      const count = Math.min(80, Math.floor(window.innerWidth / 15))
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.5 + 0.1,
        })
      }
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`
        ctx.fill()

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      animationId = requestAnimationFrame(drawParticles)
    }

    resize()
    createParticles()
    drawParticles()

    window.addEventListener('resize', () => {
      resize()
      createParticles()
    })

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="home">
      <canvas className="hero-particles" ref={canvasRef} />

      <div className="hero-gradient-orb orb-1" />
      <div className="hero-gradient-orb orb-2" />
      <div className="hero-gradient-orb orb-3" />

      <div className="floating-icons">
        {techIcons.map((icon, i) => (
          <div key={i} className="floating-icon">{icon}</div>
        ))}
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="pulse-dot" />
          Open to opportunities
        </div>

        <p className="hero-greeting">Hello, I'm</p>
        <h1 className="hero-name">Pavan Sai</h1>

        <div className="hero-typewriter">
          <span>&lt; </span>
          <span>{displayText}</span>
          <span className="cursor" />
          <span> /&gt;</span>
        </div>

        <p className="hero-description">
          Building digital experiences with clean code and creative design.
          Passionate about crafting innovative web solutions.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => scrollTo('projects')}>
            🚀 View Projects
          </button>
          <a
            className="btn-secondary"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            📄 Download Resume
          </a>
          <button className="btn-secondary" onClick={() => scrollTo('contact')}>
            ✉️ Contact Me
          </button>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-mouse" />
        <span>Scroll down</span>
      </div>
    </section>
  )
}
