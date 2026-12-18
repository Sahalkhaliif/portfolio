import { useState, useEffect } from 'react'
import './App.css'
import profileImage from './assets/profile.jpg'
import certificate1 from './assets/certificates/certificate-1.png'
import certificate2 from './assets/certificates/certificate-2.png'
import certificate3 from './assets/certificates/certificate-3.jpg'
import certificate4 from './assets/certificates/certificate-4.jpg'
import photo1 from './assets/photos/photo-1.jpg'
import photo2 from './assets/photos/photo-2.jpg'
import photo3 from './assets/photos/photo-3.jpg'

const courseraUrl = 'https://www.coursera.org/user/168394715'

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
        <div className="hero-inner">
          <div className="hero-text">
            <p className="eyebrow">Full Stack Developer</p>

            <h1>Hello, I'm Sahal <span className="wave">👋</span></h1>

            <p className="hero-lead">
              I build modern, responsive web applications with React
              and a focus on clean design and great user experience.
            </p>

            <div className="social-links">
              <a
                className="button-primary"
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
          </div>

          <img
            src={profileImage}
            alt="Sahal"
            className="profile-image"
          />
        </div>
      </section>

      <section id="about">
        <h2>About Me</h2>

        <p className="about-lead">
          I am a full stack developer interested in building useful,
          responsive, and interactive web applications. I enjoy
          learning new technologies and improving my programming
          skills through practical projects.
        </p>

        <div className="skills">
          <span>React</span>
          <span>JavaScript</span>
          <span>HTML &amp; CSS</span>
          <span>Node.js</span>
          <span>MySQL</span>
          <span>Git &amp; GitHub</span>
        </div>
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
            <div className="tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>CSS</span>
            </div>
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
            <div className="tags">
              <span>React</span>
              <span>UI/UX</span>
            </div>
          </div>

          <div className="project-card">
            <h3>Shaqo Raadis</h3>
            <p>
              A job-search platform concept designed to help users
              find employment opportunities.
            </p>
            <div className="tags">
              <span>React</span>
              <span>JavaScript</span>
            </div>
          </div>

          <div className="project-card">
            <h3>Telesom Academy</h3>
            <p>
              A student management application built with React
              and backend technologies.
            </p>
            <div className="tags">
              <span>React</span>
              <span>Node.js</span>
              <span>MySQL</span>
            </div>
          </div>
        </div>
      </section>

      <section id="certificates">
        <h2>Certificates</h2>

        <div className="certificates-grid">
          {[certificate1, certificate2, certificate3, certificate4].map(
            (image, index) => (
              <article className="certificate-card" key={index}>
                <a href={image} target="_blank" rel="noreferrer">
                  <img src={image} alt={`Certificate ${index + 1}`} />
                </a>
                <div className="certificate-body">
                  <strong>Certificate {index + 1}</strong>
                  <span>Coursera</span>
                  <a
                    className="certificate-link"
                    href={courseraUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View profile ↗
                  </a>
                </div>
              </article>
            )
          )}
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
          <a href={photo3} target="_blank" rel="noreferrer">
            <img src={photo3} alt="Photo 3" />
          </a>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>

        <p className="contact-direct">
          You can also reach me directly at{" "}
          <a href="mailto:zzahalkhaliif@gmail.com">
            zzahalkhaliif@gmail.com
          </a>
        </p>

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
        <div className="footer-links">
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
          <a href="mailto:zzahalkhaliif@gmail.com">Email</a>
        </div>
        <p>© 2026 Sahal. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App