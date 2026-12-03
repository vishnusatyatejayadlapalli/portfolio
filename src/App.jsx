
import "./App.css";
import profileImage from "./assets/profile.png";

function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Vishnu<span>.</span>
        </a>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#certifications">Certifications</a></li>
          <li>
            <a href="#contact" className="nav-contact">Contact</a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-glow"></div>

        <div className="hero-container">

          {/* LEFT SIDE - CONTENT */}
          <div className="hero-content">
            <div className="hero-label">
              <span className="dot"></span>
              Artificial Intelligence & Data Science Student
            </div>

            <h1>
              Hi, I'm <span className="highlight">Vishnu</span>
              <br />
            </h1>

            <p className="hero-description">
              I build practical web applications and explore AI technologies
              to solve real-world problems. I'm passionate about software
              development, learning new technologies, and creating useful
              digital experiences.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                View My Projects ↗
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="hero-bottom">
              <div className="hero-stat">
                <h3>8.0</h3>
                <p>CGPA</p>
              </div>

              <div className="hero-stat">
                <h3>4+</h3>
                <p>Projects</p>
              </div>

              <div className="hero-stat">
                <h3>2027</h3>
                <p>Graduation</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - PROFILE PHOTO */}
          <div className="hero-image">
            <div className="hero-image-frame">
              <img
                src={profileImage}
                alt="Vishnu Satya Teja"
              />
            </div>

            <div className="hero-image-glow"></div>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="section-heading">
          <span className="section-label">ABOUT ME</span>
          <h2>
            A little about <span>myself</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm a B.Tech Artificial Intelligence and Data Science student at KL University, Hyderabad, with a strong interest in software development and full-stack web technologies. I have a foundation in Java, Python, JavaScript, React, Flask, SQL, databases, and Data Structures and Algorithms.
            </p>

            <p>
              I enjoy developing web applications using React, JavaScript,
              Python, Flask, and databases. I also explore AI technologies
              and work on projects that combine software development with
              intelligent solutions.
            </p>

            <p>
              I'm currently looking for opportunities where I can apply
              my technical skills, learn from experienced developers,
              and contribute to real-world projects.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <h3>Bachleor of Techonology</h3>
              <p>Artificial Intelligence & Data Science</p>
            </div>

            <div className="about-card">
              <h3>8.0 CGPA</h3>
              <p>Academic Performance</p>
            </div>

            <div className="about-card">
              <h3>2027</h3>
              <p>Graduating Year</p>
            </div>

            <div className="about-card">
              <h3>Developer</h3>
              <p>Software Development | Web Development | AI Applications</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills" id="skills">
        <div className="section-heading">
          <span className="section-label">MY SKILLS</span>
          <h2>
            Technologies I <span>work with</span>
          </h2>
          <p>
            Technologies and tools I use while learning and developing
            projects.
          </p>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Programming Languages</h3>
            <div className="skill-tags">
              <span>Java</span>
              <span>Python</span>
              <span>C</span>
              <span>JavaScript</span>
              <span>SQL</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Web Development</h3>
            <div className="skill-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>React.js</span>
              <span>Flask</span>
              <span>REST APIs</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Databases</h3>
            <div className="skill-tags">
              <span>MySQL</span>
              <span>MongoDB</span>
              <span>SQLite</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Core Concepts</h3>
            <div className="skill-tags">
              <span>DSA</span>
              <span>OOP</span>
              <span>DBMS</span>
              <span>Problem Solving</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>AI & Data Science</h3>
            <div className="skill-tags">
              <span>Machine Learning</span>
              <span>Generative AI</span>
              <span>RAG</span>
              <span>OpenCV</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Tools</h3>
            <div className="skill-tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Postman</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects" id="projects">
        <div className="section-heading">
          <span className="section-label">MY WORK</span>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p>
            Some of the projects I have built while learning and applying
            different technologies.
          </p>
        </div>

        <div className="projects-grid">

          {/* PROJECT 01 - REAL ESTATE */}
          <div className="project-card">
            <div className="project-top">
              <span className="project-number">PROJECT 01</span>
              <span className="project-symbol">↗</span>
            </div>

            <div className="project-visual project-visual-two">
              <div className="realestate-visual">
                <span className="visual-label">PROPERTY MANAGEMENT</span>
                <div className="house-box">
                  <div className="house"></div>
                </div>
              </div>
            </div>

            <h3>Real Estate Management</h3>

            <p>
              A web application for browsing properties, managing
              listings, adding properties, user authentication,
              wishlists, and admin property management.
            </p>

            <div className="project-tech">
              React · JavaScript · CSS · Responsive Design
            </div>

            <a
              href="https://github.com/vishnusatyatejayadlapalli/real_estate_management-"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              GitHub Repository ↗
            </a>
          </div>

          {/* PROJECT 02 - ATS RESUME SCORER */}
          <div className="project-card">
            <div className="project-top">
              <span className="project-number">PROJECT 02</span>
              <span className="project-symbol">↗</span>
            </div>

            <div className="project-visual project-visual-three">
              <div className="ats-visual">
                <span className="visual-label">RESUME ANALYSIS</span>

                <div className="ats-score">
                  <div className="score-circle">85%</div>

                  <div className="score-info">
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                </div>
              </div>
            </div>

            <h3>AI ATS Resume Scorer</h3>

            <p>
              An AI-powered tool that analyzes resumes against job
              descriptions, identifies matching keywords, evaluates
              skills, and highlights areas for improvement.
            </p>

            <div className="project-tech">
              Python · Flask · OpenAI API · NLP
            </div>

            <a
              href="https://github.com/vishnusatyatejayadlapalli/HireHack"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              GitHub Repository ↗
            </a>
          </div>

          {/* PROJECT 03 - HIVE OF CREATIVITY */}
          <div className="project-card">
            <div className="project-top">
              <span className="project-number">PROJECT 03</span>
              <span className="project-symbol">↗</span>
            </div>

            <div className="project-visual project-visual-one">
              <div className="craft-visual">
                <span className="visual-label">CREATIVE IDEAS</span>

                <div className="craft-icons">
                  <div className="craft-icon">🎨</div>
                  <div className="craft-icon">🧶</div>
                  <div className="craft-icon">✂️</div>
                </div>

                <p>AI-Powered Craft Recommendations</p>
              </div>
            </div>

            <h3>Hive of Creativity</h3>

            <p>
              An AI-powered platform that recommends personalized craft
              and DIY ideas based on the materials available to users.
              Uses a Retrieval-Augmented Generation approach.
            </p>

            <div className="project-tech">
              React · Flask · MongoDB · LangChain · ChromaDB · AI
            </div>

            <a
              href="https://github.com/vishnusatyatejayadlapalli/Hive-of-Creativity-AI-Powered-RAG-"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              GitHub Repository ↗
            </a>
          </div>

          {/* PROJECT 04 - VOTER VERIFICATION */}
          <div className="project-card">
            <div className="project-top">
              <span className="project-number">PROJECT 04</span>
              <span className="project-symbol">↗</span>
            </div>

            <div className="project-visual project-visual-four">
              <div className="voter-visual">
                <span className="visual-label">VOTER VERIFICATION</span>

                <div className="voter-qr">
                  <div className="qr-pattern">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>

                <div className="verification-status">
                  <span className="green-dot"></span>
                  Verification System
                </div>
              </div>
            </div>

            <h3>Smart Voter Verification System</h3>

            <p>
              A web-based application for voter registration and QR
              code-based verification using OpenCV, featuring an admin
              dashboard, verification logs, and chatbot assistance.
            </p>

            <div className="project-tech">
              Python · Flask · OpenCV · SQLite · QR Code · Bootstrap
            </div>

            <a
              href="https://github.com/YOUR_USERNAME/Smart-Voter-Verification-System"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              GitHub Repository ↗
            </a>
          </div>

        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="certifications" id="certifications">
        <div className="section-heading">
          <span className="section-label">CERTIFICATIONS</span>
          <h2>
            My <span>Certifications</span>
          </h2>
          <p>
            Certifications that demonstrate my learning and technical
            knowledge.
          </p>
        </div>

        <div className="certifications-grid">
          <div className="cert-card">
            <div className="cert-icon">🍃</div>

            <h3>MongoDB Associate Developer</h3>

            <p>
              Certification demonstrating knowledge of MongoDB
              development and database concepts.
            </p>

            <a href="#" className="cert-link">
              View Certificate ↗
            </a>
          </div>

          <div className="cert-card">
            <div className="cert-icon">☕</div>

            <h3>Oracle Certification</h3>

            <p>
              Certification in Oracle technologies and programming
              fundamentals.
            </p>

            <a href="#" className="cert-link">
              View Certificate ↗
            </a>
          </div>

          <div className="cert-card">
            <div className="cert-icon">⌘</div>

            <h3>GitHub Foundations</h3>

            <p>
              Certification covering GitHub fundamentals, repositories,
              collaboration, and version control.
            </p>

            <a href="#" className="cert-link">
              View Certificate ↗
            </a>
          </div>

          {/* AUTOMATION ANYWHERE CERTIFICATION */}
          <div className="cert-card">
            <div className="cert-icon">🤖</div>

            <h3>Advanced Automation Professional</h3>

            <p>
              Certification in advanced automation technologies
              and robotic process automation from Automation Anywhere.
            </p>

            <a href="#" className="cert-link">
              View Certificate ↗
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="contact-container">
          <div className="section-heading">
            <span className="section-label">CONTACT</span>

            <h2>
              Let's work <span>together</span>
            </h2>

            <p>
              I'm open to internships, fresher opportunities, and
              collaborations. Feel free to reach out!
            </p>
          </div>

          <a
            href="mailto:vishnuyadlapalli74@gmail.com"
            className="contact-email"
          >
            vishnuyadlapalli74@gmail.com
          </a>

          {/* CONTACT ICONS */}
          <div className="contact-links">

            {/* GITHUB */}
            <a
              href="https://github.com/vishnusatyatejayadlapalli"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="contact-icon"
              >
                <path d="M12 .9C5.85.9.9 5.85.9 12c0 4.9 3.17 9.06 7.57 10.52.55.1.75-.24.75-.53v-2.03c-3.08.67-3.73-1.3-3.73-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.67 2.57 1.19 3.2.91.1-.71.39-1.19.7-1.46-2.46-.28-5.04-1.23-5.04-5.48 0-1.21.43-2.2 1.13-2.97-.11-.28-.49-1.4.11-2.92 0 0 .92-.29 3.02 1.13.88-.25 1.83-.37 2.77-.37s1.89.12 2.77.37c2.1-1.42 3.02-1.13 3.02-1.13.6 1.52.22 2.64.11 2.92.7.77 1.12 1.76 1.12 2.97 0 4.26-2.59 5.2-5.05 5.47.4.35.75 1.02.75 2.06v3.05c0 .3.2.64.76.53A11.1 11.1 0 0 0 23.1 12C23.1 5.85 18.15.9 12 .9Z" />
              </svg>
              GitHub <span>↗</span>
            </a>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/yadlapalli-vishnu-satya-teja-34634830a/"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="contact-icon"
              >
                <path d="M20.45 2H3.55C2.7 2 2 2.67 2 3.5v17c0 .83.7 1.5 1.55 1.5h16.9c.85 0 1.55-.67 1.55-1.5v-17c0-.83-.7-1.5-1.55-1.5ZM8.05 18.8H5.1V9.25h2.95v9.55ZM6.57 7.95a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.33 10.85h-2.94v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.68V9.25h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.58 1.95 3.58 4.49v5.28Z" />
              </svg>
              LinkedIn <span>↗</span>
            </a>

            {/* EMAIL */}
            <a href="mailto:vishnuyadlapalli74@gmail.com">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="contact-icon"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Email <span>↗</span>
            </a>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © 2026 <span>Yadlapalli Vishnu Satya Teja</span>. All rights reserved.
        </p>

        <p>Designed & Built with React</p>
      </footer>
    </>
  );
}

export default App;
