import { useEffect, useState } from 'react';
import { Link, Routes, Route } from 'react-router';
import ProjectDetails from './pages/ProjectDetails.jsx';
import ProjectDetailsTwo from './pages/ProjectDetailsTwo.jsx'
import './App.css';

import myphoto from './assets/1Web-Page-Image.png';
import alogo from './assets/logo.png';

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Displaying proper browser title for each page (Homepage)
  useEffect(() => {
    document.title = 'Asly | AI, Data & Full-Stack Developer';

    const description = document.querySelector(
      'meta[name="description"]'
    );
    description?.setAttribute(
      'content',
      'Explore Asly’s portfolio featuring frontend, backend, AI engineering, LLM integration, and machine learning projects.'
    );

  }, []);

  return (
    <div className="app">

      {/* Navigation Bar is modified for mobile toggle bar */}
      <header className="site-header">

        <a href="#home" className="brand">
          <img src={alogo} alt="Logo" className="logo-image"/>
        </a>

        <nav className={`main-nav ${menuOpen ? 'main-nav-open' : ''}`} id="primary-navigation" aria-label="main-navigation">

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

        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'menu-toggle-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          <span></span>
          <span></span>
          <span></span>

        </button>

        <a href="#contact" className="header-cta">
          Hire Me<span>↗</span>
        </a>

      </header>

      {/* Main */}
      <main>

        {/* My Intro Section */}
        <section className="my-intro-section">

          <div className="grid-maker">

            <div className="my-details">

              <p className="eyebrow">
                <span className="status-dot"></span>
                WHO AM I?
              </p>

              <h1>
                <span className="large-name">I'm Asly. </span> {" "}
                <span className="text-accent-new">
                  AI, Data Analytics and Full-Stack developer
                </span> {" "}
                <span className="add-on">#who is learning to solve real-world problems</span>
              </h1>

              <p>
                Data Analytics undergraduate with a strong interest in AI engineering and full-stack
                development. Knowledgeable in system design with experience building web and mobile
                applications. Familiar with DevOps practices, CI/CD, Docker and cloud deployments.
                Passionate about developing scalable and efficient software solutions, and seeking an internship
                opportunity to contribute to real-world projects while further strengthening technical skills.
              </p>

            </div>

            <div className="image-of-me">
              <img src={myphoto} alt="Portrait of me" className="my-image"/>
            </div>

          </div>

        </section>

        {/* Hero Section */}
        <section className="hero" id="home">

          <div className="hero-copy">

            <p className="eyebrow">
              <span className="status-dot"></span>
              SOFTWARE DEVELOPMENT • AI • MACHINE LEARNING
            </p>

            <h1>
              Building <span className="text-accent">intelligent </span>
              digital software solutions with data and AI.
            </h1>

            <p className="hero-description">
              I build end-to-end digital solutions,
              combining modern Frontend interfaces, Backend systems,
              LLM integrations and Python - Based Machine Learning Models.
            </p>

            <div className="hero-actions">

              <a href="#projects" className="button button-primary">
                Explore My Work <span>↗</span>
              </a>

              <a href="#contact" className="button button-secondary">
                Get In Touch
              </a>

            </div>

            <div className="hero-meta">
              <span>Based in Sri Lanka</span>
              <span className="meta-divider"></span>
              <span>Open to Opportunities</span>
            </div>

          </div>

          {/* Visual Preview */}
          <div className="hero-art">

            <div className="art-topline">
              <span>MY CREATIVE SPACE</span>
              <span>01 / 03</span>
            </div>

            <div className="art-orbit orbit-one"></div>
            <div className="art-orbit orbit-two"></div>

            <div className="art-card">

              <div className="art-card-header">
                <span className="art-indicator"></span>
                <span>SOFTWARE / AI / INNOVATION</span>
              </div>

              <div className="art-chart">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="art-card-footer">
                <span>Turning insights</span>
                <strong>into impact.</strong>
              </div>

            </div>

            <div className="floating-note note-one">
              <span>01</span>
              <div>
                <strong>Full-Stack Development</strong>
                <small>Frontend & Backend</small>
              </div>
            </div>

            <div className="floating-note note-two">
              <span>02</span>
              <div>
                <strong>AI Engineering</strong>
                <small>LLM Integration & Machine Learning Models</small>
              </div>
            </div>

          </div>

        </section>

        {/* Featured Projects Section */}
        <section className="project-section" id="projects">

          <div className="section-heading">
            <p className="section-eyebrow">
              SELECT WORK
            </p>

            <h2>
              Projects that turn{" "}
              <span className="text-accent">ideas into impact.</span>
            </h2>

            <p>
              A collection of software development, artificial intelligence,
              and machine learning projects built to solve real-world problems.
            </p>

          </div>

          <div className="project-grid">

            {/* Project 01 */}
            <Link to="/projects/customer-churn-assistant" className="project-card project-card-link">

              <div className="project-preview preview-churn">

                <div className="preview-topline">
                  <span>PROJECT 01 · <span className="complete">COMPLETED</span></span>
                  <span>AI / MACHINE LEARNING</span>
                </div>

                <div className="preview-content">
                  <p>INTELLIGENT CUSTOMER ANALYTICS</p>

                  <h3>
                    Customer Retention
                    <br/>
                    Intelligence
                  </h3>

                  <span>PREDICT / EXPLAIN / RETAIN</span>
                </div>

              </div>

              <div className="project-info">

                <h3>
                  GenAI-Powered Customer Churn Prediction Assistant
                </h3>

                <p>
                  An intelligent churn prediction application combining
                  Random Forest, SHAP explainability and LLM-powered
                  customer retention recommendations.
                </p>

                <div className="project-tags">
                  <span>Python</span>
                  <span>Scikit-learn</span>
                  <span>SHAP</span>
                  <span>Groq LLM</span>
                  <span>Streamlit</span>
                </div>

                <div className="project-card-action">
                  <span>View Project Details</span>
                  <span>↗</span>
                </div>

              </div>

            </Link>

            {/* Project 02 */}
            <Link to="projects/student-drop-off-early-warning-tool" className="project-card project-card-link">

              <div className="project-preview preview-student-risk">

                <div className="preview-topline">
                  <span>PROJECT 02 · <span className="wip">WIP</span></span>
                  <span>FULL-STACK / AI / EDTECH</span>
                </div>

                <div className="preview-content">
                  <p>STUDENT SUCCESS ANALYTICS</p>
                  <h3>
                    Student Drop-off
                    <br />
                    Early Warning
                  </h3>

                  <span>MONITOR / PREDICT / SUPPORT</span>
                </div>

              </div>

              <div className="project-info">

                <h3>
                  Local Tuition Class & Online Course Student
                  Drop-Off Early Warning Tool
                </h3>

                <p>
                  A full-stack early-warning platform designed for Sri Lankan
                  tuition classes and online academies. Combines student
                  attendance and performance tracking, Python-based dropout
                  risk prediction, SHAP explainability, and LLM-generated
                  English and Sinhala student check-in messages.
                </p>

                <div className="project-tags">
                  <span>Next.js</span>
                  <span>React</span>
                  <span>Tailwind CSS</span>
                  <span>Python</span>
                  <span>PostgreSQL</span>
                  <span>LightGBM</span>
                  <span>SHAP</span>
                  <span>LLM Integration</span>
                </div>

                <div className="project-card-action">
                  <span>View Project Details</span>
                  <span>↗</span>
                </div>

              </div>

            </Link>

          </div>

        </section>

        {/* About me section */}
        <section className="about-section" id="about">

          <div className="about-layout">

            {/* About Introduction */}
            <div className="about-copy">

              <p className="section-eyebrow">
                ABOUT ME
              </p>

              <h2>
                Beyond writing code,
                <span className="text-accent">
                  {" "}I build solutions
                </span>
              </h2>

              <p>
                I'm an aspiring software developer interested in
                building practical digital solutions through modern
                technologies, creative problem-solving, and continuous learning.
              </p>

              <p>
                My interests span frontend development, backend engineering,
                LLM integration, and Python-based machine learning.
                I enjoy combining these technologies to build applications
                that are useful, intelligent, and user-focused.
              </p>

              <a href="#projects" className="about-link">
                Explore My Projects <span>↗</span>
              </a>

            </div>

            {/* Development Focus Areas */}
            <div className="about-panel">

              <div className="about-panel-header">
                <span>AREAS I WORK WITH</span>
                <span>01 — 04</span>
              </div>

              <div className="focus-list">

                <div className="focus-item">

                  <span className="focus-number">01</span>

                  <div className="focus-details">
                    <h3>Frontend Development</h3>
                    <p>Modern interface & user experience</p>
                  </div>

                  <span className="focus-arrow">↗</span>

                </div>

                <div className="focus-item">

                  <span className="focus-number">02</span>

                  <div className="focus-details">
                    <h3>Backend Development</h3>
                    <p>APIs, business logic & database</p>
                  </div>

                  <span className="focus-arrow">↗</span>

                </div>

                <div className="focus-item">

                  <span className="focus-number">03</span>

                  <div className="focus-details">
                    <h3>LLM Integration</h3>
                    <p>AI-powered features & applications</p>
                  </div>

                  <span className="focus-arrow">↗</span>

                </div>

                <div className="focus-item">

                  <span className="focus-number">04</span>

                  <div className="focus-details">
                    <h3>Python ML Models</h3>
                    <p>Prediction, analysis & explainable AI</p>
                  </div>

                  <span className="focus-arrow">↗</span>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* 4. Technical Skills Section */}
        <section className="skills-section" id="skills">

          <div className="section-heading">

            <p className="section-eyebrow">
              TECHNICAL TOOLKIT
            </p>

            <h2>
              Technologies behind
              <span className="text-accent"> my work.</span>
            </h2>

            <p>
              A growing technical toolkit spanning software development,
              backend engineering, artificial intelligence, and machine learning.
            </p>

          </div>

          <div className="skills-grid">

            {/* Frontend */}
            <article className="skill-card">

              <div className="skill-card-top">
                <span>01</span>
                <span>DEVELOPMENT</span>
              </div>

              <h3>Frontend development</h3>

              <p>
                Building responsive interfaces and interactive
                user experiences.
              </p>

              <div className="skill-tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React</span>
                <span>Vite</span>
              </div>

            </article>

            {/* Backend */}
            <article className="skill-card">

              <div className="skill-card-top">
                <span>02</span>
                <span>ENGINEERING</span>
              </div>

              <h3>Backend & Database</h3>

              <p>
                Working with application logic, data processing,
                and database technologies.
              </p>

              <div className="skill-tags">
                <span>Python</span>
                <span>PostgreSQL</span>
                <span>API Integration</span>
              </div>

            </article>

            {/* AI and LLM */}
            <article className="skill-card">

              <div className="skill-card-top">
                <span>03</span>
                <span>ARTIFICIAL INTELLIGENCE</span>
              </div>

              <h3>AI & LLM Integration</h3>

              <p>
                Integrating language models and intelligent
                features into practical applications.
              </p>

              <div className="skill-tags">
                <span>Groq API</span>
                <span>LLM Integration</span>
                <span>Prompt Engineering</span>
                <span>SHAP</span>
              </div>

            </article>

            {/* Machine Learning */}
            <article className="skill-card">

              <div className="skill-card-top">
                <span>04</span>
                <span>DATA & INTELLIGENCE</span>
              </div>

              <h3>Machine Learning & Data</h3>

              <p>
                Developing predictive models, analysing data,
                and extracting meaningful insights.
              </p>

              <div className="skill-tags">
                <span>Scikit-learn</span>
                <span>XGBoost</span>
                <span>Pandas</span>
                <span>Numpy</span>
              </div>

            </article>

            {/* Developer Tools */}
            <article className="skill-card">

              <div className="skill-card-top">
                <span>05</span>
                <span>DEVELOPER WORKFLOW</span>
              </div>

              <h3>Tools & Platforms</h3>

              <p>
                Tools used for development, version control,
                application building, and deployment.
              </p>

              <div className="skill-tags">
                <span>Git</span>
                <span>Github</span>
                <span>Pycharm</span>
                <span>Streamlit</span>
              </div>

            </article>

          </div>

          {/* Skills Note*/}
          <div className="skills-note">
            <span className="skills-note-dot"></span>

            <p>
              My toolkit continues to evolve as I explore new
              technologies and build more projects.
            </p>

          </div>

        </section>

        {/* 5. Contact Section */}
        <section className="contact-section" id="contact">

          <div className="contact-card">

            <div className="contact-copy">

              <p className="section-eyebrow">
                GET IN TOUCH
              </p>

              <h2>
                Have an idea?
                <span> Let's turn it into a meaningful product.</span>
              </h2>

              <p>
                Interested in working together, discussing a project,
                or simply connecting? I'd be happy to hear from you.
              </p>

              <a href="https://mail.google.com/mail/u/0/#inbox?compose=new" target="_blank" rel="noreferrer noopener" className="contact-email">
                aslymoulana4@gmail.com <span>↗</span>
              </a>

            </div>

            {/* Professional Links */}
            <div className="contact-links">

              <p>FIND ME ONLINE</p>

              <a href="https://github.com/aslymoulana2000" target="_blank" rel="noreferrer">
                <span>Github</span>
                <span>↗</span>
              </a>

              <a href="https://www.linkedin.com/in/asly-moulana-5376013b5?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
                <span>Linkedin</span>
                <span>↗</span>
              </a>

              <a href="https://mail.google.com/mail/u/0/#inbox?compose=new" target="_blank" rel="noreferrer noopener">
                <span>Email</span>
                <span>↗</span>
              </a>

            </div>

          </div>

        </section>

        {/* 6. Website Footer */}
        <footer className="site-footer">

          <div className="footer-content">

            <a href="#home" className="brand">
              <img src={alogo} alt="Logo" className="logo-image"/>
            </a>

            <p>
              Designed and built with React.
            </p>

            <a href="#home" className="back-to-top">
              Back to top ↑
            </a>

          </div>

          <div className="footer-bottom">

            <p>
              © {new Date().getFullYear()} Asly. All rights reserved.
            </p>

            <p>
              Software Development · AI · Innovation
            </p>

          </div>

        </footer>

      </main>

    </div>
  );
}

// Main application routes
function App() {
  return (
    <Routes>

      {/* Main Portfolio */}
      <Route
        path="/"
        element={<HomePage />}
      />

      {/* Customer Churn Project */}
      <Route
        path="/projects/customer-churn-assistant"
        element={<ProjectDetails />}
      />

      {/* Student Drop-Off Early Warning Tool Project */}
      <Route
        path="/projects/student-drop-off-early-warning-tool"
        element={<ProjectDetailsTwo />}
      />

      {/* Unknown URLs */}
      <Route
        path="*"
        element={
          <div className="route-not-found">
            <h1>404 - Page Not Found</h1>
            <Link to="/">Back to Portfolio</Link>
          </div>
        }
      />

    </Routes>
  );
}

export default App;
