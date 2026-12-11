
import './App.css';

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">
          Babitha<span>.</span>
        </h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HOME SECTION */}
      <section id="home" className="home">

        <div className="hero-content">
          <h3>Hello, I'm</h3>
          <h1>Babitha</h1>
          <h2>Full Stack Developer</h2>

          <p>
            I am passionate about creating modern, responsive
            and user-friendly web applications.
          </p>

          <a href="#contact" className="btn">
            Contact Me
          </a>
        </div>

        <div className="hero-image">
          <img
            src="/profile.jpeg"
            alt="Babitha Profile"
            className="profile-photo"
          />
        </div>

      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about">

        <h2>About Me</h2>

        <div className="about-content">

          <img
            src="/profile.jpeg"
            alt="Babitha"
            className="about-circle"
          />

          <div>
            <h3>Full Stack Developer</h3>

            <p>
              I am Babitha, an aspiring Full Stack Developer
              interested in web development and programming.
              I enjoy learning new technologies and building
              creative projects. I am passionate about improving
              my technical skills and developing useful applications.
            </p>
          </div>

        </div>

      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="skills">

        <h2>My Skills</h2>

        <div className="skills-container">

          <div className="skill-card">
            <i className="devicon-html5-plain colored"></i>
            <h3>HTML5</h3>
          </div>

          <div className="skill-card">
            <i className="devicon-css3-plain colored"></i>
            <h3>CSS3</h3>
          </div>

          <div className="skill-card">
            <i className="devicon-javascript-plain colored"></i>
            <h3>JavaScript</h3>
          </div>

          <div className="skill-card">
            <i className="devicon-react-original colored"></i>
            <h3>React JS</h3>
          </div>

          <div className="skill-card">
            <i className="devicon-python-plain colored"></i>
            <h3>Python</h3>
          </div>

          <div className="skill-card">
            <i className="devicon-java-plain colored"></i>
            <h3>Java</h3>
          </div>

          <div className="skill-card">
            <i className="devicon-mysql-plain colored"></i>
            <h3>MySQL</h3>
          </div>

          <div className="skill-card">
            <i className="devicon-github-original"></i>
            <h3>GitHub</h3>
          </div>

        </div>

      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="projects">

        <h2>My Projects</h2>

        <div className="project-container">

          {/* PROJECT 1 */}
          <div className="project-card">

            <div className="project-icon">🧵</div>

            <h3>E-Fabric Order System</h3>

            <p>
              An online fabric ordering system designed to
              manage fabric details, customer orders and
              order information in an organized way.
            </p>

            <div className="project-tech">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>

            <a href="#" className="project-btn">
              View Project
            </a>

          </div>

          {/* PROJECT 2 */}
          <div className="project-card">

            <div className="project-icon">📚</div>

            <h3>Library Management System</h3>

            <p>
              A library management application designed
              to manage book details, student records,
              book issuing and returning information.
            </p>

            <div className="project-tech">
              <span>Java</span>
              <span>MySQL</span>
            </div>

            <a href="#" className="project-btn">
              View Project
            </a>

          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact">

        <h2>Contact Me</h2>

        <p className="contact-subtitle">
          Let's connect and work together!
        </p>

        <div className="contact-container">

          <div className="contact-card">
            <i className="devicon-google-plain"></i>
            <h3>Email</h3>
            <a href="mailto:your-email@example.com">
              your-email@example.com
            </a>
          </div>

          <div className="contact-card">
            <i className="devicon-github-original"></i>
            <h3>GitHub</h3>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub
            </a>
          </div>

          <div className="contact-card">
            <i className="devicon-linkedin-plain"></i>
            <h3>LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/babitha-subramaniyan"
              target="_blank"
              rel="noreferrer"
            >
              Visit LinkedIn
            </a>
          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Babitha. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
