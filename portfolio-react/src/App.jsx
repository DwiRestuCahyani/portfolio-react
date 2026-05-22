function App() {
  return (
    <div className="container">
      
      <nav className="navbar">
        <h1 className="logo">Dwi Portfolio</h1>

        <ul className="nav-links">
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero">
        <h2>Hello, I'm Dwi 👋</h2>

        <p>
          Informatics student who loves technology, design,
          and web development.
        </p>

        <button>View Projects</button>
      </section>
            <section className="about">
        <h2>About Me</h2>

        <p>
          I am an Informatics student passionate about web
          development, technology, UI/UX design, and creative
          digital innovation.
        </p>
      </section>

      <section className="skills">
        <h2>Skills</h2>

        <div className="skill-container">

          <div className="skill-card">
            HTML
          </div>

          <div className="skill-card">
            CSS
          </div>

          <div className="skill-card">
            JavaScript
          </div>

          <div className="skill-card">
            React
          </div>

          <div className="skill-card">
            C++
          </div>

        </div>
      </section>

            <section className="projects">
        <h2>Projects</h2>

        <div className="project-container">

          <div className="project-card">
            <h3>Portfolio Website</h3>

            <p>
              Modern portfolio website built with React and CSS.
            </p>

            <button>View Project</button>
          </div>

          <div className="project-card">
            <h3>Calculator App</h3>

            <p>
              Simple calculator application using JavaScript.
            </p>

            <button>View Project</button>
          </div>

        </div>
      </section>

    </div>
  )
}

export default App