import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { PROJECTS, OTHER_PROJECTS, formatDate, formatDateTime } from "../data.js";
import { TechIcon } from "../components/TechIcon.jsx";
import { BrowserFrame, PhoneFrame, DiagramFrame } from "../components/Frames.jsx";
import { useReveal } from "../components/Layout.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { STACK_USAGE } from "../stackUsage.js";

// Consecutive phone screenshots sit side by side; everything else gets its own row.
function groupGallery(items) {
  const groups = [];
  for (const it of items) {
    const last = groups[groups.length - 1];
    if (it.kind === "mobile" && last?.kind === "mobile-group") last.items.push(it);
    else if (it.kind === "mobile") groups.push({ kind: "mobile-group", items: [it] });
    else groups.push(it);
  }
  return groups;
}

function Caption({ shot }) {
  return <figcaption><strong>{shot.title}.</strong> {shot.caption}</figcaption>;
}

function Shot({ shot, title }) {
  const alt = `${title}: ${shot.title}`;
  if (shot.kind === "web") {
    return <figure className="shot reveal"><div className="shot-stage"><BrowserFrame src={shot.src} alt={alt} /></div><Caption shot={shot} /></figure>;
  }
  if (shot.kind === "diagram") {
    return <figure className="shot reveal"><DiagramFrame src={shot.src} alt={alt} /><Caption shot={shot} /></figure>;
  }
  if (shot.kind === "mobile-wide") {
    return <figure className="shot reveal"><div className="shot-stage shot-stage--wide-phone"><PhoneFrame src={shot.src} alt={alt} /></div><Caption shot={shot} /></figure>;
  }
  return null;
}

// Shots with a `role` are shown under one heading per role, in order of first appearance.
function Gallery({ project }) {
  const roles = [...new Set(project.gallery.map((s) => s.role).filter(Boolean))];
  if (roles.length === 0) return <ShotList project={project} items={project.gallery} />;
  return (
    <div className="role-galleries">
      {roles.map((r) => (
        <div key={r} className="role-gallery">
          <h3 className="role-heading">{r}</h3>
          <ShotList project={project} items={project.gallery.filter((s) => s.role === r)} />
        </div>
      ))}
    </div>
  );
}

function ShotList({ project, items }) {
  const groups = groupGallery(items);
  return (
    <div className="gallery">
      {groups.map((g, i) =>
        g.kind === "mobile-group" ? (
          <div key={i} className="phone-row">
            {g.items.map((s) => (
              <figure key={s.src} className="shot reveal">
                <div className="shot-stage"><PhoneFrame src={s.src} alt={`${project.title}: ${s.title}`} /></div>
                <Caption shot={s} />
              </figure>
            ))}
          </div>
        ) : (
          <Shot key={g.src} shot={g} title={project.title} />
        )
      )}
    </div>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  // Prev/next stay within the list the project belongs to (key projects or "More on GitHub").
  const list = PROJECTS.some((p) => p.slug === slug) ? PROJECTS : OTHER_PROJECTS;
  const i = list.findIndex((p) => p.slug === slug);
  useReveal([slug]);
  if (i === -1) return <Navigate to="/" replace />;

  const p = list[i];
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];

  return (
    <main className="container">
      <div className="detail-hero">
        <Link to="/#projects" className="btn btn--ghost"><span aria-hidden="true">←</span> All projects</Link>
        <div style={{ marginTop: "var(--space-6)" }} className="project-meta">
          <StatusBadge status={p.status} />
          <span className="tag">{p.category}</span>
          <span className="eyebrow">Created {formatDate(p.createdAt)}</span>
        </div>
        <h1>{p.title}</h1>
        <p className="detail-lede">{p.tagline}</p>
        <div className="hero-actions">
          {p.live && <a className="btn btn--primary" href={p.live} target="_blank" rel="noreferrer">Live site <span aria-hidden="true">↗</span></a>}
          <a className={`btn ${p.live ? "btn--outline" : "btn--primary"}`} href={p.repo} target="_blank" rel="noreferrer">
            <img src="/tech/svg/github.svg" alt="" width="16" height="16" style={p.live ? undefined : { filter: "invert(1)" }} />View on GitHub
          </a>
        </div>
      </div>

      <div className="detail-grid">
        <div>
          {p.purpose && (
            <aside className="purpose-note reveal">
              <strong>Learning project.</strong> {p.purpose}
            </aside>
          )}

          <section className="detail-section reveal">
            <h2>Overview</h2>
            <div className="prose">{p.description.map((d) => <p key={d.slice(0, 24)}>{d}</p>)}</div>
          </section>

          <section className="detail-section reveal">
            <h2>The problem</h2>
            <div className="prose"><p>{p.problem}</p></div>
          </section>

          <section className="detail-section reveal">
            <h2>The solution</h2>
            <div className="prose"><p>{p.solution}</p></div>
          </section>

          <section className="detail-section reveal">
            <h2>Key features</h2>
            <ul className="feature-list">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>

          {p.gallery.length > 0 && (
            <section className="detail-section">
              <h2>Screenshots</h2>
              <Gallery project={p} />
            </section>
          )}

          {STACK_USAGE[p.slug] && (
            <section className="detail-section reveal">
              <h2>How the stack is used</h2>
              <p className="stack-usage-intro">Where each tool appears in {p.title}, and why I chose it.</p>
              <ul className="stack-usage">
                {p.tech.filter((t) => STACK_USAGE[p.slug][t]).map((t) => {
                  const u = STACK_USAGE[p.slug][t];
                  return (
                    <li key={t} className="stack-usage-item">
                      <div className="stack-usage-name"><TechIcon name={t} /><strong>{t}</strong>{u.planned && <span className="tag stack-planned">Planned</span>}</div>
                      <dl>
                        <div><dt>Where</dt><dd>{u.where}</dd></div>
                        <div><dt>Why</dt><dd>{u.why}</dd></div>
                      </dl>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>

        <aside className="aside-card">
          <dl>
            <div><dt>Status</dt><dd><StatusBadge status={p.status} /></dd></div>
            <div><dt>Created</dt><dd>{formatDate(p.createdAt)}<small>{formatDateTime(p.createdAt)}</small></dd></div>
            <div><dt>Last updated</dt><dd>{formatDate(p.updatedAt)}<small>{formatDateTime(p.updatedAt)}</small></dd></div>
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            <div>
              <dt>Tech stack</dt>
              <dd>
                <ul className="stack-list" style={{ listStyle: "none", padding: 0, margin: "6px 0 0" }}>
                  {p.tech.map((t) => <li key={t}><TechIcon name={t} />{t}</li>)}
                </ul>
              </dd>
            </div>
            <div>
              <dt>Links</dt>
              <dd style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {p.live && <a href={p.live} target="_blank" rel="noreferrer">{p.live.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗</a>}
                <a href={p.repo} target="_blank" rel="noreferrer">{p.repo.replace("https://", "")} ↗</a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <nav className="pager" aria-label="Other projects">
        <Link to={`/projects/${prev.slug}`} className="btn btn--outline"><span aria-hidden="true">←</span> {prev.title}</Link>
        <Link to={`/projects/${next.slug}`} className="btn btn--outline">{next.title} <span aria-hidden="true">→</span></Link>
      </nav>
      <div style={{ height: "var(--space-8)" }} />
    </main>
  );
}
