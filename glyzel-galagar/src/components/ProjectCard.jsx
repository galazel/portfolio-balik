import React from "react";
import { Link } from "react-router-dom";
import { Cover } from "./Frames.jsx";
import { TechRow } from "./TechIcon.jsx";
import { StatusBadge } from "./StatusBadge.jsx";
import { yearOf } from "../data.js";

export function ProjectCard({ project, eager }) {
  const { slug, title, category, tagline, tech, createdAt, gallery, status } = project;
  return (
    <Link to={`/projects/${slug}`} className="project-card reveal" aria-label={`${title}: view project`}>
      <div className="project-media">
        <Cover project={project} eager={eager} />
        <StatusBadge status={status} />
      </div>
      <div className="project-body">
        <div className="project-meta">
          <span className="tag">{category}</span>
          <span className="eyebrow">{yearOf(createdAt)}</span>
          {gallery.length > 0 && <span className="eyebrow">· {gallery.length} screens</span>}
        </div>
        <h3>{title}</h3>
        <p>{tagline}</p>
        <div className="project-foot">
          <TechRow tech={tech} max={5} />
          <span className="view-link">View project <span aria-hidden="true">→</span></span>
        </div>
      </div>
    </Link>
  );
}
