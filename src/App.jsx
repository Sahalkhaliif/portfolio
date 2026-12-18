import { useState, useEffect } from 'react'
import './App.css'
import profileImage from './assets/profile.jpg'
import certificate1 from './assets/certificates/certificate-1.png'
import certificate2 from './assets/certificates/certificate-2.png'
import certificate3 from './assets/certificates/certificate-3.jpg'
import certificate4 from './assets/certificates/certificate-4.jpg'
import certificate5 from './assets/certificates/certificate-5.jpg'
import photo1 from './assets/photos/photo-1.jpg'
import photo2 from './assets/photos/photo-2.jpg'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [showHeader, setShowHeader] = useState(true)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY) {
        setShowHeader(false)
      } else {
        setShowHeader(true)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields.')
      return
    }

    setSubmitted(true)

    setFormData({
      name: '',
      email: '',
      message: '',
    })
  }

  return (
    <>
      <header className={showHeader ? 'header-show' : 'header-hide'}>
        <nav>
          <h2>Sahal</h2>

          <div>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#certificates">Certificates</a>
            <a href="#photos">Photos</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <section id="home">
        <img
          src={profileImage}
          alt="Sahal"
          className="profile-image"
        />

        <h1>Hello, I'm Sahal 👋</h1>

        <p>
          I'm a React developer who enjoys building modern and
          interactive websites.
        </p>

        <div className="social-links">
          <a
            href="https://github.com/Sahalkhaliif"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sahal-khaliif-mohamed-b66a29328"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:zzahalkhaliif@gmail.com">
            Email
          </a>
        </div>
      </section>

      <section id="about">
        <h2>About Me</h2>

        <p>
          I am a React developer interested in building useful,
          responsive, and interactive web applications. I enjoy
          learning new technologies and improving my programming
          skills through practical projects.
        </p>
      </section>

      <section id="projects">
        <h2>My Projects</h2>

        <div className="projects-grid">
          <div className="project-card">
            <h3>Garo oo Guulayso</h3>
            <p>
              A Somali vocabulary quiz game built with React,
              JavaScript, and CSS.
            </p>
            <a
              className="project-link"
              href="https://github.com/Sahalkhaliif/Somali-Vocabulary-Quiz"
              target="_blank"
              rel="noreferrer"
            >
              View code →
            </a>
          </div>

          <div className="project-card">
            <h3>Hall Finder</h3>
            <p>
              A project concept for finding available halls and
              venues.
            </p>
          </div>

          <div className="project-card">
            <h3>Shaqo Raadis</h3>
            <p>
              A job-search platform concept designed to help users
              find employment opportunities.
            </p>
          </div>

          <div className="project-card">
            <h3>Telesom Academy</h3>
            <p>
              A student management application built with React
              and backend technologies.
            </p>
          </div>
        </div>
      </section>

      <section id="certificates">
        <h2>Certificates</h2>

        <div className="certificates-grid">
          <a
            className="certificate-card"
            href={certificate1}
            target="_blank"
            rel="noreferrer"
          >
            <img src={certificate1} alt="Certificate 1" />
            <span>Certificate 1</span>
          </a>

          <a
            className="certificate-card"
            href={certificate2}
            target="_blank"
            rel="noreferrer"
          >
            <img src={certificate2} alt="Certificate 2" />
            <span>Certificate 2</span>
          </a>

          <a
            className="certificate-card"
            href={certificate3}
            target="_blank"
            rel="noreferrer"
          >
            <img src={certificate3} alt="Certificate 3" />
            <span>Certificate 3</span>
          </a>

          <a
            className="certificate-card"
            href={certificate4}
            target="_blank"
            rel="noreferrer"
          >
            <img src={certificate4} alt="Certificate 4" />
            <span>Certificate 4</span>
          </a>

          <a
            className="certificate-card"
            href={certificate5}
            target="_blank"
            rel="noreferrer"
          >
            <img src={certificate5} alt="Certificate 5" />
            <span>Certificate 5</span>
          </a>
        </div>
      </section>

      <section id="photos">
        <h2>Photos</h2>

        <div className="photos-grid">
          <a href={photo1} target="_blank" rel="noreferrer">
            <img src={photo1} alt="Photo 1" />
          </a>
          <a href={photo2} target="_blank" rel="noreferrer">
            <img src={photo2} alt="Photo 2" />
          </a>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your message has been submitted.
            </p>
          )}
        </form>
      </section>

      <footer>
        <p>© 2026 Sahal. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App