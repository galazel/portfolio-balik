import React from "react";
import { Link, useLocation } from "react-router-dom";
import { PROFILE } from "../data.js";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const { pathname } = useLocation();
  const [active, setActive] = React.useState(null);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => setOpen(false), [pathname]);

  React.useEffect(() => {
    if (pathname !== "/") { setActive(null); return; }
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="brand"><img className="brand-logo" src="/icon-512.png" alt="" width="40" height="40" />{PROFILE.name}</Link>
        <nav className="nav" aria-label="Main">
          <div id="nav-links" className={`nav-links${open ? " is-open" : ""}`}>
            {LINKS.map((l) => (
              <Link key={l.id} to={`/#${l.id}`} className={active === l.id ? "active" : ""} onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
          </div>
          <a className="btn btn--primary btn--sm nav-cta" href={PROFILE.resume} download>Resume</a>
          <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-links" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <span>© {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location}.</span>
        <span><a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a> · <a href={`mailto:${PROFILE.email}`}>Email</a></span>
      </div>
    </footer>
  );
}

/** Adds .is-in to .reveal elements as they scroll into view. */
export function useReveal(deps = []) {
  React.useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.is-in)");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
