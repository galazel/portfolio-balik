import React from "react";
import { techIcon } from "../techIcons.js";

/** Square logo tile with a hover label. `withLabel` renders the name beside it. */
export function TechIcon({ name, withLabel = false }) {
  const { src, mono } = techIcon(name);
  const tile = (
    <span
      className="tech-icon"
      data-label={withLabel ? undefined : name}
      aria-label={withLabel ? undefined : name}
      role={withLabel ? undefined : "img"}
    >
      {src ? <img src={src} alt="" loading="lazy" /> : <span className="tech-mono">{mono}</span>}
    </span>
  );
  if (!withLabel) return tile;
  return <span className="chip">{tile}{name}</span>;
}

export function TechRow({ tech, max }) {
  const shown = max ? tech.slice(0, max) : tech;
  const rest = tech.length - shown.length;
  return (
    <span className="icon-row">
      {shown.map((t) => <TechIcon key={t} name={t} />)}
      {rest > 0 && (
        <span className="tech-icon" data-label={tech.slice(shown.length).join(", ")} aria-label={`and ${rest} more`} role="img">
          <span className="tech-mono">+{rest}</span>
        </span>
      )}
    </span>
  );
}
