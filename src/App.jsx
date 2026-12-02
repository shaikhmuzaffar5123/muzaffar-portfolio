import "./index.css";
import { Mail, ArrowDown, Code2, ArrowUpRight,Menu, X } from "lucide-react";
import { useState } from "react";
import "./index.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="portfolio" id="home">
      {/* Navbar */}

      <nav className="navbar">
        <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
          M<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Skills
          </a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="nav-btn"
          onClick={() => setMenuOpen(false)}
        >
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* Hero Section */}
      <main className="hero">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            Available for Opportunities
          </div>

          <p className="intro">HELLO, I'M</p>

          <h1>
            Muzaffar <br />
            <span>Shaikh.</span>
          </h1>

          <h2>Python Backend Developer</h2>

          <p className="description">
            MCA Graduate and Python Developer passionate about building scalable
            web applications, REST APIs and solving real-world problems through
            technology.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects <ArrowDown size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me <Mail size={18} />
            </a>

            <a
              href="/MYRESUME.pdf"
              download="Muzaffar-Shaikh-Resume.pdf"
              className="secondary-btn"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/shaikhmuzaffar5123"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/shaikh-muzaffar"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>

            <span className="social-text">Follow my journey</span>
          </div>
        </div>

        {/* Profile Card */}
        <div className="hero-image">
          <div className="profile-card">
            <div className="profile-icon">
              <Code2 size={65} />
            </div>

            <h3>Muzaffar Shaikh</h3>
            <p>Python Backend Developer</p>

            <div className="profile-tags">
              <span>Python</span>
              <span>Django</span>
              <span>FastAPI</span>
            </div>

            <div className="card-bottom">
              <span>Building Digital Solutions</span>
              <span>✦</span>
            </div>
          </div>
        </div>
      </main>

      <section className="about-section" id="about">
        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Python Backend Developer</h3>
            <p>
              I'm Muzaffar Shaikh, an MCA graduate and Python developer
              interested in building reliable backend applications, REST APIs
              and practical software solutions.
            </p>
            <p>
              I have hands-on experience with Python, Django, FastAPI, SQL and
              MongoDB. I enjoy learning new technologies and solving real-world
              problems through code.
            </p>
            <a href="#contact" className="primary-btn">
              Let's Connect
            </a>
          </div>

          <div className="about-details">
            <div className="detail-card">
              <h3>MCA</h3>
              <p>Postgraduate Education</p>
            </div>
            <div className="detail-card">
              <h3>Python</h3>
              <p>Backend Development</p>
            </div>
            <div className="detail-card">
              <h3>REST API</h3>
              <p>Backend Projects</p>
            </div>
            <div className="detail-card">
              <h3>MongoDB</h3>
              <p>Database Skills</p>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section" id="skills">
        <div className="section-heading">
          <p>MY EXPERTISE</p>
          <h2>
            Technical <span>Skills</span>
          </h2>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Python</h3>
            <p>Programming & OOP</p>
          </div>
          <div className="skill-card">
            <h3>Django</h3>
            <p>Web Development</p>
          </div>
          <div className="skill-card">
            <h3>FastAPI</h3>
            <p>REST API Development</p>
          </div>
          <div className="skill-card">
            <h3>SQL</h3>
            <p>Database Management</p>
          </div>
          <div className="skill-card">
            <h3>MongoDB</h3>
            <p>NoSQL Database</p>
          </div>
          <div className="skill-card">
            <h3>React</h3>
            <p>Frontend Development</p>
          </div>
          <div className="skill-card">
            <h3>HTML & CSS</h3>
            <p>Web Design</p>
          </div>
          <div className="skill-card">
            <h3>Git & GitHub</h3>
            <p>Version Control</p>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>
            Featured <span>Projects</span>
          </h2>
        </div>

        <div className="projects-grid">
          <div className="project-card">
            <div className="project-number">01</div>
            <h3>IntelliPlace</h3>
            <p>
              A Smart Internship and Placement Management System that connects
              students, companies and college admins.
            </p>
            <div className="project-tags">
              <span>React</span>
              <span>FastAPI</span>
              <span>MongoDB</span>
            </div>
            <a
              href="https://github.com/shaikhmuzaffar5123/IntelliPlace"
              target="_blank"
              rel="noreferrer"
            >
              View Project ↗
            </a>
          </div>

          <div className="project-card">
            <div className="project-number">02</div>
            <h3>My Daily Hisab</h3>
            <p>
              An expense tracker to manage daily income, expenses, balances and
              monthly financial reports.
            </p>
            <div className="project-tags">
              <span>React</span>
              <span>FastAPI</span>
              <span>MongoDB</span>
            </div>
            <a
              href="https://github.com/shaikhmuzaffar5123/My-Daily-Hisab"
              target="_blank"
              rel="noreferrer"
            >
              View Project ↗
            </a>
          </div>

          <div className="project-card">
            <div className="project-number">03</div>
            <h3>Ecommerce Website</h3>
            <p>
              A Django-based ecommerce application focused on product management
              and online shopping features.
            </p>
            <div className="project-tags">
              <span>Python</span>
              <span>Django</span>
              <span>SQL</span>
            </div>
            <a
              href="https://github.com/shaikhmuzaffar5123"
              target="_blank"
              rel="noreferrer"
            >
              View Project ↗
            </a>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-heading">
          <p>GET IN TOUCH</p>
          <h2>
            Contact <span>Me</span>
          </h2>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's work together!</h3>
            <p>
              I'm open to Python Backend Developer opportunities, internships
              and exciting projects. Feel free to contact me.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=shaikhmuzaffar5123@gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              <Mail size={20} />
              shaikhmuzaffar5123@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/shaikh-muzaffar"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile ↗
            </a>

            <a
              href="https://github.com/shaikhmuzaffar5123"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile ↗
            </a>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const data = new FormData(form);

              const name = data.get("name");
              const email = data.get("email");
              const message = data.get("message");

              const subject = encodeURIComponent(
                `Portfolio Contact from ${name} - ${email}`,
              );
              const body = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
              );

              window.open(
                `https://mail.google.com/mail/?view=cm&fs=1&to=shaikhmuzaffar5123@gmail.com&su=${subject}&body=${body}`,
                "_blank",
              );
            }}
          >
            <h3>Send Me a Message</h3>

            <input type="text" name="name" placeholder="Your Name" required />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
            />

            <button type="submit" className="primary-btn">
              Send Message <Mail size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="hero-footer">
        <p>© 2026 Muzaffar Shaikh. All rights reserved.</p>
        <a href="#home">Back to Top ↓</a>
      </footer>
    </div>
  );
}

export default App;
