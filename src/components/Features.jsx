import { RiQuillPenLine, RiTerminalBoxLine, RiLightbulbFlashLine, RiShieldCheckLine, RiBarChartBoxLine, RiRocketLine } from "react-icons/ri";

const features = [
  {
    title: "Smart Writing",
    desc: "Craft high-quality blogs, emails, and long-form content — matched to your tone and audience.",
    icon: RiQuillPenLine,
    accent: "#4ade80",
    tag: "Content",
  },
  {
    title: "Code Assistance",
    desc: "Write, debug, and refactor code across any language with AI that understands context.",
    icon: RiTerminalBoxLine,
    accent: "#60a5fa",
    tag: "Developer",
    featured: true,
  },
  {
    title: "Creative Ideation",
    desc: "Break through creative blocks. Brainstorm concepts, names, campaigns, and strategies.",
    icon: RiLightbulbFlashLine,
    accent: "#c084fc",
    tag: "Creative",
  },
  {
    title: "Secure & Private",
    desc: "Your data stays yours. End-to-end encryption with zero data retention policies.",
    icon: RiShieldCheckLine,
    accent: "#f472b6",
    tag: "Security",
  },
  {
    title: "Deep Analytics",
    desc: "Track outputs, usage trends, and performance metrics in one unified dashboard.",
    icon: RiBarChartBoxLine,
    accent: "#fb923c",
    tag: "Insights",
  },
  {
    title: "Rapid Deployment",
    desc: "Go from idea to production in hours with pre-built templates and one-click integrations.",
    icon: RiRocketLine,
    accent: "#34d399",
    tag: "Workflow",
  },
];

export default function Features() {
  return (
    <>
      <style>{`
        
        .feat-root {}

        .feat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 24px;
          overflow: hidden;
        }
        @media (max-width: 900px) { .feat-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 580px) { .feat-grid { grid-template-columns: 1fr; } }

     
        .feat-card {
          position: relative;
          padding: 36px 32px;
          background: #09090f;
          transition: background 0.35s ease;
          overflow: hidden;
          cursor: default;
        }
        .feat-card::before {
          content: '';
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
        }
        .feat-card:hover::before { opacity: 1; }
        .feat-card:hover { background: #0d0d16; }

        .feat-num {
          position: absolute;
          top: 16px; right: 20px;
          font-size: 4rem;
          font-weight: 800;
          color: rgba(255,255,255,0.03);
          line-height: 1;
          pointer-events: none;
          user-select: none;
          transition: color 0.35s ease;
        }
        .feat-card:hover .feat-num { color: rgba(255,255,255,0.06); }

        .feat-icon-box {
          width: 48px; height: 48px;
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 20px;
          transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease;
          position: relative;
          z-index: 1;
        }
        .feat-card:hover .feat-icon-box { transform: scale(1.12) rotate(-4deg); }

        .feat-tag {
          display: inline-block;
          font-size: 0.65rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 500;
          padding: 3px 9px;
          border-radius: 999px;
          margin-bottom: 10px;
          border: 1px solid;
          position: relative; z-index: 1;
        }

        .feat-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
          position: relative; z-index: 1;
        }

        .feat-desc {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.4);
          line-height: 1.65;
          font-weight: 300;
          position: relative; z-index: 1;
        }

        .feat-arrow {
          position: absolute;
          bottom: 24px; right: 28px;
          opacity: 0;
          transform: translate(-4px, 4px);
          transition: opacity 0.3s ease, transform 0.3s ease;
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          z-index: 1;
        }
        .feat-card:hover .feat-arrow { opacity: 1; transform: translate(0, 0); }

        .feat-badge {
          position: absolute;
          top: 20px; left: 32px;
          font-size: 0.6rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 999px;
          background: rgba(96,165,250,0.15);
          color: #60a5fa;
          border: 1px solid rgba(96,165,250,0.3);
          z-index: 2;
        }

        .feat-heading {
          font-size: clamp(2rem, 5vw, 3.2rem);
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.04em;
          line-height: 1.05;
        }

        @keyframes fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .anim-1 { animation: fade-up 0.6s cubic-bezier(0.22,1,0.36,1) 0.05s both; }
        .anim-2 { animation: fade-up 0.6s cubic-bezier(0.22,1,0.36,1) 0.18s both; }
      `}</style>

      <section id="features" className="feat-root relative py-24 px-5 md:px-16" style={{ background: '#06060f' }}>
        <div className="max-w-5xl mx-auto mb-14">
          <div className="anim-1 flex items-center gap-3 mb-5">
            <span style={{ width: 28, height: 1, background: 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>
              What's inside
            </span>
          </div>
          <div className="anim-2 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="feat-heading">
              Built for the way<br />
              <span style={{ background: 'linear-gradient(90deg,#4ade80,#60a5fa)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                you actually work.
              </span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.875rem', maxWidth: 260, lineHeight: 1.65, fontWeight: 300, flexShrink: 0 }}>
              Six core capabilities, one coherent platform — designed to disappear into your workflow.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto feat-grid">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="feat-card" style={{ '--accent': f.accent }}>
                {f.featured && <div className="feat-badge">Most used</div>}
                <div className="feat-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="feat-tag" style={{ color: f.accent, borderColor: `${f.accent}40`, background: `${f.accent}0d`, marginTop: f.featured ? 28 : 0 }}>
                  {f.tag}
                </div>
                <div className="feat-icon-box" style={{ background: `${f.accent}14`, boxShadow: `0 0 0 1px ${f.accent}25` }}>
                  <Icon size={22} color={f.accent} />
                </div>
                <div className="feat-title">{f.title}</div>
                <div className="feat-desc">{f.desc}</div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}