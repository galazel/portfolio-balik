import React from "react";

const LABELS = { ongoing: "Ongoing", finished: "Finished", learning: "Learning project" };

/** Project status pill. Shape and text carry the meaning, not colour alone. */
export function StatusBadge({ status }) {
  if (!LABELS[status]) return null;
  return <span className={`status status--${status}`}>{LABELS[status]}</span>;
}
