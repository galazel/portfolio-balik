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

const CORE_STACK = ["Java", "Spring Boot", "React", "TypeScript", "Python", "FastAPI", "LangGraph", "PostgreSQL", "AWS", "Docker"];

function Hero() {
  const total = PROJECTS.length + OTHER_PROJECTS.length;
  const building = PROJECTS.find((p) => p.slug === "gabai");
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-status"><span className="status-dot" aria-hidden="true" />Open to full-stack and AI engineering roles</span>
          <p className="hero-role">{PROFILE.role}</p>
          <h1>{PROFILE.name}</h1>
          <p className="hero-lede">
            I build complete products, from <strong>secure Spring Boot and FastAPI backends</strong> to{" "}
            <strong>LangGraph AI pipelines</strong> and the React interfaces people actually use.
          </p>
          <div className="hero-actions">
            <a className="btn btn--primary" href="#projects">View projects <span aria-hidden="true">→</span></a>
            <a className="btn btn--outline" href={PROFILE.resume} download>Download resume</a>
            <a className="btn btn--outline btn--icon" href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <img src="/tech/svg/github.svg" alt="" width="18" height="18" />
            </a>
            <a className="btn btn--outline btn--icon" href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
            </a>
          </div>

          <div className="hero-stack">
            <span className="hero-stack-label">Core stack</span>
            <div className="hero-stack-icons">{CORE_STACK.map((t) => <TechIcon key={t} name={t} />)}</div>
          </div>

          <dl className="hero-facts">
            <div><dt>Projects built</dt><dd>{total}</dd></div>
            <div><dt>AI products shipped</dt><dd>3</dd></div>
            <div><dt>IT quiz podiums, 1 win</dt><dd>2</dd></div>
          </dl>
        </div>

        <div className="hero-portrait">
          <img className="portrait" src="/img/glyzel.jpg" alt={`Portrait of ${PROFILE.name}`} />
          <span className="hero-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
            {PROFILE.location}
          </span>
          {building && (
            <Link to={`/projects/${building.slug}`} className="hero-building">
              <span className="hero-building-label"><span className="pulse-dot" aria-hidden="true" />Currently building</span>
              <strong>{building.title}</strong>
              <span>{building.tagline}</span>
            </Link>
          )}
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
