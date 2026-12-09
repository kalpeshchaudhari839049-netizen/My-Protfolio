import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Database,
  Download,
  Github,
  GraduationCap,
  Mail,
  Menu,
  X,
  Code2,
  ExternalLink,
} from "lucide-react";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Contact", "contact"],
] as const;

const skillGroups = [
  { title: "Programming", items: ["Java", "Python", "JavaScript", "SQL"] },
  { title: "Web Development", items: ["HTML", "CSS", "React.js", "Bootstrap", "Streamlit", "REST API"] },
  { title: "Data Analytics", items: ["NumPy", "Pandas", "Matplotlib", "Power BI", "Excel", "Data Visualization"] },
  { title: "Database", items: ["MySQL", "Oracle", "DBMS"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel"] },
  { title: "Soft Skills", items: ["Problem Solving", "Analytical Thinking", "Teamwork", "Communication"] },
];

const projects = [
  {
    title: "Smart Physical Training Application",
    image: "/images/smart-training.webp",
    url: "https://fitnees-app-semester-project-6t3ttzlna4dmxkrjvviqre.streamlit.app/",
    description: "A smart physical training application that collects fitness information and provides personalized workout recommendations.",
    technologies: ["Streamlit", "Database", "Python"],
    status: "Database Connected",
  },
  {
    title: "Scan Packet",
    image: "/images/scan-packet.webp",
    url: "https://scan-packet.vercel.app/",
    description: "A package declaration scanning application for browser-based OCR, label text review and AI compliance workflows.",
    technologies: ["OCR", "Web App", "AI Compliance"],
    status: "Frontend Application",
  },
  {
    title: "Grantly",
    image: "/images/grantly.webp",
    url: "https://grantly-ten-mauve.vercel.app/",
    description: "A student scholarship frontend for discovering opportunities, exploring eligibility and interacting with a scholarship interface.",
    technologies: ["Frontend", "Scholarships", "UI/UX"],
    status: "Frontend Only",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="Go to home">
          <span className="brand-mark">KC</span>
          <span>Kalpesh</span>
        </a>
        <div className="nav-links desktop-nav">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact">Let&apos;s Talk</a>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Toggle navigation menu">
            <Menu className="menu-open" size={22} />
            <X className="menu-close" size={22} />
          </summary>
          <div className="nav-links">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
            <a className="nav-contact" href="#contact">Let&apos;s Talk</a>
          </div>
        </details>
      </nav>

      <section className="hero" id="home">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Available for opportunities</p>
            <h1>Hi, I&apos;m <strong>Kalpesh</strong><br />Chaudhari.</h1>
            <p className="hero-subtitle">B.Tech Data Science Student</p>
            <p className="hero-description">
              Building practical applications across data science, artificial intelligence and full-stack development.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View Projects <ArrowDown size={17} /></a>
              <a className="button button-secondary" href="/resume.pdf" download><Download size={17} /> Download Resume</a>
            </div>
            <div className="social-row">
              <a href="https://github.com/kalpeshchaudhari839049-netizen" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="mailto:kalpeshchaudhari839049@gmail.com" aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-ring">
          <Image
           src="/images/profile.webp"
           alt="Kalpesh Chaudhari"
           width={900}
           height={900}
           sizes="(max-width: 760px) 270px, (max-width: 980px) 300px, 390px"
           priority
           className="rounded-full object-cover"
          />
            </div>
            <div className="floating-tag tag-one"><Code2 size={16} /> Developer</div>
            <div className="floating-tag tag-two"><Database size={16} /> Data Science</div>
          </div>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><ArrowDown size={18} /></a>
      </section>

      <section className="section" id="about">
        <div className="section-heading">
          <p className="section-kicker">01 / About</p>
          <h2>Curiosity-driven.<br /><span>Solution-focused.</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <p>
              I am a B.Tech Computer Science (Data Science) student at R. C. Patel Institute of Technology, Shirpur.
              I enjoy turning ideas into practical software and exploring how data, AI and modern web technologies
              can solve real problems.
            </p>
          </div>
          <div className="about-facts">
            <div><span>Current focus</span><strong>Data Science & AI</strong></div>
            <div><span>Location</span><strong>Shirpur, Maharashtra</strong></div>
            <div><span>Core strength</span><strong>Problem solving</strong></div>
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="section-kicker">02 / Skills</p>
          <h2>Tools I use to<br /><span>build and analyze.</span></h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="chips">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="section-kicker">03 / Projects</p>
          <h2>Selected work.<br /><span>Real applications.</span></h2>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <a className="project-image" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} in a new tab`}>
                <Image src={project.image} alt={`${project.title} application screenshot`} fill sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 980px) calc(50vw - 40px), 350px" />
                <span className="project-open"><ExternalLink size={18} /></span>
              </a>
              <div className="project-content">
                <div className="project-topline">
                  <span>0{index + 1}</span>
                  <span className="status">{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="chips compact">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section split-section" id="experience">
        <div className="section-heading">
          <p className="section-kicker">04 / Experience</p>
          <h2>Growing through<br /><span>practical work.</span></h2>
        </div>
        <div className="timeline">
          <article className="timeline-card">
            <span className="timeline-dot" />
            <p>Project & Learning Experience</p>
            <h3>Application Development</h3>
            <p>Building and improving web applications, data-focused projects and practical software solutions.</p>
          </article>
        </div>
      </section>

      <section className="section split-section" id="education">
        <div className="section-heading">
          <p className="section-kicker">05 / Education</p>
          <h2>Academic<br /><span>foundation.</span></h2>
        </div>
        <div className="education-card">
          <div className="education-icon"><GraduationCap size={28} /></div>
          <div>
            <span>2025 — Present</span>
            <h3>B.Tech — Computer Science (Data Science)</h3>
            <p>R. C. Patel Institute of Technology, Shirpur</p>
          </div>
        </div>
      </section>

      <section className="section" id="achievements">
        <div className="section-heading">
          <p className="section-kicker">06 / Learning & Activities</p>
          <h2>Continuous<br /><span>development.</span></h2>
        </div>
        <div className="achievement-grid">
          <article><span>01</span><p>Python Programming and Data Structures — CodeChef practice and learning.</p></article>
          <article><span>02</span><p>Java OOP and practical programming using Eclipse.</p></article>
          <article><span>03</span><p>Participation in coding competitions and technical project activities.</p></article>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-card">
          <p className="section-kicker">07 / Contact</p>
          <h2>Let&apos;s build something<br /><span>meaningful.</span></h2>
          <p>I am open to internships, entry-level opportunities and project collaborations.</p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:kalpeshchaudhari839049@gmail.com"><Mail size={17} /> Email Me</a>
            <a className="button button-secondary" href="https://github.com/kalpeshchaudhari839049-netizen" target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub</a>
          </div>
        </div>
      </section>

      <footer>
        <a className="brand" href="#home"><span className="brand-mark">KC</span><span>Kalpesh</span></a>
        <p>© {new Date().getFullYear()} Kalpesh Vilas Chaudhari</p>
        <a href="#home" aria-label="Back to top"><ArrowUpRight size={18} /></a>
      </footer>
    </main>
  );
}
