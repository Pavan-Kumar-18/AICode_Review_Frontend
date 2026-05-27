import React, { useState, useCallback } from "react";
import Editor from "@monaco-editor/react";
import { reviewCode } from "./api";
import ReviewResults from "./components/ReviewResults";

const LANGUAGES = [
  "auto", "javascript", "typescript", "python", "java", "c", "cpp",
  "csharp", "go", "rust", "php", "ruby", "swift", "kotlin",
  "sql", "html", "css", "bash",
];

const MONACO_LANG_MAP = {
  auto: "javascript", javascript: "javascript", typescript: "typescript",
  python: "python", java: "java", c: "c", cpp: "cpp", csharp: "csharp",
  go: "go", rust: "rust", php: "php", ruby: "ruby", swift: "swift",
  kotlin: "kotlin", sql: "sql", html: "html", css: "css", bash: "shell",
};

const SAMPLE_CODE = `// Paste your code here or try this sample
function fetchUserData(userId) {
  const query = "SELECT * FROM users WHERE id = " + userId;
  const result = db.execute(query);
  
  for (let i = 0; i < result.length; i++) {
    for (let j = 0; j < result[i].orders.length; j++) {
      for (let k = 0; k < result[i].orders[j].items.length; k++) {
        console.log(result[i].orders[j].items[k]);
      }
    }
  }
  
  var password = result[0].password;
  return { data: result, password: password };
}`;

export default function App() {
  const [code, setCode] = useState(SAMPLE_CODE);
  const [language, setLanguage] = useState("auto");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleReview = useCallback(async () => {
    if (!code.trim() || code.trim().length < 5) {
      setError("Please enter some code to review.");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await reviewCode(code, language);
      setResult(data);
    } catch (err) {
      const msg = err.response?.data?.error || "Something went wrong. Is the backend running?";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [code, language]);

  const handleClear = () => {
    setCode("");
    setResult(null);
    setError(null);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* Header */}
      <header style={{
        borderBottom: "1px solid var(--border)",
        padding: "18px 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "var(--bg)",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, var(--accent) 0%, #c084fc 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16,
          }}>✦</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>
              CodeLens
            </div>
            <div style={{ fontSize: 11, color: "var(--text3)", letterSpacing: "0.08em" }}>
              AI CODE REVIEW
            </div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: "var(--text3)" }}>
          Powered by GPT-4o
        </div>
      </header>

      <div style={{
        display: "flex", flex: 1,
        flexDirection: window.innerWidth < 900 ? "column" : "row",
        height: "calc(100vh - 69px)",
      }}>

        {/* Left panel — editor */}
        <div style={{
          flex: 1, display: "flex", flexDirection: "column",
          borderRight: "1px solid var(--border)", minWidth: 0,
        }}>
          {/* Toolbar */}
          <div style={{
            padding: "10px 16px", borderBottom: "1px solid var(--border)",
            display: "flex", alignItems: "center", gap: 10,
            background: "var(--bg2)",
          }}>
            <div style={{ display: "flex", gap: 6 }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
              ))}
            </div>
            <div style={{ flex: 1, fontSize: 12, color: "var(--text3)", fontFamily: "var(--font-mono)" }}>
              review.{language === "auto" ? "js" : language}
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={{
                background: "var(--bg3)", border: "1px solid var(--border2)",
                color: "var(--text)", borderRadius: 6, padding: "4px 10px",
                fontSize: 12, outline: "none",
              }}
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l === "auto" ? "Auto-detect" : l}</option>
              ))}
            </select>
            <button
              onClick={handleClear}
              style={{
                background: "none", border: "1px solid var(--border)",
                color: "var(--text3)", borderRadius: 6, padding: "4px 12px",
                fontSize: 12, transition: "all 0.15s",
              }}
              onMouseOver={(e) => { e.target.style.color = "var(--text)"; e.target.style.borderColor = "var(--border2)"; }}
              onMouseOut={(e) => { e.target.style.color = "var(--text3)"; e.target.style.borderColor = "var(--border)"; }}
            >
              Clear
            </button>
          </div>

          {/* Monaco Editor */}
          <div style={{ flex: 1, overflow: "hidden" }}>
            <Editor
              height="100%"
              language={MONACO_LANG_MAP[language] || "javascript"}
              value={code}
              onChange={(val) => setCode(val || "")}
              theme="vs-dark"
              options={{
                fontSize: 13,
                fontFamily: "'JetBrains Mono', monospace",
                fontLigatures: true,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                padding: { top: 16, bottom: 16 },
                lineNumbersMinChars: 3,
                renderLineHighlight: "gutter",
                smoothScrolling: true,
                cursorBlinking: "smooth",
                wordWrap: "on",
              }}
            />
          </div>

          {/* Review button */}
          <div style={{
            padding: "12px 16px", borderTop: "1px solid var(--border)",
            background: "var(--bg2)",
          }}>
            <button
              onClick={handleReview}
              disabled={loading}
              style={{
                width: "100%", padding: "12px",
                background: loading ? "var(--bg3)" : "linear-gradient(135deg, var(--accent) 0%, #a855f7 100%)",
                border: "none", borderRadius: 8, color: "#fff",
                fontSize: 14, fontWeight: 600, letterSpacing: "0.02em",
                transition: "all 0.2s", cursor: loading ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                animation: loading ? "none" : "pulse-ring 2s ease infinite",
              }}
            >
              {loading ? (
                <>
                  <div style={{
                    width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)",
                    borderTop: "2px solid white", borderRadius: "50%",
                    animation: "spin 0.7s linear infinite",
                  }} />
                  Analyzing with GPT-4o...
                </>
              ) : (
                <>✦ Review Code</>
              )}
            </button>
          </div>
        </div>

        {/* Right panel — results */}
        <div style={{
          flex: 1, overflow: "auto", padding: "20px 24px",
          background: "var(--bg)", minWidth: 0,
        }}>
          {!result && !error && !loading && (
            <div style={{
              height: "100%", display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 16,
              color: "var(--text3)", textAlign: "center",
            }}>
              <div style={{ fontSize: 48, opacity: 0.3 }}>✦</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 500, color: "var(--text2)", marginBottom: 8 }}>
                  Ready to review
                </div>
                <div style={{ fontSize: 13 }}>
                  Paste your code in the editor and click<br />
                  <strong style={{ color: "var(--accent2)" }}>Review Code</strong> to get AI feedback
                </div>
              </div>
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10,
                marginTop: 16, maxWidth: 280,
              }}>
                {[
                  { icon: "🐛", label: "Bug detection" },
                  { icon: "🔒", label: "Security audit" },
                  { icon: "⚡", label: "Performance tips" },
                  { icon: "✦", label: "Code quality" },
                ].map(({ icon, label }) => (
                  <div key={label} style={{
                    background: "var(--bg2)", border: "1px solid var(--border)",
                    borderRadius: 8, padding: "10px 14px",
                    display: "flex", alignItems: "center", gap: 8,
                    fontSize: 12, color: "var(--text2)",
                  }}>
                    <span>{icon}</span> {label}
                  </div>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div style={{
              height: "100%", display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 20,
            }}>
              {[
                "Scanning for bugs...",
                "Auditing security...",
                "Analyzing performance...",
                "Checking code quality...",
              ].map((msg, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  animation: `fadeUp 0.4s ease ${i * 0.2}s both`,
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: "var(--accent)",
                    animation: `pulse-ring 1.5s ease ${i * 0.3}s infinite`,
                  }} />
                  <span style={{ fontSize: 14, color: "var(--text2)" }}>{msg}</span>
                </div>
              ))}
            </div>
          )}

          {error && (
            <div style={{
              background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.25)",
              borderRadius: 10, padding: "16px 20px", color: "#f87171", fontSize: 14,
              animation: "fadeUp 0.3s ease",
            }}>
              <strong>Error:</strong> {error}
            </div>
          )}

          {result && <ReviewResults data={result} />}
        </div>
      </div>
    </div>
  );
}