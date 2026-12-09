import React from "react";
import { Link, useLocation } from "react-router-dom";
import { PROFILE } from "../data.js";

const LINKS = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const { pathname } = useLocation();
  const [active, setActive] = React.useState(null);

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
        <Link to="/" className="brand"><span className="brand-mark">GG</span>{PROFILE.name}</Link>
        <nav className="nav" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.id} to={`/#${l.id}`} className={active === l.id ? "active" : ""}>{l.label}</Link>
          ))}
          <a className="btn btn--primary btn--sm nav-cta" href={PROFILE.resume} download>Resume</a>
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
