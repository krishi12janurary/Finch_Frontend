import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  TrendingUp,
  Activity,
  Zap,
  ArrowRight,
} from "lucide-react";



const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');`;

const features = [
  {
    title: "Transfer",
    desc: "Move money between accounts or to anyone else in seconds, no waiting on bank hours.",
    icon: ArrowLeftRight,
    tint: "#6D5BF0",
    tintSoft: "#EFEBFF",
  },
  {
    title: "Invest",
    desc: "Put idle balance to work across stocks, funds, and demat holdings from one place.",
    icon: TrendingUp,
    tint: "#B45309",
    tintSoft: "#FEF3C7",
  },
  {
    title: "Track",
    desc: "Every transaction and investment lands in one clear feed, so nothing slips past you.",
    icon: Activity,
    tint: "#1D4ED8",
    tintSoft: "#DBEAFE",
  },
];

function FinchLanding() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div style={styles.page}>
      <style>{`
        ${FONT_IMPORT}
        * { box-sizing: border-box; }
        .fl-root { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        .fl-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
        .fl-mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }

        @keyframes fl-rise {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fl-float {
          0%   { transform: translateY(0px) rotate(-2deg); }
          50%  { transform: translateY(-14px) rotate(-1deg); }
          100% { transform: translateY(0px) rotate(-2deg); }
        }
        @keyframes fl-drift {
          0%   { transform: translate(0,0) scale(1); }
          50%  { transform: translate(3%, -4%) scale(1.07); }
          100% { transform: translate(0,0) scale(1); }
        }
        @keyframes fl-chip-a { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes fl-chip-b { 0%,100% { transform: translateY(0); } 50% { transform: translateY(9px); } }

        .fl-fade { opacity: 0; animation: fl-rise 0.65s ease forwards; }

        .fl-btn-primary {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .fl-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 30px -12px rgba(76,63,215,0.55);
        }
        .fl-btn-ghost { transition: background 0.2s ease, border-color 0.2s ease; }
        .fl-btn-ghost:hover { background: #F3F0FF; border-color: #C9C1F7; }

        .fl-feature-card { transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease; }
        .fl-feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -18px rgba(30,20,90,0.25);
          border-color: rgba(109,91,240,0.35);
        }

        .fl-phone { animation: fl-float 5.5s ease-in-out infinite; }
        .fl-mesh { animation: fl-drift 9s ease-in-out infinite; }
        .fl-orbit-a { animation: fl-chip-a 4s ease-in-out infinite; }
        .fl-orbit-b { animation: fl-chip-b 4.6s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .fl-fade { animation: none !important; opacity: 1 !important; }
          .fl-phone, .fl-mesh, .fl-orbit-a, .fl-orbit-b { animation: none !important; }
        }

        @media (max-width: 860px) {
          .fl-hero { grid-template-columns: 1fr !important; text-align: center; }
          .fl-hero-art { order: -1; margin-bottom: 8px; }
          .fl-cta-row { justify-content: center !important; }
          .fl-pill-row { justify-content: center !important; }
        }
      `}</style>

      <div className="fl-root">
        {/* NAV */}
        <nav style={styles.nav}>
          <div style={styles.navInner}>
            <div style={styles.logoWrap}>
              <div style={styles.logoMark} className="fl-display">F</div>
              <span className="fl-display" style={styles.logoWord}>Finch</span>
            </div>
            <div style={styles.navRight}>
              <a href="/Login" style={styles.navLink}>Log in</a>
              <a href="/SignUp" className="fl-btn-primary" style={styles.navCta}>Sign up</a>
            </div>
          </div>
        </nav>

        <main style={styles.main}>
          {/* HERO */}
          <section className="fl-hero" style={styles.hero}>
            <div>
              {mounted && (
                <>
                  <p className="fl-fade" style={{ ...styles.eyebrow, animationDelay: "0ms" }}>
                    Banking, built for one place
                  </p>
                  <h1
                    className="fl-display fl-fade"
                    style={{ ...styles.headline, animationDelay: "70ms" }}
                  >
                    Your money,<br />beautifully in one place.
                  </h1>
                  <p className="fl-fade" style={{ ...styles.subhead, animationDelay: "140ms" }}>
                    Open an account, send money instantly, and grow your
                    savings with investments — all from a single, calm dashboard.
                  </p>
                  <div className="fl-cta-row fl-fade" style={{ ...styles.ctaRow, animationDelay: "210ms" }}>
                    <a href="/SignUp" className="fl-btn-primary" style={styles.primaryBtn}>
                      Get started <ArrowRight size={16} />
                    </a>
                    <a href="/Login" className="fl-btn-ghost" style={styles.ghostBtn}>
                      I already have an account
                    </a>
                  </div>
                  <div className="fl-pill-row fl-fade" style={{ ...styles.pillRow, animationDelay: "280ms" }}>
                    <span style={styles.pill}><Zap size={13} /> Instant transfers</span>
                    <span style={styles.pill}><TrendingUp size={13} /> Smart insights</span>
                  </div>
                </>
              )}
            </div>

            {/* SIGNATURE ART — phone mockup preview, no live data */}
            <div className="fl-hero-art" style={styles.heroArt}>
              {mounted && (
                <div className="fl-fade" style={{ animationDelay: "180ms" }}>
                  <div className="fl-phone" style={styles.phoneWrap}>
                    <div style={styles.phoneFrame}>
                      <div style={styles.phoneNotch} />
                      <div style={styles.phoneScreen}>
                        <div style={styles.mockCard}>
                          <div className="fl-mesh" style={styles.mockMesh} />
                          <span style={styles.mockLabel}>Total balance</span>
                          <span className="fl-mono" style={styles.mockFigure}>₹••,•••.••</span>
                        </div>
                        <div style={styles.mockRow}>
                          <div style={styles.mockChip} />
                          <div style={{ ...styles.mockChip, width: "60%" }} />
                        </div>
                        <div style={styles.mockRow}>
                          <div style={{ ...styles.mockChip, width: "80%" }} />
                        </div>
                      </div>
                    </div>
                    <div className="fl-orbit-a" style={styles.orbitChipA}>
                      <ArrowLeftRight size={15} color="#6D5BF0" />
                    </div>
                    <div className="fl-orbit-b" style={styles.orbitChipB}>
                      <TrendingUp size={15} color="#B45309" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          
          <section>
            {mounted && (
              <p className="fl-fade" style={{ ...styles.sectionEyebrow, animationDelay: "300ms" }}>
                What you can do
              </p>
            )}
            <div style={styles.featuresGrid}>
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <a
                    key={f.title}
                    href="/SignUp"
                    className={mounted ? "fl-fade fl-feature-card" : "fl-feature-card"}
                    style={{ ...styles.featureCard, animationDelay: `${360 + i * 90}ms` }}
                  >
                    <div style={{ ...styles.featureIconBadge, background: f.tintSoft, color: f.tint }}>
                      <Icon size={20} strokeWidth={2.2} />
                    </div>
                    <h3 className="fl-display" style={styles.featureTitle}>{f.title}</h3>
                    <p style={styles.featureDesc}>{f.desc}</p>
                  </a>
                );
              })}
            </div>
          </section>
        </main>

        <footer style={styles.footer}>© 2026 Finch App</footer>
      </div>
    </div>
  );
}

export default FinchLanding;

const styles = {
  page: { minHeight: "100vh", background: "#F6F5FC", color: "#16132B" },
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    background: "rgba(246,245,252,0.85)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid #EAE7F7",
  },
  navInner: {
    maxWidth: 1040,
    margin: "0 auto",
    padding: "14px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logoWrap: { display: "flex", alignItems: "center", gap: 10 },
  logoMark: {
    width: 34,
    height: 34,
    borderRadius: 10,
    background: "linear-gradient(135deg, #6D5BF0, #8B7CF6)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 17,
    boxShadow: "0 6px 14px -4px rgba(109,91,240,0.55)",
  },
  logoWord: { fontWeight: 700, fontSize: 18, letterSpacing: "-0.01em" },
  navRight: { display: "flex", alignItems: "center", gap: 18 },
  navLink: { fontSize: 14, fontWeight: 600, color: "#4A4568", textDecoration: "none" },
  navCta: {
    fontSize: 14,
    fontWeight: 700,
    color: "#fff",
    background: "linear-gradient(135deg, #6D5BF0, #4C3FD7)",
    padding: "9px 18px",
    borderRadius: 10,
    textDecoration: "none",
    display: "inline-block",
  },
  main: { maxWidth: 1040, margin: "0 auto", padding: "56px 24px 70px" },
  hero: {
    display: "grid",
    gridTemplateColumns: "1.05fr 0.95fr",
    gap: 40,
    alignItems: "center",
    marginBottom: 88,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: 600,
    color: "#6D5BF0",
    letterSpacing: "0.02em",
    margin: "0 0 10px",
  },
  headline: {
    fontSize: 44,
    fontWeight: 700,
    letterSpacing: "-0.02em",
    lineHeight: 1.1,
    margin: "0 0 18px",
  },
  subhead: {
    fontSize: 16.5,
    lineHeight: 1.6,
    color: "#5C5876",
    margin: "0 0 28px",
    maxWidth: 460,
  },
  ctaRow: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginBottom: 22 },
  primaryBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontSize: 15,
    fontWeight: 700,
    color: "#fff",
    background: "linear-gradient(135deg, #6D5BF0, #4C3FD7)",
    padding: "13px 22px",
    borderRadius: 12,
    textDecoration: "none",
    boxShadow: "0 12px 24px -10px rgba(76,63,215,0.5)",
  },
  ghostBtn: {
    fontSize: 14.5,
    fontWeight: 600,
    color: "#4A4568",
    padding: "13px 18px",
    borderRadius: 12,
    border: "1px solid #E1DDF4",
    textDecoration: "none",
  },
  pillRow: { display: "flex", flexWrap: "wrap", gap: 10 },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12.5,
    fontWeight: 600,
    color: "#4C3FD7",
    background: "#EFEBFF",
    padding: "7px 12px",
    borderRadius: 999,
  },
  heroArt: { display: "flex", justifyContent: "center" },
  phoneWrap: { position: "relative", width: 240 },
  phoneFrame: {
    width: 240,
    height: 480,
    borderRadius: 34,
    background: "#16132B",
    padding: "14px 12px",
    boxShadow: "0 40px 70px -24px rgba(30,20,90,0.4)",
    position: "relative",
  },
  phoneNotch: {
    width: 70,
    height: 18,
    background: "#16132B",
    borderRadius: 10,
    margin: "0 auto 10px",
  },
  phoneScreen: {
    background: "#F6F5FC",
    height: "calc(100% - 28px)",
    borderRadius: 22,
    padding: 14,
    overflow: "hidden",
  },
  mockCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 16,
    padding: "16px 14px",
    marginBottom: 14,
    background: "linear-gradient(135deg, #6D5BF0, #4C3FD7)",
  },
  mockMesh: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: "50%",
    top: -40,
    right: -30,
    background: "radial-gradient(circle, rgba(255,255,255,0.28), transparent 70%)",
  },
  mockLabel: {
    position: "relative",
    display: "block",
    fontSize: 10.5,
    color: "rgba(255,255,255,0.75)",
    marginBottom: 6,
  },
  mockFigure: {
    position: "relative",
    display: "block",
    fontSize: 19,
    color: "#fff",
    fontWeight: 600,
  },
  mockRow: { display: "flex", gap: 8, marginBottom: 10 },
  mockChip: { height: 34, width: "40%", background: "#fff", borderRadius: 10, border: "1px solid #EEECF9" },
  orbitChipA: {
    position: "absolute",
    top: 60,
    left: -18,
    width: 40,
    height: 40,
    borderRadius: 12,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 10px 20px -8px rgba(30,20,90,0.3)",
  },
  orbitChipB: {
    position: "absolute",
    bottom: 90,
    right: -20,
    width: 40,
    height: 40,
    borderRadius: 12,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 10px 20px -8px rgba(30,20,90,0.3)",
  },
  sectionEyebrow: {
    fontSize: 13,
    fontWeight: 600,
    color: "#6D5BF0",
    letterSpacing: "0.02em",
    margin: "0 0 16px",
    textAlign: "center",
  },
  featuresGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 },
  featureCard: {
    background: "#fff",
    border: "1px solid #EEECF9",
    borderRadius: 18,
    padding: "22px 20px",
    textDecoration: "none",
    color: "inherit",
    display: "block",
  },
  featureIconBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  featureTitle: { fontSize: 17, fontWeight: 700, margin: "0 0 6px" },
  featureDesc: { fontSize: 13.5, color: "#6B6785", margin: 0, lineHeight: 1.5 },
  footer: { textAlign: "center", padding: "24px", fontSize: 12.5, color: "#9B97B5" },
};
