import "./App.css";

function App() {
  const projects = [
    {
      title: "3ColorProject",
      description:
        "An experimental greedy heuristic for graph 3-coloring using a custom Matrix Sorting Machine priority structure, with benchmarking and graph visualization.",
      tech: ["C++", "Graph Theory", "Algorithms", "Heuristics"],
      link: "https://github.com/DialoSall/3ColorProject",
    },
    {
      title: "CORE Language Interpreter",
      description:
        "A Python interpreter for a custom programming language featuring lexical analysis, recursive-descent parsing, semantic validation, scoped memory, object references, control flow, and runtime error handling.",
      tech: ["Python", "Interpreters", "Parsing", "Memory Management"],
      link: "https://github.com/DialoSall/core-language-interpreter",
    },
    {
      title: "3Color-Simulator",
      description:
        "An interactive graph-coloring game featuring progressive puzzle levels, persistent level unlocking, real-time conflict detection, and customizable random graphs with force-directed layouts.",
      tech: ["React", "JavaScript", "Graph Theory", "SVG", "Vercel"],
      link: "https://3color.vercel.app/",
    },
    {
      title: "RA Assist iOS App",
      description:
        "An in-progress iOS app designed to help Resident Advisors manage duty shifts, incident timestamps, resources, resident notes, and staff communication. The repository is private as this is a two-person project, but it can be shared upon request.",
      tech: ["Swift", "SwiftUI", "Xcode", "Mobile Development"],
      link: null,
    },
  ];

  return (
    <main>
      <nav className="nav">
        <a href="#top" className="logo">
          Dialo Sall
        </a>

        <div className="navLinks">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#boxing">Boxing</a>
          <a href="/CSE Resume.pdf" target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="heroContent">
          <div className="heroTextBlock">
            <p className="eyebrow">Computer Science & Engineering</p>

            <h1>I'm Dialo Sall</h1>

            <p className="heroText">
              A CSE student at The Ohio State University focused
              on algorithms, graph theory, theoretical computer science, and
              practical software engineering.
            </p>

            <div className="buttonGroup">
              <a href="#projects" className="button primary">
                View Projects
              </a>

              <a
                href="/CSE Resume.pdf"
                className="button secondary"
                target="_blank"
                rel="noreferrer"
              >
                Resume
              </a>

              <a
                href="https://github.com/DialoSall"
                className="button secondary"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/dialo-sall-6504292a5"
                className="button secondary"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="profileCard">
            <img src="/headShot.jpeg" alt="Dialo Sall" />
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="sectionInner">
          <p className="eyebrow">Selected Work</p>
          <h2>Featured Projects</h2>

          <div className="projectGrid">
            {projects.map((project) => (
              <article className="projectCard" key={project.title}>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div>
                  <div className="tags">
                    {project.tech.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      className="projectLink"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Project →
                    </a>
                  ) : (
                    <span className="projectLink">
                      Private repo available upon request
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="splitSection">
        <div className="splitText">
          <p className="eyebrow">About Me</p>
          <h2>A love for theory and programming.</h2>

          <p>
            I've grown to have a heavy interest in the connection between abstract problems
            and real implementation. My current interests include algorithms, NP-complete problems,
            software engineering, optimization, systems design, and object-oriented programming.
          </p>

          <p>
            Outside of technical work, I’m also a Resident Advisor and boxer at
            Ohio State. Those experiences have shaped how I approach discipline,
            communication, pressure, and leadership.
          </p>
        </div>

        <div className="aboutPanel">
          <h3>Current Focus</h3>
          <ul>
            <li>Graph algorithms and heuristic design</li>
            <li>Software engineering projects</li>
            <li>Research opportunities in theory and algorithms</li>
            <li>App Development</li>
            <li>Building a strong portfolio</li>
          </ul>
        </div>
      </section>

      <section id="skills" className="skillsSection">
        <div className="skillsInner">
          <p className="eyebrow">Skills</p>
          <h2>Technical areas I’m building around.</h2>

          <div className="skillsGrid">
            <div className="skillCard">
              <h3>Languages</h3>
              <p>C++, Java, Python, JavaScript, Swift, Ruby</p>
            </div>

            <div className="skillCard">
              <h3>Core Interests</h3>
              <p>Algorithms, graph theory, theoretical CS, object-oriented design</p>
            </div>

            <div className="skillCard">
              <h3>Tools</h3>
              <p>Git, GitHub, VS Code, Xcode, macOS, Linux basics</p>
            </div>
          </div>
        </div>
      </section>

      <section id="boxing" className="boxingSection">
        <div className="boxingContent">
          <div className="boxingHero">
            <img
              className="boxingHeroImg"
              src="/boxing.jpeg"
              alt="Boxing match"
            />

            <div className="boxingOverlay centeredOverlay">
              <p className="eyebrow lightEyebrow">Outside the Code</p>
              <h2>Boxing, Discipline, and Growth.</h2>
              <p>
                Boxing is one of the ways I train focus, discipline, and
                resilience. It has shaped how I approach pressure, consistency,
                and goal to improve everyday.
              </p>
            </div>
          </div>

          <div className="boxingPair">
            <article className="boxingSmallCard">
              <div className="boxingImageWrap darkCardImage">
                <img
                  className="boxingPrepImg"
                  src="/handWrap.jpeg"
                  alt="Preparing for boxing"
                />
              </div>

              <div className="boxingCardText">
                <h3>Preparation</h3>
                <p>
                  A lot of progress happens before a fight. Boxing has
                  taught me to value preparation, patience, and attention to
                  detail.
                </p>
              </div>
            </article>

            <article className="boxingSmallCard">
              <div className="boxingImageWrap lightCardImage">
                <img
                  className="boxingRingImg"
                  src="/fullBody.jpeg"
                  alt="In the ring"
                />
              </div>

              <div className="boxingCardText">
                <h3>Composure</h3>
                <p>
                  Whether it's in the ring or in computer science work, staying composed
                  under pressure is one of the most important skills I continue
                  to improve upon.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="contactSection">
        <div className="contactInner">
          <p className="eyebrow">Contact</p>
          <h2>Let’s connect.</h2>

          <p>
            I’m interested in software engineering, algorithms, research, and
            technically challenging projects.
          </p>

          <div className="buttonGroup">
            <a
              href="https://www.linkedin.com/in/dialo-sall-6504292a5"
              className="button primary"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/DialoSall"
              className="button secondary"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;