import React from "react";
import { useLocation, Link } from "react-router-dom";
import { PROFILE, PROJECTS, OTHER_PROJECTS, SKILLS, EDUCATION, AWARDS, yearOf } from "../data.js";
import { ProjectCard } from "../components/ProjectCard.jsx";
import { TechIcon, TechRow } from "../components/TechIcon.jsx";
import { useReveal } from "../components/Layout.jsx";
import GitHubStats from "../components/GitHubStats.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { techIcon } from "../techIcons.js";

function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="status"><span className="status-dot" />Open to full-stack and AI engineering roles</span>
          <h1>{PROFILE.name}</h1>
          <p className="hero-lede">
            Full-stack developer and AI engineer in {PROFILE.location}. I build complete products: secure APIs,
            data models, AI pipelines and the interfaces people actually use.
          </p>
          <div className="hero-actions">
            <a className="btn btn--primary" href="#projects">View projects <span aria-hidden="true">→</span></a>
            <a className="btn btn--outline" href={PROFILE.resume} download>Download resume</a>
            <a className="btn btn--outline" href={PROFILE.github} target="_blank" rel="noreferrer">
              <img src="/tech/svg/github.svg" alt="" width="16" height="16" />GitHub
            </a>
          </div>
          <div className="hero-facts">
            <div><div className="fact-value">{PROJECTS.length + OTHER_PROJECTS.length}</div><div className="fact-label">Projects built</div></div>
            <div><div className="fact-value">3</div><div className="fact-label">AI products shipped</div></div>
            <div><div className="fact-value">2</div><div className="fact-label">IT quiz podiums</div></div>
          </div>
        </div>
        <div className="hero-portrait">
          <img className="portrait" src="/img/glyzel.jpg" alt={`Portrait of ${PROFILE.name}`} />
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead eyebrow="Selected work" title="Projects">
          Open a project to see the problem it solves, how it works, the stack and full screenshots.
        </SectionHead>
        <div className="project-grid">
          {PROJECTS.map((p, i) => <ProjectCard key={p.slug} project={p} eager={i < 2} />)}
        </div>

        <div className="other-list">
          <h3>More on GitHub</h3>
          <p className="other-intro">
            Smaller builds and learning projects. Many of these were made to learn a specific technology
            or concept hands-on, so they focus on that idea rather than being complete products.
          </p>
          {OTHER_PROJECTS.map((p) => (
            <Link key={p.slug} className="other-row" to={`/projects/${p.slug}`}>
              <span className="other-year">{yearOf(p.createdAt)}</span>
              <span>
                <span className="other-title">{p.title} <span aria-hidden="true">→</span> <StatusBadge status={p.status} /></span>
                <span className="other-tagline" style={{ display: "block" }}>{p.tagline}</span>
              </span>
              <TechRow tech={p.tech} max={4} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const FOCUS = [
  {
    title: "AI engineering",
    body: "LangChain and LangGraph agent workflows, retrieval-augmented generation over Qdrant and pgvector, LLM tool calling and learning analytics.",
  },
  {
    title: "Full-stack products",
    body: "Spring Boot and FastAPI services, PostgreSQL data models and React front ends, from authentication to deployment.",
  },
  {
    title: "Mobile & hardware",
    body: "Kotlin and Jetpack Compose apps that talk to devices, maps and live location, built for real people in the field.",
  },
];

const ABOUT_FACTS = [
  ["Studying", "BS Information Technology, UCLM · 2027"],
  ["Based in", "Lapu-Lapu City, Cebu"],
  ["Scholar", "OWWA EDSP, since 2023"],
  ["Looking for", "Internship in full-stack or AI engineering"],
];

function SkillChip({ name }) {
  const { src } = techIcon(name);
  return (
    <li className="skill-chip">
      {src && <img src={src} alt="" loading="lazy" />}
      {name}
    </li>
  );
}

function About() {
  return (
    <section id="about" className="section section--sunken">
      <div className="container">
        <div className="about-top">
          <div>
            <SectionHead eyebrow="About" title="Building end-to-end, with a founder's mindset" />
            <div className="prose reveal">
              <p>
                I take ideas from a blank page to a working product and own every layer along the way:
                architecture, backend services, data, cloud deployment and the front end.
              </p>
              <p>
                Most of my recent work is AI-heavy, wrapped in products that real users can rely on.
                I'm working toward starting a company of my own.
              </p>
            </div>
          </div>
          <dl className="about-facts reveal">
            {ABOUT_FACTS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>

        <div className="focus-grid">
          {FOCUS.map((f, i) => (
            <article key={f.title} className="focus-card reveal">
              <span className="focus-num">0{i + 1}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          ))}
        </div>

        <div className="skills-table reveal">
          <h3 className="skills-title">Tools I use</h3>
          {SKILLS.map((g) => (
            <div key={g.group} className="skills-row">
              <span className="skills-group">{g.group}</span>
              <ul className="skills-list">{g.items.map((t) => <SkillChip key={t} name={t} />)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline({ items }) {
  return (
    <div className="timeline reveal">
      {items.map((e) => (
        <div key={e.title} className="timeline-item">
          <span className="timeline-date">{e.date}</span>
          <div>
            <div className="timeline-title">{e.title}</div>
            <div className="timeline-org">{e.org}</div>
            {e.tag && <span className="tag timeline-tag">{e.tag}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

function GitHubActivity() {
  return (
    <section id="github" className="section section--sunken">
      <div className="container">
        <SectionHead eyebrow="GitHub" title="Activity and languages">
          What I commit to and the languages I build with most, from my public GitHub.
        </SectionHead>
        <GitHubStats />
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container two-col">
        <div>
          <SectionHead eyebrow="Education" title="Education" />
          <Timeline items={EDUCATION} />
        </div>
        <div>
          <SectionHead eyebrow="Recognition" title="Achievements" />
          <Timeline items={AWARDS} />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = React.useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section section--sunken">
      <div className="container two-col">
        <div>
          <SectionHead eyebrow="Contact" title="Let's work together">
            Hiring for a full-stack or AI role, or building something new? Send a message.
          </SectionHead>
          <dl className="contact-list reveal">
            <div><dt>Email</dt><dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></dd></div>
            <div><dt>GitHub</dt><dd><a href={PROFILE.github} target="_blank" rel="noreferrer">github.com/galazel</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/glyzel-galagar</a></dd></div>
            <div><dt>Based in</dt><dd>{PROFILE.location}</dd></div>
          </dl>
        </div>
        <form className="contact-card reveal" onSubmit={onSubmit}>
          <label className="field"><span>Name</span><input required value={form.name} onChange={set("name")} placeholder="Your name" /></label>
          <label className="field"><span>Email</span><input required type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" /></label>
          <label className="field"><span>Message</span><textarea required rows={5} value={form.message} onChange={set("message")} placeholder="What are you building?" /></label>
          <button className="btn btn--primary btn--block" type="submit" style={{ marginTop: "var(--space-5)" }}>Send message</button>
        </form>
      </div>
    </section>
  );
}

export default function Home() {
  const { hash } = useLocation();
  useReveal([]);

  React.useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  }, [hash]);

  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <GitHubActivity />
      <Experience />
      <Contact />
    </main>
  );
}
