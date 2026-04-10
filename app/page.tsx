// File location: app/page.tsx
// This is the landing page - the first thing visitors see at your root URL.

"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const FEATURES = [
  {
    icon: "📝",
    title: "Curriculum Calibrated",
    desc: "Feedback is generated against specific Year 6 Selective marking criteria, not generic AI advice. Every suggestion maps to what students are actually being taught.",
  },
  {
    icon: "🎯",
    title: "Paragraph Level Precision",
    desc: "Each paragraph gets its own targeted feedback following a structured hierarchy: structure first, then cohesion, style, grammar, and techniques.",
  },
  {
    icon: "⚡",
    title: "Five Writing Modes",
    desc: "Supports creative, persuasive, discussion, opinion, and informative writing, each with its own assessment criteria and marking expectations.",
  },
  {
    icon: "💬",
    title: "Prompt Aware",
    desc: "Paste the original writing prompt and the system evaluates whether students actually addressed the task, flagging missed requirements and off topic drift.",
  },
];

const WRITING_TYPES = [
  "Creative Writing",
  "Persuasive Writing",
  "Discussion Writing",
  "Opinion & Personal Essays",
  "Informative & Reports",
];

const CRITERIA_EXAMPLES = [
  { label: "Macrostructure", detail: "Hook → Character & Setting → Rising Tension → Climax → Resolution" },
  { label: "Tension Building", detail: "Pebble → Rock → Boulder escalation method" },
  { label: "PEEL Structure", detail: "Point → Evidence → Explain → Link" },
  { label: "Rhetoric", detail: "Ethos, Pathos, Logos integration" },
  { label: "Show Don't Tell", detail: "Physical gestures, body language, inner thoughts over labels" },
  { label: "Advanced Techniques", detail: "Tricolon, Anaphora, Epistrophe, Asyndeton, Polysyndeton" },
];

export default function LandingPage() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#1a1a1a",
      background: "#faf9f6",
      overflowX: "hidden",
    }}>

      {/* ── NAV ── */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 48px",
        background: "rgba(250, 249, 246, 0.9)",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: "linear-gradient(135deg, #1e4d40, #2d6a5a)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: 18, fontWeight: 700,
            fontFamily: "'Courier New', monospace",
          }}>
            NL
          </div>
          <span style={{
            fontSize: 16, fontWeight: 600, letterSpacing: -0.3,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            color: "#1a1a1a",
          }}>
            Feedback Generator
          </span>
        </div>
        <button
          onClick={() => router.push("/tool")}
          style={{
            padding: "10px 28px",
            background: "#1e4d40",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontSize: 14,
            fontWeight: 500,
            cursor: "pointer",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#163a30")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#1e4d40")}
        >
          Launch Tool
        </button>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        padding: "100px 48px 80px",
        maxWidth: 900,
        margin: "0 auto",
        textAlign: "center",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.8s ease",
      }}>
        <div style={{
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: 2.5,
          textTransform: "uppercase",
          color: "#2d6a5a",
          marginBottom: 24,
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
        }}>
          AI Powered Essay Feedback
        </div>
        <h1 style={{
          fontSize: 52,
          fontWeight: 400,
          lineHeight: 1.15,
          margin: "0 0 28px",
          letterSpacing: -1.5,
          color: "#111",
        }}>
          Curriculum calibrated feedback,{" "}
          <span style={{
            fontStyle: "italic",
            color: "#2d6a5a",
          }}>
            in seconds
          </span>
        </h1>
        <p style={{
          fontSize: 19,
          lineHeight: 1.7,
          color: "#555",
          maxWidth: 620,
          margin: "0 auto 44px",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          fontWeight: 300,
        }}>
          An AI feedback tool built for English tutors. Paste student writing, select
          the text type, and receive paragraph level feedback mapped to Year 6
          Selective marking criteria.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => router.push("/tool")}
            style={{
              padding: "14px 36px",
              background: "#1e4d40",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              fontSize: 15,
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#163a30")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#1e4d40")}
          >
            Try the Tool
          </button>
          <button
            onClick={() => {
              document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              padding: "14px 36px",
              background: "transparent",
              color: "#1e4d40",
              border: "1.5px solid #1e4d40",
              borderRadius: 6,
              fontSize: 15,
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#e8f0ee";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            How It Works
          </button>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div style={{
        maxWidth: 800,
        margin: "0 auto",
        height: 1,
        background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)",
      }} />

      {/* ── PROBLEM / SOLUTION ── */}
      <section style={{
        padding: "80px 48px",
        maxWidth: 800,
        margin: "0 auto",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
        }}>
          <div>
            <div style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#999",
              marginBottom: 16,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
            }}>
              The Problem
            </div>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: "#444", fontFamily: "'Helvetica Neue', Arial, sans-serif", fontWeight: 300 }}>
              Marking student essays is time consuming. Reading each paragraph,
              diagnosing issues, writing specific feedback tied to curriculum criteria,
              then repeating it for every student. Most tutors spend 15 to 20 minutes
              per essay. That time adds up fast.
            </p>
          </div>
          <div>
            <div style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#2d6a5a",
              marginBottom: 16,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
            }}>
              The Solution
            </div>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: "#444", fontFamily: "'Helvetica Neue', Arial, sans-serif", fontWeight: 300 }}>
              An AI system calibrated to the exact curriculum being taught. It reads
              student writing, assesses it against the specific marking criteria for
              each text type, and produces targeted feedback that references the
              student&apos;s actual words. Seconds, not minutes.
            </p>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{
        padding: "60px 48px 80px",
        background: "#f0edea",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#999",
            marginBottom: 12,
            textAlign: "center",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
          }}>
            Features
          </div>
          <h2 style={{
            fontSize: 34,
            fontWeight: 400,
            textAlign: "center",
            margin: "0 0 50px",
            letterSpacing: -0.8,
            color: "#111",
          }}>
            Not generic AI feedback
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
          }}>
            {FEATURES.map((f) => (
              <div key={f.title} style={{
                background: "#fff",
                borderRadius: 10,
                padding: "32px 28px",
                border: "1px solid rgba(0,0,0,0.06)",
              }}>
                <div style={{ fontSize: 28, marginBottom: 14 }}>{f.icon}</div>
                <h3 style={{
                  fontSize: 17,
                  fontWeight: 600,
                  margin: "0 0 10px",
                  fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  color: "#1a1a1a",
                }}>
                  {f.title}
                </h3>
                <p style={{
                  fontSize: 14,
                  lineHeight: 1.7,
                  color: "#666",
                  margin: 0,
                  fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  fontWeight: 300,
                }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{
        padding: "80px 48px",
        maxWidth: 800,
        margin: "0 auto",
      }}>
        <div style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: "#999",
          marginBottom: 12,
          textAlign: "center",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
        }}>
          How It Works
        </div>
        <h2 style={{
          fontSize: 34,
          fontWeight: 400,
          textAlign: "center",
          margin: "0 0 56px",
          letterSpacing: -0.8,
          color: "#111",
        }}>
          Three steps to better feedback
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {[
            {
              n: "01",
              title: "Paste the writing",
              desc: "Drop in the original prompt and the student's essay. The system detects paragraphs automatically and evaluates each one individually.",
            },
            {
              n: "02",
              title: "Select the text type",
              desc: "Choose from creative, persuasive, discussion, opinion, or informative. Each mode loads different marking criteria matching the curriculum being taught.",
            },
            {
              n: "03",
              title: "Copy feedback into Google Docs",
              desc: "Each paragraph gets a feedback card with a copy button. Paste it directly into Google Docs as a comment on the corresponding paragraph.",
            },
          ].map((step) => (
            <div key={step.n} style={{
              display: "flex",
              gap: 28,
              alignItems: "flex-start",
            }}>
              <div style={{
                fontSize: 32,
                fontWeight: 300,
                color: "#c8c2b8",
                fontFamily: "'Courier New', monospace",
                minWidth: 50,
                lineHeight: 1,
                paddingTop: 4,
              }}>
                {step.n}
              </div>
              <div>
                <h3 style={{
                  fontSize: 19,
                  fontWeight: 600,
                  margin: "0 0 8px",
                  fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  color: "#1a1a1a",
                }}>
                  {step.title}
                </h3>
                <p style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "#666",
                  margin: 0,
                  fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  fontWeight: 300,
                }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div style={{
        maxWidth: 800,
        margin: "0 auto",
        height: 1,
        background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)",
      }} />

      {/* ── CRITERIA SECTION ── */}
      <section style={{
        padding: "80px 48px",
        maxWidth: 800,
        margin: "0 auto",
      }}>
        <div style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: "#999",
          marginBottom: 12,
          textAlign: "center",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
        }}>
          Under The Hood
        </div>
        <h2 style={{
          fontSize: 34,
          fontWeight: 400,
          textAlign: "center",
          margin: "0 0 20px",
          letterSpacing: -0.8,
          color: "#111",
        }}>
          Curriculum aware assessment
        </h2>
        <p style={{
          fontSize: 15,
          lineHeight: 1.7,
          color: "#666",
          textAlign: "center",
          maxWidth: 560,
          margin: "0 auto 48px",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          fontWeight: 300,
        }}>
          The system encodes specific marking criteria from 8 weeks of structured
          English curriculum. Feedback references these frameworks directly.
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
        }}>
          {CRITERIA_EXAMPLES.map((c) => (
            <div key={c.label} style={{
              padding: "20px 24px",
              background: "#f7f5f2",
              borderRadius: 8,
              borderLeft: "3px solid #2d6a5a",
            }}>
              <div style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#1e4d40",
                marginBottom: 4,
                fontFamily: "'Helvetica Neue', Arial, sans-serif",
              }}>
                {c.label}
              </div>
              <div style={{
                fontSize: 13,
                color: "#777",
                fontFamily: "'Helvetica Neue', Arial, sans-serif",
                fontWeight: 300,
              }}>
                {c.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Writing types */}
        <div style={{
          marginTop: 48,
          display: "flex",
          justifyContent: "center",
          gap: 10,
          flexWrap: "wrap",
        }}>
          {WRITING_TYPES.map((w) => (
            <span key={w} style={{
              padding: "8px 18px",
              borderRadius: 20,
              background: "#e8f0ee",
              color: "#1e4d40",
              fontSize: 13,
              fontWeight: 500,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
            }}>
              {w}
            </span>
          ))}
        </div>
      </section>

      {/* ── FEEDBACK HIERARCHY ── */}
      <section style={{
        padding: "60px 48px 80px",
        background: "#f0edea",
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#999",
            marginBottom: 12,
            textAlign: "center",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
          }}>
            Methodology
          </div>
          <h2 style={{
            fontSize: 34,
            fontWeight: 400,
            textAlign: "center",
            margin: "0 0 48px",
            letterSpacing: -0.8,
            color: "#111",
          }}>
            Feedback hierarchy
          </h2>
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 0,
            maxWidth: 500,
            margin: "0 auto",
          }}>
            {[
              { level: 1, name: "Structure & Argument", color: "#1e4d40", width: "60%" },
              { level: 2, name: "Paragraph & Sentence Cohesion", color: "#2d6a5a", width: "70%" },
              { level: 3, name: "Style & Tone", color: "#3d8a72", width: "80%" },
              { level: 4, name: "Grammar, Spelling & Punctuation", color: "#5aaa8a", width: "90%" },
              { level: 5, name: "Stylistic Techniques", color: "#7abfa5", width: "100%" },
            ].map((l) => (
              <div key={l.level} style={{
                width: l.width,
                margin: "0 auto",
                padding: "14px 20px",
                background: l.color,
                color: "#fff",
                fontSize: 13,
                fontWeight: 500,
                fontFamily: "'Helvetica Neue', Arial, sans-serif",
                textAlign: "center",
                borderRadius: l.level === 1 ? "8px 8px 0 0" : l.level === 5 ? "0 0 8px 8px" : 0,
              }}>
                {l.name}
              </div>
            ))}
          </div>
          <p style={{
            fontSize: 13,
            color: "#888",
            textAlign: "center",
            marginTop: 20,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: 300,
          }}>
            Big picture issues are addressed first. Technical details come last.
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding: "80px 48px",
        textAlign: "center",
        maxWidth: 600,
        margin: "0 auto",
      }}>
        <h2 style={{
          fontSize: 36,
          fontWeight: 400,
          margin: "0 0 16px",
          letterSpacing: -0.8,
          color: "#111",
        }}>
          Ready to try it?
        </h2>
        <p style={{
          fontSize: 16,
          color: "#777",
          marginBottom: 32,
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          fontWeight: 300,
        }}>
          Paste an essay and get curriculum calibrated feedback in seconds.
        </p>
        <button
          onClick={() => router.push("/tool")}
          style={{
            padding: "16px 44px",
            background: "#1e4d40",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontSize: 16,
            fontWeight: 500,
            cursor: "pointer",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#163a30")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#1e4d40")}
        >
          Launch Feedback Generator
        </button>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        padding: "28px 48px",
        borderTop: "1px solid rgba(0,0,0,0.06)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span style={{
          fontSize: 13,
          color: "#aaa",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
        }}>
          NL Feedback Generator
        </span>
        <span style={{
          fontSize: 13,
          color: "#aaa",
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
        }}>
          Built by Raahul Umaharan
        </span>
      </footer>
    </div>
  );
}