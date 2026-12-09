import React from "react";

// Every frame shows the whole image at its natural aspect ratio — nothing is cropped.

export function BrowserFrame({ src, alt, eager }) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true"><i /><i /><i /></div>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} />
    </div>
  );
}

export function PhoneFrame({ src, alt, eager }) {
  return (
    <div className="phone">
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} />
    </div>
  );
}

export function DiagramFrame({ src, alt }) {
  return (
    <div className="diagram">
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

/** Drawn stand-in for projects that have no screenshots yet (eBoto). */
export function DesktopPlaceholder({ title, app = {} }) {
  const { name = "eBoto", nav = ["Dashboard", "Elections", "Candidates", "Results"], heading = "Live results · President", rows = ["Voters", "Votes cast", "Turnout"] } = app;
  const bar = { height: 8, borderRadius: 4, background: "var(--stone-200)" };
  return (
    <div className="ph-window" role="img" aria-label={`${title} desktop application`}>
      <div className="browser-bar" aria-hidden="true"><i /><i /><i /></div>
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", minHeight: 210 }}>
        <div style={{ background: "var(--ink-900)", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ color: "#fff", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, letterSpacing: "-0.01em" }}>{name}</span>
          {nav.map((t, i) => (
            <span key={t} style={{ fontSize: 11, color: i === 3 ? "#fff" : "var(--ink-400)" }}>{t}</span>
          ))}
        </div>
        <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-heading)" }}>{heading}</span>
          {[78, 54, 31].map((w, i) => (
            <div key={w} style={{ display: "grid", gridTemplateColumns: "70px 1fr 28px", alignItems: "center", gap: 8 }}>
              <span style={{ ...bar, width: 60 - i * 8 }} />
              <span style={{ height: 14, borderRadius: 3, background: i === 0 ? "var(--blue-700)" : "var(--stone-300)", width: `${w}%` }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text-muted)" }}>{w}%</span>
            </div>
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginTop: 6 }}>
            {rows.map((t) => (
              <div key={t} style={{ border: "1px solid var(--border-subtle)", borderRadius: 6, padding: 8 }}>
                <span style={{ ...bar, display: "block", width: "60%", marginBottom: 6, background: "var(--stone-300)" }} />
                <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Card cover: one browser frame, or 2–3 phones side by side. */
export function Cover({ project, eager }) {
  const { cover, title } = project;
  if (cover.kind === "web") return <BrowserFrame src={cover.src} alt={`${title} screenshot`} eager={eager} />;
  if (cover.kind === "mobile") {
    return (
      <div className="phones">
        {cover.srcs.map((s, i) => <PhoneFrame key={s} src={s} alt={`${title} app screen ${i + 1}`} eager={eager} />)}
      </div>
    );
  }
  return <DesktopPlaceholder title={title} app={cover.app} />;
}
