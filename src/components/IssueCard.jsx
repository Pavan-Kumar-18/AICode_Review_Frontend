import React, { useState } from "react";

const SEVERITY_COLORS = {
  critical: { bg: "rgba(255,77,77,0.1)", border: "rgba(255,77,77,0.3)", text: "#ff4d4d", label: "CRITICAL" },
  high:     { bg: "rgba(255,140,66,0.1)", border: "rgba(255,140,66,0.3)", text: "#ff8c42", label: "HIGH" },
  medium:   { bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.3)", text: "#fbbf24", label: "MEDIUM" },
  low:      { bg: "rgba(74,222,128,0.1)", border: "rgba(74,222,128,0.3)", text: "#4ade80", label: "LOW" },
};

export default function IssueCard({ issue, type }) {
  const [open, setOpen] = useState(false);
  const sev = SEVERITY_COLORS[issue.severity?.toLowerCase()] || SEVERITY_COLORS.low;

  return (
    <div
      style={{
        background: sev.bg,
        border: `1px solid ${sev.border}`,
        borderRadius: 10,
        marginBottom: 10,
        overflow: "hidden",
        animation: "fadeUp 0.3s ease",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", background: "none", border: "none",
          padding: "12px 16px", display: "flex", alignItems: "center",
          gap: 12, cursor: "pointer", textAlign: "left",
        }}
      >
        <span style={{
          fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
          color: sev.text, background: `${sev.border}`,
          padding: "3px 8px", borderRadius: 4, minWidth: 64, textAlign: "center",
        }}>
          {sev.label}
        </span>
        {issue.line && issue.line !== "N/A" && (
          <span style={{
            fontSize: 11, color: "var(--text3)",
            fontFamily: "var(--font-mono)", whiteSpace: "nowrap",
          }}>
            L{issue.line}
          </span>
        )}
        <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", flex: 1 }}>
          {issue.title}
        </span>
        <span style={{ color: "var(--text3)", fontSize: 18, lineHeight: 1 }}>
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div style={{ padding: "0 16px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
          <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.7 }}>{issue.description}</p>
          {issue.fix && (
            <div style={{
              background: "rgba(124,106,247,0.08)", border: "1px solid rgba(124,106,247,0.2)",
              borderRadius: 8, padding: "10px 14px",
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--accent2)", letterSpacing: "0.08em", marginBottom: 4 }}>
                ✦ FIX
              </div>
              <p style={{ fontSize: 13, color: "var(--text)", fontFamily: "var(--font-mono)", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
                {issue.fix}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}