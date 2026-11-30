import { useEffect } from 'react';
import { FiArrowUpRight, FiChevronDown, FiCode, FiCpu, FiDatabase, FiGithub, FiLinkedin, FiMail, FiTrendingUp } from 'react-icons/fi';
import portrait from './assets/priyanshu-studio-portrait.jpg';
import { earlierProjects, featuredProjects } from './projects';
import Contact from './component/Contact';

const github = 'https://github.com/priyanshu8346';
const linkedin = 'https://www.linkedin.com/in/priyanshu-agrawal-124312215/';
const resume = `${process.env.PUBLIC_URL}/priyanshu-agrawal-resume.pdf`;
const email = 'mailto:priyanshuagrawal419@gmail.com';

const skills = [
  { name: 'Front end', icon: FiCode, tools: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Redux Toolkit', 'HTML & CSS'] },
  { name: 'Back end & data', icon: FiDatabase, tools: ['Node.js', 'Fastify', 'Express', 'REST APIs', 'MongoDB', 'PostgreSQL', 'Redis'] },
  { name: 'Applied AI', icon: FiCpu, tools: ['RAG', 'LangChain', 'AI search', 'LLM output auditing'] },
  { name: 'Testing & operations', icon: FiTrendingUp, tools: ['Jest', 'GitHub Actions', 'Cloudflare', 'Render', 'Vercel', 'OpenTelemetry', 'PostHog', 'Grafana'] },
];

function ProfileLinks() {
  return (
    <div className="profile-links">
      <a href={github} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> GitHub</a>
      <a href={linkedin} target="_blank" rel="noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a>
      <a href={email}><FiMail aria-hidden="true" /> Email</a>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article id={project.id} className={`project-card project-card--${project.id}`} tabIndex={-1} aria-labelledby={`${project.id}-title`}>
      <div className="project-body">
        <header className="project-heading">
          <p className="eyebrow">{project.category}</p>
          <h3 id={`${project.id}-title`}>{project.name}</h3>
        </header>
        <p className="project-description">{project.description}</p>
        <a className="text-link project-live" href={project.url} target="_blank" rel="noreferrer" aria-label={`Live project for ${project.name}`}>
          View live project <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <p className="project-result">
        <strong>{project.result}</strong>
        <span>{project.resultContext}</span>
      </p>
    </article>
  );
}

function App() {
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label="Priyanshu Agrawal, home">PA</a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-resume" href={resume} target="_blank" rel="noreferrer">
            Résumé <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero-section" id="top" aria-labelledby="intro-title">
          <div className="hero-stage">
            <span className="hero-backdrop" aria-hidden="true">AGRAWAL</span>
            <img className="hero-portrait" src={portrait} width="1150" height="1051" alt="AI-generated studio portrait of Priyanshu Agrawal" fetchPriority="high" />
            <div className="hero-copy">
              <p className="hero-role">Full-stack engineer &amp; problem solver</p>
              <h1 id="intro-title">Priyanshu <span>Agrawal</span></h1>
              <p className="hero-description">I build enterprise web applications and learning tools for GATE aspirants.</p>
            </div>
            <div className="hero-work">
              <h2>Featured projects</h2>
              {featuredProjects.map((project) => (
                <a key={project.id} href={`#${project.id}`} className={`hero-project hero-project--${project.id}`}>
                  <span className="hero-project-copy">
                    <strong>{project.name}</strong>
                    <span>{project.highlight}</span>
                  </span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-title">
          <div className="container" id="portfolio">
            <div className="section-heading">
              <h2 id="work-title">Selected work</h2>
              <a className="text-link" href={github} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> More on GitHub <FiArrowUpRight aria-hidden="true" /></a>
            </div>
            <div className="project-list">
              {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
            <details className="earlier-work">
              <summary><span>Earlier projects <small>{earlierProjects.length} repositories</small></span><FiChevronDown aria-hidden="true" /></summary>
              <ul>
                {earlierProjects.map(({ name, repo }) => (
                  <li key={repo}><a href={`${github}/${repo}`} target="_blank" rel="noreferrer">{name} <FiArrowUpRight aria-hidden="true" /></a></li>
                ))}
              </ul>
            </details>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="container experience-layout" id="about">
            <div className="experience-intro">
              <h2 id="experience-title">Experience</h2>
              <a className="text-link" href={resume} target="_blank" rel="noreferrer">Full résumé <FiArrowUpRight aria-hidden="true" /></a>
              <div className="education">
                <h3>Education</h3>
                <p>B.Tech. in Electrical Engineering</p>
                <p>IIEST Shibpur · 2020–2024</p>
              </div>
            </div>
            <div className="experience-list">
              <article className="experience-entry">
                <header>
                  <div><h3>System Engineer</h3><p>Tata Consultancy Services</p></div>
                  <p className="entry-date">Aug 2024 – Present</p>
                </header>
                <ul>
                  <li>Helped migrate enterprise retail interfaces from SharePoint to React and TypeScript. Built 12 screens with dynamic forms and REST integrations.</li>
                  <li>Created reusable UI components, supported three production releases, handled 200+ defects, and mentored a junior engineer.</li>
                </ul>
              </article>
              <article className="experience-entry">
                <header>
                  <div><h3>Founder &amp; Full-Stack Engineer</h3><p>PYQGate</p></div>
                  <p className="entry-date">Apr 2026 – Present</p>
                </header>
                <ul>
                  <li>Own development and operations for a GATE preparation platform with 2,500+ registered users and 10,000+ monthly active users.</li>
                  <li>Built Chonu, a natural-language search and navigation assistant, and added LLM output auditing and application telemetry.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="container">
            <div className="section-heading"><h2 id="skills-title">Technical skills</h2></div>
            <div className="skills-grid">
              {skills.map(({ name, icon: Icon, tools }) => (
                <article className="skill-card" key={name}>
                  <Icon aria-hidden="true" />
                  <h3>{name}</h3>
                  <ul className="tech-list">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container contact-inner">
            <div>
              <h2 id="contact-title">Get in touch</h2>
              <p>Reach out about software engineering roles, collaborations, or my projects.</p>
              <ProfileLinks />
            </div>
            <Contact />
          </div>
        </section>
      </main>

      <footer className="container site-footer">
        <span>Priyanshu Agrawal</span>
        <a className="text-link" href="#top">Back to top <FiArrowUpRight aria-hidden="true" /></a>
      </footer>
    </>
  );
}

export default App;
