
import './App.css';

function App() {
  return (
    <div className="portfolio">

      <nav className="navbar">
        <h2>Priyanka.</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#certificates">Certificates</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      
<section className="hero" id="home">
  <div className="hero-layout">

    <div className="hero-content">
      <h3>Hello, I'm</h3>
      <h1>Priyanka GJ</h1>
      <h2>Software Developer | QA Engineer</h2>

      <p>
        Computer Science Engineering graduate
        passionate about software development
        and software testing. I enjoy building
        practical applications and learning new technologies.
      </p>

      <a href="#contact" className="resume-btn">Contact Me</a>
      <a href="/Priyanka-Resume.pdf" download className="resume-btn">Download Resume</a>
      
    </div>

    <div className="profile-placeholder">
      <div className="profile-circle">
        <span>PGJ</span>
      </div>
      <p>Computer Science Engineer</p>
    </div>

  </div>
</section>


      <section className="about" id="about">
        <h1>About Me</h1>
        <p>
          I am a Computer Science Engineering graduate
          interested in Software Development and Quality
          Assurance. I enjoy learning new technologies
          and building practical projects.
        </p>
        <h3>Education: BE Computer Science Engineering</h3>
      </section>

      <section className="skills" id="skills">
        <h1>My Technical Skills</h1>
        <div className="skill-list">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React JS</span>
          <span>Python</span>
          <span>SQL</span>
          <span>MongoDB</span>
          <span>Manual Testing</span>
          <span>STLC</span>
          <span>Test Case Writing</span>
          <span>Bug Reporting</span>
        </div>
      </section>

      <section className="projects" id="projects">
        <h1>My Projects</h1>
        <div className="project-container">

          <div className="project-card">
            <h2>Online Plant Store</h2>
            <p>An online plant shopping website built using MERN Stack.</p>
            <h4>React | Node.js | MongoDB</h4>
          </div>

          <div className="project-card">
            <h2>Blockchain Voting System</h2>
            <p>A secure and transparent voting system.</p>
            <h4>Blockchain | Web Development</h4>
          </div>

          <div className="project-card">
            <h2>Software Testing Practice</h2>
            <p>Practiced manual test cases, SQL and bug reporting.</p>
            <h4>Manual Testing | SQL</h4>
          </div>

        </div>
      </section>

<section className="education" id="education">
  <h1>My Education</h1>

  <div className="education-card">
    <h2>Bachelor of Engineering (BE)</h2>
    <h3>Computer Science and Engineering</h3>
    <p>Navkis College of Engineering, Hassan</p>
    <p>Visvesvaraya Technological University (VTU)</p>
    <p>Year of Completion: 2026</p>
    <h4>CGPA: 8.0</h4>
  </div>

  <div className="education-card">
    <h2>Diploma in Computer Science</h2>
    <p>CPC Polytechnic College, Mysore</p>
    <p>2015 - 2018</p>
  </div>
</section>

<section className="experience" id="experience">
  <h1>Practical Learning & Training</h1>

  <div className="experience-card">
    <h2>Software Testing Practice</h2>
    <p>Practiced manual testing concepts and test case writing.</p>
    <p>Learned STLC, bug reporting and SQL queries.</p>
  </div>

  <div className="experience-card">
    <h2>Full Stack Development</h2>
    <p>Built an Online Plant Store using MERN Stack.</p>
    <p>Worked with React, Node.js, Express.js and MongoDB.</p>
  </div>

  <div className="experience-card">
    <h2>Technical Workshop</h2>
    <p>Attended a one-day technical workshop at AiROBISOFT.</p>
  </div>
</section>


<section className="certificates" id="certificates">
  <h1>My Certifications</h1>

  <div className="certificate-container">

    <div className="certificate-card">
      <h2>RDBMS</h2>
      <p>Infosys Springboard</p>
      <h4>2024</h4>
    </div>

    <div className="certificate-card">
      <h2>Data Structures</h2>
      <p>Infosys Springboard</p>
      <h4>2025</h4>
    </div>

    <div className="certificate-card">
      <h2>JavaScript Course</h2>
      <p>freeCodeCamp</p>
      <h4>Learn JavaScript</h4>
    </div>

    <div className="certificate-card">
      <h2>One Day Workshop</h2>
      <p>AiROBISOFT</p>
      <h4>Workshop Certificate</h4>
    </div>

  </div>
</section>


      
      <section className="contact" id="contact">
        <h1>Let's Connect</h1>

        <p className="contact-description">
          I am looking for entry-level opportunities in
          Software Development and Software Testing.
          Feel free to contact me.
        </p>

        <div className="contact-buttons">
          <a href="mailto:priyagj97@gmail.com" className="contact-btn">
            Email Me
          </a>

          <a
            href="https://github.com/priyaabhi-97"
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/priya-gj-0a8a2537a"
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            LinkedIn
          </a>
        </div>

        <p className="contact-email">
          Email: priyagj97@gmail.com
        </p>
      </section>

      <footer className="footer">
        <h2>Priyanka GJ</h2>
        <p>Aspiring Software Developer | QA Engineer</p>

        <div className="footer-links">
          <a href="mailto:priyagj97@gmail.com">Email</a>
          <a href="https://github.com/priyaabhi-97" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/priya-gj-0a8a2537a" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>

        <p>© 2026 Priyanka GJ. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;

