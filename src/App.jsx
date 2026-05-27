import { useState } from "react";

// ── DATA ──────────────────────────────────────────────
const FEATURES = [
  { icon: "💰", title: "Track Expenses", desc: "Add and manage your daily expenses in one place." },
  { icon: "📊", title: "Visual Reports", desc: "See where your money goes with simple charts." },
  { icon: "🗂️", title: "Categories", desc: "Organize spending by food, travel, bills, and more." },
  { icon: "🔔", title: "Budget Alerts", desc: "Get notified when you're about to exceed your budget." },
  { icon: "📱", title: "Works on Any Device", desc: "Use it on your phone, tablet, or laptop — anywhere." },
  { icon: "🔒", title: "Secure & Private", desc: "Your financial data is encrypted and never shared." },
];

const PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    features: ["Up to 20 expenses/month", "3 categories", "Basic reports"],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹199",
    period: "per month",
    features: ["Unlimited expenses", "Unlimited categories", "Advanced reports", "Budget alerts", "Export to PDF"],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Business",
    price: "₹499",
    period: "per month",
    features: ["Everything in Pro", "Team access (5 users)", "Priority support", "Custom categories"],
    cta: "Contact Us",
    highlighted: false,
  },
];

// ── NAVBAR ─────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <div style={styles.navInner}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>💸</span>
          <span style={styles.logoText}>SpendSmart</span>
        </div>
        <div style={styles.navLinks}>
          <a href="#features" style={styles.navLink}>Features</a>
          <a href="#pricing" style={styles.navLink}>Pricing</a>
          <a href="#contact" style={styles.navLink}>Contact</a>
          <a href="#contact" style={styles.navBtn}>Get Started</a>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} style={styles.hamburger}>☰</button>
      </div>
      {menuOpen && (
        <div style={styles.mobileMenu}>
          <a href="#features" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#pricing" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#contact" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
}

// ── HERO SECTION ───────────────────────────────────────
function Hero() {
  return (
    <section style={styles.hero}>
      <h1 style={styles.heroTitle}>
        Track Every Rupee.<br />
        <span style={styles.heroAccent}>Save More. Stress Less.</span>
      </h1>
      <p style={styles.heroSub}>
        SpendSmart is a simple expense tracker that helps you understand
        your spending, set budgets, and reach your savings goals.
      </p>
      <div style={styles.heroBtns}>
        <a href="#contact" style={styles.btnPrimary}>Start for Free →</a>
        <a href="#features" style={styles.btnGhost}>See Features</a>
      </div>
      <div style={styles.statsRow}>
        {[["50K+", "Users"], ["₹2Cr+", "Tracked"], ["4.8★", "Rating"]].map(([val, label]) => (
          <div key={label} style={styles.statBox}>
            <div style={styles.statVal}>{val}</div>
            <div style={styles.statLabel}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── FEATURES SECTION ───────────────────────────────────
function Features() {
  return (
    <section id="features" style={styles.section}>
      <p style={{ ...styles.sectionTag, color: "#6C63FF" }}>Features</p>
      <h2 style={styles.sectionTitle}>Everything you need to manage money</h2>
      <div style={styles.grid}>
        {FEATURES.map((f) => (
          <FeatureCard key={f.title} feature={f} />
        ))}
      </div>
    </section>
  );
}

function FeatureCard({ feature }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.card,
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 8px 30px rgba(108,99,255,0.12)" : "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      <div style={styles.cardIcon}>{feature.icon}</div>
      <h3 style={styles.cardTitle}>{feature.title}</h3>
      <p style={styles.cardDesc}>{feature.desc}</p>
    </div>
  );
}

// ── PRICING SECTION ────────────────────────────────────
function Pricing() {
  return (
    <section id="pricing" style={{ ...styles.section, background: "#F8F7FF" }}>
      <p style={{ ...styles.sectionTag, color: "#6C63FF" }}>Pricing</p>
      <h2 style={styles.sectionTitle}>Simple, honest pricing</h2>
      <div style={styles.grid}>
        {PLANS.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </div>
    </section>
  );
}

function PlanCard({ plan }) {
  return (
    <div style={{
      ...styles.card,
      border: plan.highlighted ? "2px solid #6C63FF" : "1px solid #E8E8E8",
      position: "relative",
    }}>
      {plan.highlighted && (
        <div style={styles.popularBadge}>Most Popular</div>
      )}
      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: "#1a1a2e" }}>{plan.name}</h3>
      <div style={{ fontSize: 36, fontWeight: 800, color: "#6C63FF", marginBottom: 4 }}>{plan.price}</div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 24 }}>/ {plan.period}</div>
      <ul style={{ listStyle: "none", marginBottom: 28, padding: 0 }}>
        {plan.features.map((f) => (
          <li key={f} style={{ fontSize: 14, color: "#555", padding: "6px 0", borderBottom: "1px solid #f0f0f0", display: "flex", gap: 8 }}>
            <span style={{ color: "#6C63FF" }}>✓</span> {f}
          </li>
        ))}
      </ul>
      <a href="#contact" style={{
        display: "block", textAlign: "center", padding: "12px",
        borderRadius: 8, fontWeight: 700, fontSize: 14, textDecoration: "none",
        background: plan.highlighted ? "#6C63FF" : "transparent",
        color: plan.highlighted ? "#fff" : "#6C63FF",
        border: plan.highlighted ? "none" : "2px solid #6C63FF",
        transition: "all 0.2s",
      }}>{plan.cta}</a>
    </div>
  );
}

// ── CTA SECTION ────────────────────────────────────────
function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email.includes("@")) setSubmitted(true);
  };

  return (
    <section id="contact" style={{ ...styles.section, textAlign: "center", background: "#6C63FF", maxWidth: "100%" }}>
      <h2 style={{ ...styles.sectionTitle, color: "#fff" }}>Ready to take control of your money?</h2>
      <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 16, marginBottom: 36 }}>
        Join 50,000+ users already saving smarter with SpendSmart.
      </p>
      {submitted ? (
        <div style={styles.successMsg}>🎉 You're in! We'll reach out soon.</div>
      ) : (
        <div style={styles.emailForm}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            style={styles.emailInput}
          />
          <button onClick={handleSubmit} style={styles.emailBtn}>Get Started Free</button>
        </div>
      )}
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, marginTop: 14 }}>No credit card needed.</p>
    </section>
  );
}

// ── FOOTER ─────────────────────────────────────────────
function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>💸</span>
        <span style={{ ...styles.logoText, color: "#555" }}>SpendSmart</span>
      </div>
      <p style={{ fontSize: 13, color: "#aaa" }}>© 2026 SpendSmart. All rights reserved.</p>
      <div style={{ display: "flex", gap: 20 }}>
        {["Privacy", "Terms", "Support"].map((l) => (
          <a key={l} href="#" style={{ fontSize: 13, color: "#aaa", textDecoration: "none" }}>{l}</a>
        ))}
      </div>
    </footer>
  );
}

// ── STYLES ─────────────────────────────────────────────
const styles = {
  nav: { background: "#fff", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 100 },
  navInner: { maxWidth: 1100, margin: "0 auto", padding: "0 5vw", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 },
  logo: { display: "flex", alignItems: "center", gap: 8 },
  logoIcon: { fontSize: 24 },
  logoText: { fontWeight: 800, fontSize: 20, color: "#1a1a2e" },
  navLinks: { display: "flex", gap: 28, alignItems: "center" },
  navLink: { color: "#555", fontSize: 14, fontWeight: 500, textDecoration: "none" },
  navBtn: { background: "#6C63FF", color: "#fff", padding: "8px 20px", borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: "none" },
  hamburger: { display: "none", background: "none", border: "none", fontSize: 24, cursor: "pointer" },
  mobileMenu: { background: "#fff", borderTop: "1px solid #eee", padding: "12px 5vw" },
  mobileLink: { display: "block", color: "#333", fontSize: 16, padding: "10px 0", textDecoration: "none" },

  hero: { background: "#fff", textAlign: "center", padding: "90px 5vw 70px" },
  heroTitle: { fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 800, color: "#1a1a2e", lineHeight: 1.2, marginBottom: 20 },
  heroAccent: { color: "#6C63FF" },
  heroSub: { fontSize: "clamp(1rem, 2vw, 1.1rem)", color: "#666", maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.7 },
  heroBtns: { display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 60 },
  btnPrimary: { background: "#6C63FF", color: "#fff", padding: "14px 32px", borderRadius: 10, fontSize: 15, fontWeight: 700, textDecoration: "none" },
  btnGhost: { background: "transparent", color: "#6C63FF", padding: "14px 32px", borderRadius: 10, fontSize: 15, fontWeight: 700, textDecoration: "none", border: "2px solid #6C63FF" },
  statsRow: { display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" },
  statBox: { textAlign: "center" },
  statVal: { fontSize: 28, fontWeight: 800, color: "#6C63FF" },
  statLabel: { fontSize: 13, color: "#999", marginTop: 4 },

  section: { padding: "80px 5vw", maxWidth: 1100, margin: "0 auto", background: "#fff" },
  sectionTag: { fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 },
  sectionTitle: { fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 800, color: "#1a1a2e", marginBottom: 48 },

  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 },
  card: { background: "#fff", border: "1px solid #E8E8E8", borderRadius: 14, padding: "28px 24px", transition: "all 0.25s" },
  cardIcon: { fontSize: 36, marginBottom: 16 },
  cardTitle: { fontSize: 17, fontWeight: 700, color: "#1a1a2e", marginBottom: 8 },
  cardDesc: { fontSize: 14, color: "#666", lineHeight: 1.7 },

  popularBadge: { position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "#6C63FF", color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 14px", borderRadius: 100, whiteSpace: "nowrap" },

  emailForm: { display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" },
  emailInput: { padding: "13px 18px", borderRadius: 10, border: "none", fontSize: 15, minWidth: 240, outline: "none" },
  emailBtn: { background: "#1a1a2e", color: "#fff", padding: "13px 24px", borderRadius: 10, fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer" },
  successMsg: { background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", borderRadius: 12, padding: "18px 28px", color: "#fff", fontWeight: 600, fontSize: 16, display: "inline-block" },

  footer: { background: "#f9f9f9", borderTop: "1px solid #eee", padding: "28px 5vw", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 },
};

// ── MAIN APP ───────────────────────────────────────────
export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
