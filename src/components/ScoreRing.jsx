import React from "react";

const getColor = (score) => {
  if (score >= 80) return "#4ade80";
  if (score >= 60) return "#fbbf24";
  return "#f87171";
};

export default function ScoreRing({ score }) {
  const r = 40;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = getColor(score);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <svg width="100" height="100" viewBox="0 0 100 100" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={r} fill="none"
          stroke={color} strokeWidth="8"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
        <text
          x="50" y="50"
          textAnchor="middle" dominantBaseline="middle"
          fill={color}
          fontSize="22" fontWeight="700"
          fontFamily="'Syne', sans-serif"
          style={{ transform: "rotate(90deg)", transformOrigin: "50px 50px" }}
        >
          {score}
        </text>
      </svg>
      <span style={{ fontSize: 12, color: "var(--text2)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
        Overall Score
      </span>
    </div>
  );
}