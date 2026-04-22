import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const CONTRACTORS = [
  {
    id: 1,
    name: "Marcus Reid",
    company: "Reid & Sons Plumbing",
    avatar: "MR",
    avatarColor: "#1a6b5a",
    specialty: "Plumbing",
    rating: 4.9,
    reviews: 134,
    verified: true,
    years: 12,
    badge: "Top Rated",
    location: "2.4 mi away",
    responseTime: "Usually responds in 10 min",
    bio: "Licensed master plumber with 12 years of residential experience. Specializing in leak detection, repiping, and full bathroom installs.",
    online: true,
  },
  {
    id: 2,
    name: "Sofia Alvarez",
    company: "Alvarez Construction",
    avatar: "SA",
    avatarColor: "#2d4a8a",
    specialty: "General Contractor",
    rating: 4.8,
    reviews: 98,
    verified: true,
    years: 9,
    badge: "Fast Responder",
    location: "3.1 mi away",
    responseTime: "Usually responds in 5 min",
    bio: "Full-service remodeling and construction. From kitchen renovations to whole-home remodels — delivered on time and on budget.",
    online: true,
  },
  {
    id: 3,
    name: "Derek Owens",
    company: "Owens Roofing Co.",
    avatar: "DO",
    avatarColor: "#7a3b1e",
    specialty: "Roofing",
    rating: 4.7,
    reviews: 76,
    verified: true,
    years: 15,
    badge: "Licensed & Insured",
    location: "4.7 mi away",
    responseTime: "Usually responds in 30 min",
    bio: "Family-owned roofing company since 2009. Specializing in shingle, tile, and flat roof systems. Free estimates always.",
    online: false,
  },
];

const INITIAL_MESSAGES = {
  1: [
    {
      id: 1,
      from: "contractor",
      text: "Hi! I saw your project request — sounds like something I can definitely help with. Can you share a bit more about what's going on with the plumbing?",
      time: "10:02 AM",
      type: "text",
    },
    {
      id: 2,
      from: "contractor",
      text: "I'm available this week and can usually get out within 24–48 hours for an assessment.",
      time: "10:03 AM",
      type: "text",
    },
  ],
  2: [
    {
      id: 1,
      from: "contractor",
      text: "Hey there! Just reviewed your project. I do this kind of work regularly — happy to walk through the details with you.",
      time: "10:15 AM",
      type: "text",
    },
  ],
  3: [
    {
      id: 1,
      from: "contractor",
      text: "Hello! I got matched with your project request. Roofing is our specialty — let's figure out what you need.",
      time: "10:45 AM",
      type: "text",
    },
  ],
};

const PROJECT_TYPES = [
  "Plumbing",
  "Roofing",
  "Kitchen Remodel",
  "Bathroom Remodel",
  "HVAC",
  "Electrical",
  "Flooring",
  "Painting",
  "Landscaping",
  "General Repair",
];

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = {
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Shield: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Star: ({ filled }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Send: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  ),
  Arrow: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  Back: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  ),
  Quote: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  Inbox: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  ),
  Wrench: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  MapPin: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Clock: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Menu: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  X: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Checkmark: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Bolt: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Users: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Eye: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
};

// ─── STYLES ───────────────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #faf8f4;
    --paper: #f4f1eb;
    --ink: #1a1814;
    --ink-light: #4a4640;
    --ink-muted: #8a857d;
    --sage: #2d5a47;
    --sage-light: #3d7a62;
    --sage-pale: #e8f2ed;
    --amber: #c4622a;
    --amber-pale: #fdf0e8;
    --blue: #1e3a6e;
    --blue-pale: #e8edf7;
    --border: #e2ddd6;
    --shadow-sm: 0 1px 3px rgba(26,24,20,0.06), 0 1px 2px rgba(26,24,20,0.04);
    --shadow-md: 0 4px 12px rgba(26,24,20,0.08), 0 2px 4px rgba(26,24,20,0.04);
    --shadow-lg: 0 12px 40px rgba(26,24,20,0.12), 0 4px 12px rgba(26,24,20,0.06);
    --radius: 14px;
    --radius-sm: 8px;
    --radius-lg: 20px;
    --font-display: 'Fraunces', Georgia, serif;
    --font-body: 'DM Sans', system-ui, sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: var(--font-body);
    background: var(--cream);
    color: var(--ink);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  /* Animations */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-10px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes typing {
    0%, 60%, 100% { transform: translateY(0); }
    30% { transform: translateY(-6px); }
  }
  @keyframes popIn {
    from { opacity: 0; transform: scale(0.92) translateY(8px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes shimmer {
    from { background-position: -200% center; }
    to { background-position: 200% center; }
  }
`;

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
function LandingPage({ onSubmit }) {
  const [form, setForm] = useState({
    projectType: "",
    zip: "",
    description: "",
    name: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.projectType) e.projectType = "Select a project type";
    if (!form.zip || form.zip.length < 5) e.zip = "Enter a valid zip code";
    if (!form.name.trim()) e.name = "Enter your name";
    if (!form.email.includes("@")) e.email = "Enter a valid email";
    if (!form.phone || form.phone.length < 10) e.phone = "Enter a valid phone number";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    onSubmit(form);
  };

  const services = [
    { icon: "🔧", name: "Plumbing", desc: "Leaks, installs & repiping" },
    { icon: "🏠", name: "Roofing", desc: "Repair, replace & inspect" },
    { icon: "🪵", name: "Remodeling", desc: "Kitchen, bath & beyond" },
    { icon: "⚡", name: "Electrical", desc: "Panels, wiring & more" },
    { icon: "❄️", name: "HVAC", desc: "AC, heating & air quality" },
    { icon: "🎨", name: "Painting", desc: "Interior & exterior" },
  ];

  const steps = [
    { n: "01", title: "Describe your project", desc: "Tell us what you need in 30 seconds. No lengthy forms." },
    { n: "02", title: "Get matched instantly", desc: "We surface 1–3 verified pros who actually do your work." },
    { n: "03", title: "Chat & hire directly", desc: "Message contractors, get quotes, and hire — all in one place." },
  ];

  const trust = [
    { icon: <Icon.Shield />, title: "License verified", desc: "Every contractor is license-checked before they join." },
    { icon: <Icon.Star filled />, title: "Review-rated", desc: "Real reviews from real homeowners, no fakes." },
    { icon: <Icon.Bolt />, title: "Fast response", desc: "Average first reply in under 15 minutes." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)" }}>
      <style>{globalStyles}</style>

      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(250,248,244,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 24px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, background: "var(--sage)",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <Icon.Check />
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 500, color: "var(--ink)" }}>
              TrueContractor
            </span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button
              onClick={() => onSubmit(null, "contractor")}
              style={{
                padding: "8px 18px", borderRadius: 8, border: "1.5px solid var(--border)",
                background: "transparent", color: "var(--ink-light)", fontFamily: "var(--font-body)",
                fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.borderColor = "var(--sage)"; e.target.style.color = "var(--sage)"; }}
              onMouseLeave={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--ink-light)"; }}
            >
              Contractor login
            </button>
            <button
              onClick={() => document.getElementById("start-form").scrollIntoView({ behavior: "smooth" })}
              style={{
                padding: "8px 20px", borderRadius: 8, background: "var(--sage)",
                color: "#fff", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500,
                border: "none", cursor: "pointer", transition: "all 0.2s",
              }}
              onMouseEnter={e => e.target.style.background = "var(--sage-light)"}
              onMouseLeave={e => e.target.style.background = "var(--sage)"}
            >
              Start project
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div style={{ animation: "fadeUp 0.8s ease both" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "var(--sage-pale)", color: "var(--sage)",
              borderRadius: 100, padding: "5px 14px", fontSize: 13, fontWeight: 500,
              marginBottom: 28, border: "1px solid rgba(45,90,71,0.15)"
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--sage)", animation: "pulse 2s infinite" }} />
              1–3 matched pros. Not 20 spammers.
            </div>
            <h1 style={{
              fontFamily: "var(--font-display)", fontSize: "clamp(38px, 5vw, 58px)",
              fontWeight: 400, lineHeight: 1.15, color: "var(--ink)", marginBottom: 22,
              letterSpacing: "-0.02em"
            }}>
              Find the right contractor.<br />
              <em style={{ color: "var(--sage)", fontStyle: "italic" }}>No spam. No hassle.</em>
            </h1>
            <p style={{ fontSize: 18, color: "var(--ink-light)", lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
              Get matched with 1–3 trusted pros in your area and chat with them instantly — like texting a friend.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                onClick={() => document.getElementById("start-form").scrollIntoView({ behavior: "smooth" })}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "14px 28px", borderRadius: 12, background: "var(--sage)",
                  color: "#fff", fontFamily: "var(--font-body)", fontSize: 16, fontWeight: 500,
                  border: "none", cursor: "pointer", transition: "all 0.25s",
                  boxShadow: "0 4px 14px rgba(45,90,71,0.3)"
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "var(--sage-light)"; e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(45,90,71,0.35)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "var(--sage)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(45,90,71,0.3)"; }}
              >
                Start Your Project <Icon.Arrow />
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--ink-muted)", fontSize: 14 }}>
                <Icon.Check /> Free — no credit card
              </div>
            </div>

            {/* Social proof */}
            <div style={{ marginTop: 44, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ display: "flex" }}>
                {["#2d5a47", "#1e3a6e", "#7a3b1e", "#c4622a"].map((c, i) => (
                  <div key={i} style={{
                    width: 34, height: 34, borderRadius: "50%",
                    background: c, border: "2px solid var(--cream)",
                    marginLeft: i === 0 ? 0 : -10,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", fontSize: 12, fontWeight: 600
                  }}>
                    {["M", "S", "D", "R"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div style={{ display: "flex", gap: 2, color: "#f0a030" }}>
                  {[1,2,3,4,5].map(i => <Icon.Star key={i} filled />)}
                </div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>4.9 from 2,300+ homeowners</div>
              </div>
            </div>
          </div>

          {/* Floating chat preview */}
          <div style={{ animation: "fadeUp 0.8s ease 0.2s both", position: "relative" }}>
            <div style={{
              background: "#fff", borderRadius: var_radius_lg(),
              boxShadow: "var(--shadow-lg)", border: "1px solid var(--border)",
              overflow: "hidden", maxWidth: 380, marginLeft: "auto"
            }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--sage)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14, fontWeight: 600 }}>MR</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, color: "var(--ink)" }}>Marcus Reid</div>
                  <div style={{ fontSize: 12, color: "var(--sage)", display: "flex", alignItems: "center", gap: 4 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--sage)" }} /> Online now
                  </div>
                </div>
                <div style={{ marginLeft: "auto", background: "var(--sage-pale)", borderRadius: 20, padding: "3px 10px", fontSize: 12, color: "var(--sage)", fontWeight: 500 }}>⭐ 4.9</div>
              </div>
              <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ alignSelf: "flex-start", background: "var(--paper)", borderRadius: "4px 16px 16px 16px", padding: "10px 14px", fontSize: 14, color: "var(--ink)", maxWidth: "85%", lineHeight: 1.5 }}>
                  Hi! I saw your project request. I can definitely help with this plumbing issue 🔧
                </div>
                <div style={{ alignSelf: "flex-end", background: "var(--sage)", borderRadius: "16px 4px 16px 16px", padding: "10px 14px", fontSize: 14, color: "#fff", maxWidth: "80%", lineHeight: 1.5 }}>
                  Great! How soon can you come by?
                </div>
                {/* Quote card */}
                <div style={{ background: "var(--amber-pale)", border: "1.5px solid rgba(196,98,42,0.2)", borderRadius: 12, padding: "12px 14px" }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "var(--amber)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>📋 Estimate</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "var(--ink)", fontFamily: "var(--font-display)" }}>$385 – $450</div>
                  <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>Pipe repair + same-day service</div>
                  <div style={{ marginTop: 10, display: "flex", gap: 6 }}>
                    <button style={{ flex: 1, padding: "7px", borderRadius: 8, background: "var(--sage)", color: "#fff", border: "none", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Accept</button>
                    <button style={{ flex: 1, padding: "7px", borderRadius: 8, background: "transparent", color: "var(--ink-muted)", border: "1px solid var(--border)", fontSize: 12, cursor: "pointer" }}>Negotiate</button>
                  </div>
                </div>
                {/* Typing indicator */}
                <div style={{ alignSelf: "flex-start", background: "var(--paper)", borderRadius: "4px 16px 16px 16px", padding: "12px 16px", display: "flex", gap: 4, alignItems: "center" }}>
                  {[0, 0.2, 0.4].map((d, i) => (
                    <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--ink-muted)", animation: `typing 1.2s ease infinite ${d}s` }} />
                  ))}
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div style={{
              position: "absolute", top: -16, right: -16,
              background: "#fff", borderRadius: 12, padding: "10px 14px",
              boxShadow: "var(--shadow-md)", border: "1px solid var(--border)",
              display: "flex", alignItems: "center", gap: 8, fontSize: 13,
              animation: "fadeIn 1s ease 0.8s both"
            }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} />
              <span style={{ color: "var(--ink-light)", fontWeight: 500 }}>3 pros matched</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: "var(--paper)", padding: "80px 24px", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 11, letterSpacing: "0.15em", color: "var(--sage)", textTransform: "uppercase", marginBottom: 12 }}>How it works</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 400, color: "var(--ink)" }}>Three steps to your perfect contractor</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ animation: `fadeUp 0.6s ease ${i * 0.15}s both` }}>
                <div style={{ fontSize: 40, fontFamily: "var(--font-display)", fontWeight: 300, color: "var(--border)", lineHeight: 1, marginBottom: 16 }}>{s.n}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, color: "var(--ink)", marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: "var(--ink-muted)", fontSize: 15, lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 11, letterSpacing: "0.15em", color: "var(--sage)", textTransform: "uppercase", marginBottom: 12 }}>Services</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 38px)", fontWeight: 400, color: "var(--ink)" }}>What do you need done?</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {services.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  setForm(f => ({ ...f, projectType: s.name }));
                  document.getElementById("start-form").scrollIntoView({ behavior: "smooth" });
                }}
                style={{
                  background: "#fff", border: "1.5px solid var(--border)", borderRadius: "var(--radius)",
                  padding: "24px 20px", textAlign: "left", cursor: "pointer",
                  transition: "all 0.2s", fontFamily: "var(--font-body)",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--sage)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "var(--shadow-md)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 16, color: "var(--ink)", marginBottom: 4 }}>{s.name}</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>{s.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section style={{ background: "var(--sage)", padding: "70px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }}>
            {trust.map((t, i) => (
              <div key={i} style={{ color: "#fff", display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: 10, flexShrink: 0 }}>{t.icon}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 17, marginBottom: 6 }}>{t.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, lineHeight: 1.6 }}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="start-form" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 400, color: "var(--ink)", marginBottom: 12 }}>Start your project</h2>
            <p style={{ color: "var(--ink-muted)", fontSize: 16 }}>Takes 60 seconds. Hear back in minutes.</p>
          </div>
          <div style={{ background: "#fff", borderRadius: "var(--radius-lg)", padding: "40px", boxShadow: "var(--shadow-lg)", border: "1px solid var(--border)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <FormField label="Project type" error={errors.projectType} style={{ gridColumn: "1 / -1" }}>
                <select
                  value={form.projectType}
                  onChange={e => { setForm(f => ({ ...f, projectType: e.target.value })); setErrors(er => ({ ...er, projectType: null })); }}
                  style={selectStyle(errors.projectType)}
                >
                  <option value="">Select a project type…</option>
                  {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </FormField>

              <FormField label="Zip code" error={errors.zip}>
                <input
                  placeholder="e.g. 92101"
                  value={form.zip}
                  maxLength={5}
                  onChange={e => { setForm(f => ({ ...f, zip: e.target.value })); setErrors(er => ({ ...er, zip: null })); }}
                  style={inputStyle(errors.zip)}
                />
              </FormField>

              <FormField label="Your name" error={errors.name}>
                <input
                  placeholder="Full name"
                  value={form.name}
                  onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: null })); }}
                  style={inputStyle(errors.name)}
                />
              </FormField>

              <FormField label="Email" error={errors.email}>
                <input
                  placeholder="you@email.com"
                  type="email"
                  value={form.email}
                  onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: null })); }}
                  style={inputStyle(errors.email)}
                />
              </FormField>

              <FormField label="Phone" error={errors.phone}>
                <input
                  placeholder="(555) 000-0000"
                  type="tel"
                  value={form.phone}
                  onChange={e => { setForm(f => ({ ...f, phone: e.target.value })); setErrors(er => ({ ...er, phone: null })); }}
                  style={inputStyle(errors.phone)}
                />
              </FormField>

              <FormField label="Brief description" error={errors.description} style={{ gridColumn: "1 / -1" }}>
                <textarea
                  placeholder="Describe what you need done… (optional but helps us match better)"
                  value={form.description}
                  rows={3}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  style={{ ...inputStyle(), resize: "vertical", minHeight: 80 }}
                />
              </FormField>
            </div>

            <button
              onClick={handleSubmit}
              disabled={submitting}
              style={{
                width: "100%", marginTop: 24, padding: "15px",
                background: submitting ? "var(--border)" : "var(--sage)",
                color: submitting ? "var(--ink-muted)" : "#fff",
                border: "none", borderRadius: 12,
                fontFamily: "var(--font-body)", fontSize: 16, fontWeight: 600,
                cursor: submitting ? "default" : "pointer", transition: "all 0.25s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                boxShadow: submitting ? "none" : "0 4px 14px rgba(45,90,71,0.3)"
              }}
            >
              {submitting ? (
                <>
                  <div style={{ width: 18, height: 18, border: "2px solid var(--ink-muted)", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  Matching you with contractors…
                </>
              ) : (
                <>Get matched now <Icon.Arrow /></>
              )}
            </button>
            <p style={{ textAlign: "center", color: "var(--ink-muted)", fontSize: 13, marginTop: 14 }}>
              🔒 Your info is never sold or shared.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid var(--border)", padding: "32px 24px", textAlign: "center", color: "var(--ink-muted)", fontSize: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "var(--sage)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon.Check />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 500, color: "var(--ink)" }}>TrueContractor</span>
        </div>
        <p>© 2025 TrueContractor. Trusted connections, real results.</p>
      </footer>
    </div>
  );
}

function var_radius_lg() { return "20px"; }

function FormField({ label, error, children, style }) {
  return (
    <div style={style}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 6, letterSpacing: "0.01em" }}>{label}</label>
      {children}
      {error && <div style={{ fontSize: 12, color: "#d94f4f", marginTop: 4 }}>⚠ {error}</div>}
    </div>
  );
}

function inputStyle(error) {
  return {
    width: "100%", padding: "11px 14px",
    border: `1.5px solid ${error ? "#d94f4f" : "var(--border)"}`,
    borderRadius: 10, fontFamily: "var(--font-body)", fontSize: 15,
    color: "var(--ink)", background: error ? "#fff8f8" : "#fff",
    outline: "none", transition: "border-color 0.2s",
  };
}

function selectStyle(error) {
  return { ...inputStyle(error), appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238a857d' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center" };
}

// ─── MATCHING SCREEN ──────────────────────────────────────────────────────────
function MatchingScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const steps = ["Verifying your zip code…", "Searching vetted contractors…", "Checking availability…", "Finalizing your matches!"];

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => {
        if (s >= steps.length - 1) { clearInterval(timer); setTimeout(onComplete, 800); return s; }
        return s + 1;
      });
    }, 700);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "var(--cream)", padding: 24,
    }}>
      <style>{globalStyles}</style>
      <div style={{ textAlign: "center", maxWidth: 420, animation: "fadeIn 0.5s ease" }}>
        <div style={{ width: 64, height: 64, margin: "0 auto 32px", background: "var(--sage)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 28, height: 28, border: "3px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.9s linear infinite" }} />
        </div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 400, color: "var(--ink)", marginBottom: 32 }}>Finding your perfect match</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
              borderRadius: 10, background: i <= step ? "var(--sage-pale)" : "transparent",
              border: `1px solid ${i <= step ? "rgba(45,90,71,0.2)" : "var(--border)"}`,
              transition: "all 0.4s ease",
              opacity: i > step ? 0.4 : 1,
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: "50%",
                background: i < step ? "var(--sage)" : i === step ? "transparent" : "var(--border)",
                border: i === step ? "2px solid var(--sage)" : "none",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, transition: "all 0.4s",
              }}>
                {i < step && <div style={{ color: "#fff", fontSize: 10 }}>✓</div>}
                {i === step && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--sage)", animation: "pulse 1s infinite" }} />}
              </div>
              <span style={{ fontSize: 14, color: i <= step ? "var(--ink)" : "var(--ink-muted)", fontWeight: i === step ? 500 : 400 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD (HOMEOWNER) ────────────────────────────────────────────────────
function HomeownerDashboard({ project, onBack, onSwitchToContractor }) {
  const [selectedContractor, setSelectedContractor] = useState(CONTRACTORS[0]);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState({});
  const [unread, setUnread] = useState({ 2: 1, 3: 1 });
  const [showProfile, setShowProfile] = useState(false);
  const [acceptedQuote, setAcceptedQuote] = useState(null);
  const [quotesPending, setQuotesPending] = useState({ 1: false });
  const messagesEndRef = useRef(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => { scrollToBottom(); }, [messages, selectedContractor]);

  // Simulate incoming quote from Marcus after 3 seconds
  useEffect(() => {
    const t = setTimeout(() => {
      const quoteMsg = {
        id: Date.now(),
        from: "contractor",
        type: "quote",
        price: "$385 – $450",
        description: project?.projectType || "Project repair & service",
        timeline: "Available this Thursday",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages(m => ({ ...m, 1: [...(m[1] || []), quoteMsg] }));
      setQuotesPending(q => ({ ...q, 1: true }));
      if (selectedContractor?.id !== 1) {
        setUnread(u => ({ ...u, 1: (u[1] || 0) + 1 }));
        showNotification("Marcus Reid sent you a quote!");
      }
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  // Sofia sends a message after 5 seconds
  useEffect(() => {
    const t = setTimeout(() => {
      const msg = {
        id: Date.now(),
        from: "contractor",
        type: "text",
        text: "I reviewed your request and I'm confident I can help. I have a crew available as early as this week.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages(m => ({ ...m, 2: [...(m[2] || []), msg] }));
      if (selectedContractor?.id !== 2) {
        setUnread(u => ({ ...u, 2: (u[2] || 0) + 1 }));
        showNotification("Sofia Alvarez sent you a message!");
      }
    }, 5000);
    return () => clearTimeout(t);
  }, []);

  const showNotification = (text) => {
    setNotification(text);
    setTimeout(() => setNotification(null), 4000);
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const msg = {
      id: Date.now(),
      from: "homeowner",
      type: "text",
      text: input,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages(m => ({ ...m, [selectedContractor.id]: [...(m[selectedContractor.id] || []), msg] }));
    setInput("");
    // Simulate typing indicator then reply
    setTimeout(() => {
      setTyping(t => ({ ...t, [selectedContractor.id]: true }));
      setTimeout(() => {
        setTyping(t => ({ ...t, [selectedContractor.id]: false }));
        const replies = [
          "Sounds good! I'll get back to you shortly with more details.",
          "Perfect, let me check my schedule and confirm.",
          "Great question — yes, that's definitely included in the scope.",
          "Happy to help! I'll need to see the space in person first.",
        ];
        const reply = {
          id: Date.now() + 1,
          from: "contractor",
          type: "text",
          text: replies[Math.floor(Math.random() * replies.length)],
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages(m => ({ ...m, [selectedContractor.id]: [...(m[selectedContractor.id] || []), reply] }));
      }, 2200);
    }, 800);
  };

  const selectContractor = (c) => {
    setSelectedContractor(c);
    setUnread(u => ({ ...u, [c.id]: 0 }));
    setMobileSidebarOpen(false);
  };

  const totalUnread = Object.values(unread).reduce((a, b) => a + b, 0);
  const currentMessages = messages[selectedContractor?.id] || [];

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", display: "flex", flexDirection: "column" }}>
      <style>{globalStyles}</style>

      {/* Notification toast */}
      {notification && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 1000,
          background: "var(--ink)", color: "#fff", padding: "12px 20px",
          borderRadius: 12, fontSize: 14, fontWeight: 500,
          boxShadow: "var(--shadow-lg)", animation: "popIn 0.3s ease",
          maxWidth: 320, display: "flex", alignItems: "center", gap: 8
        }}>
          🔔 {notification}
        </div>
      )}

      {/* Header */}
      <div style={{
        background: "#fff", borderBottom: "1px solid var(--border)",
        padding: "0 24px", height: 60, display: "flex", alignItems: "center",
        justifyContent: "space-between", flexShrink: 0, position: "sticky", top: 0, zIndex: 50
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ink-muted)", display: "flex", padding: 4 }}>
            <Icon.Back />
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: "var(--sage)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon.Check />
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 500 }}>TrueContractor</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ background: "var(--sage-pale)", borderRadius: 8, padding: "4px 12px", fontSize: 13, color: "var(--sage)", fontWeight: 500 }}>
            {project?.projectType || "Your Project"} · {project?.zip || "—"}
          </div>
          {totalUnread > 0 && (
            <div style={{ background: "var(--amber)", color: "#fff", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>
              {totalUnread}
            </div>
          )}
          <button
            onClick={onSwitchToContractor}
            style={{
              padding: "6px 14px", borderRadius: 8, border: "1.5px solid var(--border)",
              background: "transparent", color: "var(--ink-light)", fontFamily: "var(--font-body)",
              fontSize: 13, fontWeight: 500, cursor: "pointer",
            }}
          >
            Contractor view →
          </button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden", maxHeight: "calc(100vh - 60px)" }}>
        {/* Sidebar */}
        <div style={{
          width: 300, flexShrink: 0, borderRight: "1px solid var(--border)",
          background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden"
        }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>Your matches</div>
            <div style={{ fontSize: 13, color: "var(--ink-light)", display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--sage)" }} />
              3 vetted contractors found
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto" }}>
            {CONTRACTORS.map((c) => {
              const lastMsg = messages[c.id]?.slice(-1)[0];
              const isSelected = selectedContractor?.id === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => selectContractor(c)}
                  style={{
                    width: "100%", padding: "14px 20px", display: "flex", gap: 12, alignItems: "center",
                    background: isSelected ? "var(--sage-pale)" : "transparent",
                    borderLeft: isSelected ? "3px solid var(--sage)" : "3px solid transparent",
                    border: "none", borderBottom: "1px solid var(--border)", cursor: "pointer",
                    textAlign: "left", transition: "all 0.15s",
                  }}
                >
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: "50%",
                      background: c.avatarColor, color: "#fff",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 700
                    }}>{c.avatar}</div>
                    {c.online && (
                      <div style={{ position: "absolute", bottom: 1, right: 1, width: 10, height: 10, borderRadius: "50%", background: "#22c55e", border: "2px solid #fff" }} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontWeight: 600, fontSize: 14, color: "var(--ink)" }}>{c.name}</span>
                      {unread[c.id] > 0 && (
                        <span style={{ background: "var(--sage)", color: "#fff", borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{unread[c.id]}</span>
                      )}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {lastMsg?.type === "quote" ? "💰 Sent a quote" : lastMsg?.text || "…"}
                    </div>
                    <div style={{ display: "flex", gap: 6, marginTop: 4, alignItems: "center" }}>
                      <span style={{ color: "#f0a030", display: "flex", gap: 1 }}><Icon.Star filled /></span>
                      <span style={{ fontSize: 11, color: "var(--ink-muted)" }}>{c.rating} · {c.specialty}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          {acceptedQuote && (
            <div style={{ padding: "14px 20px", background: "var(--sage-pale)", borderTop: "1px solid rgba(45,90,71,0.15)" }}>
              <div style={{ fontSize: 13, color: "var(--sage)", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                <Icon.Checkmark /> Quote accepted from {acceptedQuote.name}
              </div>
            </div>
          )}
        </div>

        {/* Chat area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Chat header */}
          <div style={{
            padding: "12px 24px", borderBottom: "1px solid var(--border)",
            background: "#fff", display: "flex", alignItems: "center", gap: 14
          }}>
            <div style={{ position: "relative" }}>
              <div style={{
                width: 42, height: 42, borderRadius: "50%",
                background: selectedContractor.avatarColor,
                color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, fontWeight: 700
              }}>{selectedContractor.avatar}</div>
              {selectedContractor.online && <div style={{ position: "absolute", bottom: 1, right: 1, width: 10, height: 10, borderRadius: "50%", background: "#22c55e", border: "2px solid #fff" }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: "var(--ink)" }}>{selectedContractor.name}</div>
              <div style={{ fontSize: 12, color: "var(--ink-muted)", display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 3 }}><Icon.MapPin />{selectedContractor.location}</span>
                <span>·</span>
                <span style={{ display: "flex", alignItems: "center", gap: 3 }}><Icon.Clock />{selectedContractor.responseTime}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ background: "var(--sage-pale)", color: "var(--sage)", borderRadius: 20, padding: "4px 10px", fontSize: 12, fontWeight: 500 }}>
                ⭐ {selectedContractor.rating}
              </div>
              <button
                onClick={() => setShowProfile(p => !p)}
                style={{
                  padding: "6px 14px", borderRadius: 8, background: "transparent",
                  border: "1.5px solid var(--border)", color: "var(--ink-muted)",
                  fontSize: 12, fontWeight: 500, cursor: "pointer", display: "flex", gap: 4, alignItems: "center"
                }}
              >
                <Icon.Eye /> Profile
              </button>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: 8, background: "var(--cream)" }}>
            {currentMessages.map((msg, i) => (
              <MessageBubble key={msg.id} msg={msg} contractor={selectedContractor} onAccept={() => { setAcceptedQuote(selectedContractor); setQuotesPending(q => ({ ...q, [selectedContractor.id]: false })); showNotification("Quote accepted! We'll notify the contractor."); }} accepted={acceptedQuote?.id === selectedContractor.id} />
            ))}
            {typing[selectedContractor.id] && (
              <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: selectedContractor.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{selectedContractor.avatar}</div>
                <div style={{ background: "#fff", borderRadius: "4px 16px 16px 16px", padding: "12px 16px", display: "flex", gap: 4, alignItems: "center", boxShadow: "var(--shadow-sm)" }}>
                  {[0, 0.2, 0.4].map((d, j) => (
                    <div key={j} style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--ink-muted)", animation: `typing 1.2s ease infinite ${d}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border)", background: "#fff" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
                placeholder="Type a message…"
                style={{
                  flex: 1, padding: "12px 16px", borderRadius: 12,
                  border: "1.5px solid var(--border)", fontFamily: "var(--font-body)",
                  fontSize: 15, color: "var(--ink)", outline: "none",
                  background: "var(--paper)",
                }}
              />
              <button
                onClick={sendMessage}
                style={{
                  width: 46, height: 46, borderRadius: 12, background: input.trim() ? "var(--sage)" : "var(--border)",
                  border: "none", cursor: input.trim() ? "pointer" : "default",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: input.trim() ? "#fff" : "var(--ink-muted)", transition: "all 0.2s", flexShrink: 0
                }}
              >
                <Icon.Send />
              </button>
            </div>
          </div>
        </div>

        {/* Profile panel */}
        {showProfile && (
          <div style={{
            width: 280, flexShrink: 0, borderLeft: "1px solid var(--border)",
            background: "#fff", overflowY: "auto",
            animation: "slideIn 0.25s ease"
          }}>
            <div style={{ padding: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: "var(--ink)" }}>Contractor Profile</div>
                <button onClick={() => setShowProfile(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ink-muted)" }}><Icon.X /></button>
              </div>
              <ContractorProfileCard contractor={selectedContractor} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MessageBubble({ msg, contractor, onAccept, accepted }) {
  const isHomeowner = msg.from === "homeowner";
  if (msg.type === "quote") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-start", animation: "popIn 0.3s ease" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: contractor.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{contractor.avatar}</div>
          <div style={{ background: "#fff", borderRadius: "4px 16px 16px 16px", boxShadow: "var(--shadow-md)", border: "1.5px solid var(--border)", overflow: "hidden", maxWidth: 300 }}>
            <div style={{ background: "var(--amber)", padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 }}>
              <Icon.Quote />
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 13, letterSpacing: "0.05em", textTransform: "uppercase" }}>Estimate</span>
            </div>
            <div style={{ padding: "16px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 500, color: "var(--ink)", marginBottom: 4 }}>{msg.price}</div>
              <div style={{ fontSize: 14, color: "var(--ink-light)", marginBottom: 4 }}>{msg.description}</div>
              <div style={{ fontSize: 13, color: "var(--ink-muted)", display: "flex", alignItems: "center", gap: 5 }}>
                <Icon.Clock />{msg.timeline}
              </div>
              {!accepted ? (
                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <button
                    onClick={onAccept}
                    style={{
                      flex: 1, padding: "9px", borderRadius: 10,
                      background: "var(--sage)", color: "#fff", border: "none",
                      fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 5
                    }}
                  >
                    <Icon.Checkmark /> Accept quote
                  </button>
                  <button style={{ flex: 1, padding: "9px", borderRadius: 10, background: "transparent", color: "var(--ink-muted)", border: "1.5px solid var(--border)", fontFamily: "var(--font-body)", fontSize: 13, cursor: "pointer" }}>
                    Discuss
                  </button>
                </div>
              ) : (
                <div style={{ marginTop: 12, padding: "8px 12px", background: "var(--sage-pale)", borderRadius: 8, display: "flex", alignItems: "center", gap: 6, color: "var(--sage)", fontSize: 13, fontWeight: 600 }}>
                  <Icon.Checkmark /> Quote accepted
                </div>
              )}
            </div>
          </div>
        </div>
        <div style={{ marginLeft: 38, fontSize: 11, color: "var(--ink-muted)" }}>{msg.time}</div>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2, alignItems: isHomeowner ? "flex-end" : "flex-start", animation: "popIn 0.25s ease" }}>
      <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
        {!isHomeowner && (
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: contractor.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{contractor.avatar}</div>
        )}
        <div style={{
          maxWidth: 360, padding: "11px 15px", fontSize: 15, lineHeight: 1.55,
          borderRadius: isHomeowner ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
          background: isHomeowner ? "var(--sage)" : "#fff",
          color: isHomeowner ? "#fff" : "var(--ink)",
          boxShadow: "var(--shadow-sm)",
        }}>
          {msg.text}
        </div>
      </div>
      <div style={{ marginLeft: isHomeowner ? 0 : 38, fontSize: 11, color: "var(--ink-muted)" }}>{msg.time}</div>
    </div>
  );
}

function ContractorProfileCard({ contractor }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: contractor.avatarColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, margin: "0 auto 12px" }}>{contractor.avatar}</div>
        <div style={{ fontWeight: 700, fontSize: 17, color: "var(--ink)" }}>{contractor.name}</div>
        <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>{contractor.company}</div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "var(--sage-pale)", color: "var(--sage)", borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 600, marginTop: 8 }}>
          ✓ Verified Pro
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          { label: "Rating", value: `⭐ ${contractor.rating}` },
          { label: "Reviews", value: contractor.reviews },
          { label: "Years exp.", value: `${contractor.years} yrs` },
          { label: "Specialty", value: contractor.specialty },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: "var(--paper)", borderRadius: 10, padding: "10px", textAlign: "center" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)" }}>{value}</div>
            <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>About</div>
        <p style={{ fontSize: 13, color: "var(--ink-light)", lineHeight: 1.65 }}>{contractor.bio}</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--ink-muted)" }}>
        <Icon.Clock /> {contractor.responseTime}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--ink-muted)" }}>
        <Icon.MapPin /> {contractor.location}
      </div>
    </div>
  );
}

// ─── CONTRACTOR DASHBOARD ─────────────────────────────────────────────────────
function ContractorDashboard({ onBack }) {
  const contractor = CONTRACTORS[0]; // Viewing as Marcus
  const [selectedLead, setSelectedLead] = useState(null);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([
    { id: 1, from: "homeowner", text: "Hi, I have a leaking pipe under my kitchen sink. It's been dripping for a few days and I need it fixed ASAP.", time: "10:00 AM" },
    { id: 2, from: "homeowner", text: "I'm in zip 92101, San Diego. What are your rates?", time: "10:01 AM" },
  ]);
  const [quoteModal, setQuoteModal] = useState(false);
  const [quoteForm, setQuoteForm] = useState({ price: "", timeline: "", notes: "" });
  const [sentQuote, setSentQuote] = useState(false);
  const messagesEndRef = useRef(null);

  const leads = [
    {
      id: 1,
      homeowner: "Alex K.",
      project: "Plumbing",
      desc: "Leaking pipe under kitchen sink",
      zip: "92101",
      status: "new",
      received: "10 min ago",
      urgency: "Urgent",
    },
    {
      id: 2,
      homeowner: "Priya M.",
      project: "General Repair",
      desc: "Multiple small repairs needed",
      zip: "92103",
      status: "viewed",
      received: "1 hr ago",
      urgency: "This week",
    },
  ];

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMsgs(m => [...m, { id: Date.now(), from: "contractor", text: input, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
    setInput("");
  };

  const sendQuote = () => {
    setQuoteModal(false);
    setSentQuote(true);
    setMsgs(m => [...m, { id: Date.now(), from: "contractor", type: "quoteSent", price: quoteForm.price, timeline: quoteForm.timeline, notes: quoteForm.notes, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)" }}>
      <style>{globalStyles}</style>

      {/* Header */}
      <div style={{
        background: "var(--ink)", color: "#fff", padding: "0 24px",
        height: 60, display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button onClick={onBack} style={{ background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", color: "#fff", borderRadius: 8, padding: "6px 12px", fontSize: 13 }}>
            ← Back to home
          </button>
          <div style={{ height: 20, width: 1, background: "rgba(255,255,255,0.15)" }} />
          <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 400, color: "rgba(255,255,255,0.9)" }}>Contractor Portal</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: contractor.avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff" }}>{contractor.avatar}</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{contractor.name}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{contractor.company}</div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px", display: "grid", gridTemplateColumns: "320px 1fr", gap: 24 }}>
        {/* Lead list */}
        <div>
          <div style={{ fontWeight: 700, fontSize: 13, color: "var(--ink-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Incoming leads</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {leads.map(lead => (
              <button
                key={lead.id}
                onClick={() => setSelectedLead(lead)}
                style={{
                  background: "#fff", borderRadius: "var(--radius)", padding: "16px",
                  border: `1.5px solid ${selectedLead?.id === lead.id ? "var(--sage)" : "var(--border)"}`,
                  textAlign: "left", cursor: "pointer", transition: "all 0.2s",
                  fontFamily: "var(--font-body)",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "var(--ink)" }}>{lead.homeowner}</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {lead.status === "new" && <span style={{ background: "#fee2e2", color: "#ef4444", borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>NEW</span>}
                    <span style={{ background: "var(--amber-pale)", color: "var(--amber)", borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{lead.urgency}</span>
                  </div>
                </div>
                <div style={{ fontSize: 14, color: "var(--ink-light)", marginBottom: 6 }}>{lead.project} · {lead.zip}</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.5 }}>{lead.desc}</div>
                <div style={{ marginTop: 10, fontSize: 11, color: "var(--ink-muted)", display: "flex", justifyContent: "space-between" }}>
                  <span>Received {lead.received}</span>
                  <span style={{ color: "var(--sage)", fontWeight: 500 }}>→ View</span>
                </div>
              </button>
            ))}
          </div>

          {/* Stats */}
          <div style={{ marginTop: 24, background: "#fff", borderRadius: "var(--radius)", padding: "16px", border: "1px solid var(--border)" }}>
            <div style={{ fontWeight: 700, fontSize: 12, color: "var(--ink-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Your stats</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[["Response rate", "97%"], ["Avg response", "8 min"], ["Jobs won", "42"], ["Rating", `⭐ ${contractor.rating}`]].map(([l, v]) => (
                <div key={l} style={{ background: "var(--paper)", borderRadius: 8, padding: "10px", textAlign: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: 17, color: "var(--ink)" }}>{v}</div>
                  <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat / lead detail */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0, background: "#fff", borderRadius: "var(--radius)", border: "1.5px solid var(--border)", overflow: "hidden" }}>
          {selectedLead ? (
            <>
              {/* Lead header */}
              <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 17, color: "var(--ink)" }}>{selectedLead.homeowner} — {selectedLead.project}</div>
                  <div style={{ fontSize: 13, color: "var(--ink-muted)", display: "flex", alignItems: "center", gap: 6 }}>
                    <Icon.MapPin />{selectedLead.zip} · {selectedLead.received}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {!sentQuote && (
                    <button
                      onClick={() => setQuoteModal(true)}
                      style={{
                        padding: "8px 18px", borderRadius: 10, background: "var(--amber)",
                        color: "#fff", border: "none", fontFamily: "var(--font-body)",
                        fontSize: 13, fontWeight: 600, cursor: "pointer",
                        display: "flex", alignItems: "center", gap: 6
                      }}
                    >
                      <Icon.Quote /> Send quote
                    </button>
                  )}
                  <button style={{ padding: "8px 16px", borderRadius: 10, background: "var(--sage)", color: "#fff", border: "none", fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    Accept lead
                  </button>
                  <button style={{ padding: "8px 16px", borderRadius: 10, background: "transparent", color: "var(--ink-muted)", border: "1.5px solid var(--border)", fontFamily: "var(--font-body)", fontSize: 13, cursor: "pointer" }}>
                    Decline
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: 8, background: "var(--cream)", minHeight: 320 }}>
                {msgs.map(msg => {
                  const isContractor = msg.from === "contractor";
                  if (msg.type === "quoteSent") {
                    return (
                      <div key={msg.id} style={{ display: "flex", justifyContent: "flex-end" }}>
                        <div style={{ background: "var(--amber-pale)", border: "1.5px solid rgba(196,98,42,0.25)", borderRadius: "16px 4px 16px 16px", padding: "14px 16px", maxWidth: 280 }}>
                          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--amber)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>📋 Estimate Sent</div>
                          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, color: "var(--ink)" }}>{msg.price ? `$${msg.price}` : "See notes"}</div>
                          <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>{msg.timeline}</div>
                          {msg.notes && <div style={{ fontSize: 13, color: "var(--ink-light)", marginTop: 6, lineHeight: 1.5 }}>{msg.notes}</div>}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div key={msg.id} style={{ display: "flex", justifyContent: isContractor ? "flex-end" : "flex-start" }}>
                      <div style={{
                        maxWidth: 360, padding: "11px 15px", fontSize: 14, lineHeight: 1.55,
                        borderRadius: isContractor ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                        background: isContractor ? "var(--ink)" : "#fff",
                        color: isContractor ? "#fff" : "var(--ink)",
                        boxShadow: "var(--shadow-sm)"
                      }}>{msg.text}</div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border)" }}>
                <div style={{ display: "flex", gap: 10 }}>
                  <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && sendMessage()}
                    placeholder="Reply to homeowner…"
                    style={{ flex: 1, padding: "11px 16px", borderRadius: 10, border: "1.5px solid var(--border)", fontFamily: "var(--font-body)", fontSize: 14, outline: "none" }}
                  />
                  <button onClick={sendMessage} style={{ width: 44, height: 44, borderRadius: 10, background: "var(--ink)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
                    <Icon.Send />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "var(--ink-muted)", gap: 12, padding: 40 }}>
              <Icon.Inbox />
              <div style={{ fontWeight: 600, color: "var(--ink)" }}>Select a lead to start chatting</div>
              <div style={{ fontSize: 14, textAlign: "center", maxWidth: 280, lineHeight: 1.6 }}>
                You have {leads.length} active leads. Click one to view details and message the homeowner.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quote modal */}
      {quoteModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(26,24,20,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={() => setQuoteModal(false)}>
          <div style={{ background: "#fff", borderRadius: "var(--radius-lg)", padding: "32px", width: "100%", maxWidth: 440, boxShadow: "var(--shadow-lg)", animation: "popIn 0.25s ease" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 400, color: "var(--ink)", marginBottom: 6 }}>Send an estimate</div>
            <div style={{ fontSize: 14, color: "var(--ink-muted)", marginBottom: 24 }}>This will appear as a formatted quote card in the chat.</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <FormField label="Estimated price ($)">
                <input value={quoteForm.price} onChange={e => setQuoteForm(f => ({ ...f, price: e.target.value }))} placeholder="e.g. 350 - 450" style={inputStyle()} />
              </FormField>
              <FormField label="Timeline / availability">
                <input value={quoteForm.timeline} onChange={e => setQuoteForm(f => ({ ...f, timeline: e.target.value }))} placeholder="e.g. Available Thursday, Nov 14" style={inputStyle()} />
              </FormField>
              <FormField label="Additional notes (optional)">
                <textarea value={quoteForm.notes} onChange={e => setQuoteForm(f => ({ ...f, notes: e.target.value }))} rows={2} placeholder="Any details about scope, materials, etc." style={{ ...inputStyle(), resize: "none" }} />
              </FormField>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <button onClick={sendQuote} style={{ flex: 1, padding: "12px", borderRadius: 10, background: "var(--amber)", color: "#fff", border: "none", fontFamily: "var(--font-body)", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Send estimate</button>
              <button onClick={() => setQuoteModal(false)} style={{ padding: "12px 20px", borderRadius: 10, background: "transparent", color: "var(--ink-muted)", border: "1.5px solid var(--border)", fontFamily: "var(--font-body)", fontSize: 15, cursor: "pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("landing"); // landing | matching | dashboard | contractor
  const [project, setProject] = useState(null);

  const handleFormSubmit = (form, mode) => {
    if (mode === "contractor") { setView("contractor"); return; }
    setProject(form);
    setView("matching");
  };

  if (view === "landing") return <LandingPage onSubmit={handleFormSubmit} />;
  if (view === "matching") return <MatchingScreen onComplete={() => setView("dashboard")} />;
  if (view === "dashboard") return <HomeownerDashboard project={project} onBack={() => setView("landing")} onSwitchToContractor={() => setView("contractor")} />;
  if (view === "contractor") return <ContractorDashboard onBack={() => setView("landing")} />;
  return null;
}
