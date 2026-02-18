"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const faqs = [
    {
      q: "Do you accept insurance?",
      a: "I am currently out-of-network with insurance providers, but I provide a monthly superbill that you can submit to your insurance for potential reimbursement. Many PPO plans offer partial reimbursement for out-of-network therapy. I'm happy to discuss fees and payment options during our consultation.",
    },
    {
      q: "What can I expect in the first session?",
      a: "The first session is a chance for us to get to know each other. We'll explore what brings you to therapy, your goals, and I'll answer any questions you have. There is no pressure to share more than you're comfortable with — we always move at your pace.",
    },
    {
      q: "How long does therapy typically last?",
      a: "This varies based on your goals and needs. Some clients experience meaningful progress in 8–16 sessions, while others benefit from longer-term support. We'll review your progress regularly and adjust our approach together as you grow.",
    },
    {
      q: "Do you offer telehealth sessions?",
      a: "Yes! I offer secure, HIPAA-compliant video therapy sessions for clients located anywhere in California. Many clients find telehealth just as effective as in-person therapy — and far more convenient for busy schedules.",
    },
    {
      q: "What therapeutic approaches do you use?",
      a: "I integrate evidence-based methods including Cognitive Behavioral Therapy (CBT), EMDR, mindfulness-based practices, and body-oriented (somatic) techniques. This allows me to address both the emotional and physiological sides of what you're experiencing.",
    },
    {
      q: "Do you work with trauma?",
      a: "Yes, trauma work is an important part of my practice. I work with adults who have experienced single-incident trauma as well as more complex, long-standing patterns from childhood, relationships, or chronic stress. My approach emphasizes safety, stabilization, and helping you feel regulated in daily life.",
    },
  ];

  const services = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
      title: "Anxiety & Panic Treatment",
      subtitle: "CBT · Mindfulness · Somatic Work",
      desc: "Many high-achieving people feel functional on the outside while quietly battling constant worry, tension, and a sense of always bracing for something to go wrong. Together we'll work to quiet that internal noise and build a steadier, more grounded daily life.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
        </svg>
      ),
      title: "Trauma Therapy & EMDR",
      subtitle: "EMDR · Body-Oriented · Stabilization",
      desc: "I work with adults navigating single-incident trauma and complex, long-standing patterns rooted in childhood, relationships, or chronic stress. My approach is carefully paced — always emphasizing safety, stabilization, and regulation before processing.",
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
        </svg>
      ),
      title: "Burnout & Perfectionism",
      subtitle: "For Entrepreneurs · Creatives · Professionals",
      desc: "Many entrepreneurs, creatives, and professionals arrive feeling disconnected from themselves after years of pushing through stress. Therapy becomes a space to slow down, reconnect, and build more sustainable ways of living and working — without losing your drive.",
    },
  ];

  return (
    <main
      style={{
        fontFamily: "'DM Sans', sans-serif",
        background: "#FAF8F5",
        color: "#1C1C1C",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        :root {
          --cream: #FAF8F5;
          --warm-white: #F5F2ED;
          --sand: #E8E0D4;
          --clay: #C4A882;
          --terracotta: #B07355;
          --deep: #3D2B1F;
          --dark: #1C1C1C;
          --muted: #7A6A5A;
        }

        html { scroll-behavior: smooth; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .serif { font-family: 'Cormorant Garamond', serif; }

        .nav-link {
          position: relative;
          color: var(--muted);
          text-decoration: none;
          font-size: 0.85rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: color 0.3s;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0; height: 1px;
          background: var(--terracotta);
          transition: width 0.3s;
        }
        .nav-link:hover { color: var(--terracotta); }
        .nav-link:hover::after { width: 100%; }

        .btn-primary {
          background: var(--terracotta);
          color: #fff;
          border: none;
          padding: 14px 32px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s;
        }
        .btn-primary:hover {
          background: var(--deep);
          transform: translateY(-1px);
        }

        .btn-outline {
          background: transparent;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.6);
          padding: 14px 32px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s;
        }
        .btn-outline:hover {
          background: rgba(255,255,255,0.15);
          border-color: #fff;
        }

        .service-card {
          background: #fff;
          border: 1px solid var(--sand);
          padding: 40px 36px;
          transition: all 0.4s;
          position: relative;
          overflow: hidden;
        }
        .service-card::before {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 3px;
          background: var(--terracotta);
          transition: width 0.4s;
        }
        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 60px rgba(60,40,20,0.1);
        }
        .service-card:hover::before { width: 100%; }

        .faq-item {
          border-bottom: 1px solid var(--sand);
        }
        .faq-btn {
          width: 100%;
          background: none;
          border: none;
          text-align: left;
          padding: 28px 0;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          font-family: 'DM Sans', sans-serif;
        }
        .faq-answer {
          overflow: hidden;
          transition: max-height 0.4s ease, padding 0.3s;
        }

        .office-img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .office-img-wrap {
          overflow: hidden;
        }
        .office-img-wrap:hover .office-img {
          transform: scale(1.04);
        }

        .credential-tag {
          display: inline-block;
          background: var(--warm-white);
          border: 1px solid var(--sand);
          color: var(--muted);
          font-size: 0.78rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 6px 14px;
          margin: 4px;
        }

        .section-label {
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--terracotta);
          font-weight: 500;
          margin-bottom: 16px;
          display: block;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-anim { animation: fadeUp 1s ease both; }
        .hero-anim-2 { animation: fadeUp 1s 0.2s ease both; }
        .hero-anim-3 { animation: fadeUp 1s 0.4s ease both; }

        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .mobile-menu {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: var(--deep);
            z-index: 999;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 36px;
          }
          .mobile-menu a {
            color: #fff;
            font-size: 1.5rem;
            text-decoration: none;
            font-family: 'Cormorant Garamond', serif;
            font-weight: 300;
          }
        }
      `}</style>

      {/* ── NAVIGATION ── */}
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 100,
          padding: "0 48px",
          height: "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(250,248,245,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid var(--sand)" : "none",
          transition: "all 0.4s",
        }}
      >
        {/* Logo */}
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
          <div style={{ fontSize: "1.3rem", color: scrolled ? "var(--deep)" : "#fff", letterSpacing: "0.02em", lineHeight: 1.2 }}>
            Dr. Maya Reynolds
          </div>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: scrolled ? "var(--terracotta)" : "rgba(255,255,255,0.7)", marginTop: 2 }}>
            PsyD · Licensed Clinical Psychologist
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hide-mobile" style={{ display: "flex", gap: "40px", alignItems: "center" }}>
          {["About", "Services", "Our Office", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="nav-link"
              style={{ color: scrolled ? "var(--muted)" : "rgba(255,255,255,0.85)" }}
            >
              {item}
            </a>
          ))}
          <button className="btn-primary" style={{ marginLeft: 8 }}>
            Book Consultation
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: scrolled ? "var(--deep)" : "#fff" }}
          className="mobile-menu-btn"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 24, right: 24, background: "none", border: "none", color: "#fff", cursor: "pointer" }}>
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {["About", "Services", "Our Office", "FAQ"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
          <button className="btn-primary">Book Consultation</button>
        </div>
      )}

      {/* ── HERO SECTION ── */}
      <section
        style={{
          position: "relative",
          height: "100vh",
          minHeight: "700px",
          display: "flex",
          alignItems: "flex-end",
          paddingBottom: "10vh",
        }}
      >
        {/* Background */}
        <div
          style={{
            position: "absolute", inset: 0,
            backgroundImage: "url('https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1800&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 30%",
          }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(30,18,10,0.82) 50%, rgba(30,18,10,0.3) 100%)",
          }}
        />

        {/* Decorative line */}
        <div style={{ position: "absolute", top: "50%", left: 48, width: 1, height: "30%", background: "rgba(255,255,255,0.2)", transform: "translateY(-50%)" }} />

        {/* Hero Content */}
        <div style={{ position: "relative", zIndex: 2, padding: "0 48px 0 80px", maxWidth: 800 }}>
          <span className="hero-anim" style={{ display: "block", fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--clay)", marginBottom: 24 }}>
            Therapy for Anxiety, Trauma & Burnout · Santa Monica, CA
          </span>
          <h1
            className="hero-anim-2 serif"
            style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 300, lineHeight: 1.1, color: "#fff", marginBottom: 28 }}
          >
            You Don't Have to Keep
            <em style={{ display: "block", fontStyle: "italic", color: "var(--clay)" }}>Holding It Together Alone.</em>
          </h1>
          <p
            className="hero-anim-3"
            style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, maxWidth: 520, marginBottom: 40 }}
          >
            Specialized therapy for high-achieving adults navigating anxiety, trauma, and burnout in Santa Monica and across California.
          </p>
          <div className="hero-anim-3" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button className="btn-primary">Schedule Free Consultation</button>
            <button className="btn-outline">Learn More</button>
          </div>
        </div>

        {/* Bottom stats bar */}
        <div
          style={{
            position: "absolute", bottom: 0, right: 0,
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.1)",
            padding: "24px 48px",
            display: "flex",
            gap: "48px",
          }}
          className="hide-mobile"
        >
          {[
            { val: "In-Person", label: "Santa Monica Office" },
            { val: "Telehealth", label: "All of California" },
            { val: "CBT · EMDR", label: "Evidence-Based" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ color: "var(--clay)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 500 }}>{s.val}</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── INTRO STRIP ── */}
      <section style={{ background: "var(--deep)", padding: "32px 48px", textAlign: "center" }}>
        <p style={{ color: "var(--clay)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.2rem", letterSpacing: "0.02em" }}>
          "My goal is not just symptom relief — but helping you develop insight, resilience, and a stronger relationship with yourself over time."
        </p>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 10 }}>— Dr. Maya Reynolds, PsyD</div>
      </section>

      {/* ── SERVICES SECTION ── */}
      <section
        id="services"
        style={{ padding: "120px 48px", background: "var(--cream)" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "start" }} className="services-grid">
            <div>
              <span className="section-label">Areas of Focus</span>
              <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, lineHeight: 1.2, color: "var(--deep)", marginBottom: 24 }}>
                How I Can Help You Heal
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "0.95rem", marginBottom: 32 }}>
                I work with adults who appear functional on the outside while quietly struggling. My approach combines depth-oriented work with practical, evidence-based tools.
              </p>
              <button className="btn-primary">View All Services</button>
            </div>

            <div style={{ display: "grid", gap: 20 }}>
              {services.map((s) => (
                <div key={s.title} className="service-card">
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>
                    <div style={{ color: "var(--terracotta)", flexShrink: 0, marginTop: 2 }}>
                      {s.icon}
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 16, flexWrap: "wrap", marginBottom: 10 }}>
                        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 500, color: "var(--deep)" }}>
                          {s.title}
                        </h3>
                        <span style={{ fontSize: "0.72rem", color: "var(--terracotta)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                          {s.subtitle}
                        </span>
                      </div>
                      <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.92rem" }}>{s.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .services-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          }
        `}</style>
      </section>

      {/* ── ABOUT SECTION ── */}
      <section
        id="about"
        style={{ padding: "120px 48px", background: "var(--warm-white)" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="about-grid">

            {/* Image side */}
            <div style={{ position: "relative" }}>
              <img
                src="/maya.jpg"
                alt="Dr. Maya Reynolds, PsyD"
                style={{ width: "100%", height: "600px", objectFit: "cover", objectPosition: "top", display: "block" }}
              />
              {/* Floating credential card */}
              <div
                style={{
                  position: "absolute",
                  bottom: -24, right: -24,
                  background: "var(--deep)",
                  padding: "28px 32px",
                  maxWidth: 260,
                }}
              >
                <div style={{ color: "var(--clay)", fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
                  Credentials
                </div>
                {[
                  "Licensed Clinical Psychologist",
                  "EMDR Certified",
                  "CBT & Somatic Approaches",
                  "California Licensed (CA PSY)",
                ].map((c) => (
                  <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <div style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--clay)", flexShrink: 0 }} />
                    <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.78rem", lineHeight: 1.4 }}>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Text side */}
            <div>
              <span className="section-label">About Dr. Reynolds</span>
              <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, lineHeight: 1.2, color: "var(--deep)", marginBottom: 32 }}>
                A Warm, Grounded Presence in Your Corner
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "0.95rem", marginBottom: 20 }}>
                I'm a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults who feel overwhelmed by anxiety, stress, or the lingering effects of past experiences.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "0.95rem", marginBottom: 20 }}>
                Many of the people I work with are high-achieving, thoughtful, and self-aware — but internally feel exhausted, stuck in overthinking, or emotionally on edge. My work often focuses on anxiety, panic, trauma, and burnout.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "0.95rem", marginBottom: 36 }}>
                I take a warm, collaborative, and grounded approach. Sessions are structured enough to feel supportive, while still leaving space for reflection and depth. I integrate CBT, EMDR, mindfulness-based practices, and body-oriented techniques to address both the emotional and physiological sides of what you're experiencing.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 40 }}>
                {["Anxiety & Panic", "Trauma & PTSD", "Burnout", "Perfectionism", "Life Transitions", "Complex Trauma"].map((tag) => (
                  <span key={tag} className="credential-tag">{tag}</span>
                ))}
              </div>
              <button className="btn-primary">Schedule a Consultation</button>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .about-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
          }
        `}</style>
      </section>

      {/* ── OUR OFFICE SECTION (CUSTOM NEW SECTION) ── */}
      <section
        id="our-office"
        style={{ padding: "120px 48px", background: "var(--cream)" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <span className="section-label">Where We Meet</span>
            <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, lineHeight: 1.2, color: "var(--deep)", marginBottom: 20 }}>
              A Calm Space for Healing
            </h2>
            <p style={{ color: "var(--muted)", maxWidth: 560, margin: "0 auto", lineHeight: 1.9, fontSize: "0.95rem" }}>
              My Santa Monica office is a quiet, private space designed to feel calm and grounding — with natural light and a comfortable, uncluttered environment. Clients often share that the space itself helps them feel more at ease when they arrive.
            </p>
          </div>

          {/* Office Images Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 16, marginBottom: 16 }} className="office-grid">
            <div className="office-img-wrap" style={{ gridRow: "span 2" }}>
              <img
                src="/office1.jpg"
                alt="Dr. Reynolds therapy office - Santa Monica"
                className="office-img"
                style={{ height: "660px" }}
              />
            </div>
            <div className="office-img-wrap">
              <img
                src="/office2.jpg"
                alt="Comfortable therapy seating area"
                className="office-img"
                style={{ height: "322px" }}
              />
            </div>
            <div className="office-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700&q=85"
                alt="Calm and private therapy space"
                className="office-img"
                style={{ height: "322px" }}
              />
            </div>
          </div>

          {/* Office info cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2, marginTop: 2 }} className="office-cards">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                ),
                title: "Our Location",
                text: "123rd Street 45 W\nSanta Monica, CA 90401\nEasy street parking & metro access",
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg>
                ),
                title: "The Space",
                text: "Private, soundproofed room\nNatural light & comfortable seating\nDesigned to feel calm & grounding",
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
                  </svg>
                ),
                title: "Telehealth Available",
                text: "Secure video sessions for all\nCalifornia residents\nHIPAA-compliant platform",
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  background: "var(--deep)",
                  padding: "40px 32px",
                  color: "#fff",
                }}
              >
                <div style={{ color: "var(--clay)", marginBottom: 16, width: 24, height: 24 }}>
                  {card.icon}
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontWeight: 500, marginBottom: 12 }}>
                  {card.title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem", lineHeight: 1.9, whiteSpace: "pre-line" }}>
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .office-grid { grid-template-columns: 1fr !important; }
            .office-cards { grid-template-columns: 1fr !important; }
            .office-img { height: 240px !important; }
          }
        `}</style>
      </section>

      {/* ── FAQ SECTION ── */}
      <section
        id="faq"
        style={{ padding: "120px 48px", background: "var(--warm-white)" }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <span className="section-label">Common Questions</span>
            <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, lineHeight: 1.2, color: "var(--deep)", marginBottom: 16 }}>
              Frequently Asked Questions
            </h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.95rem" }}>
              Everything you need to know before starting therapy
            </p>
          </div>

          <div>
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  className="faq-btn"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.2rem",
                      fontWeight: 400,
                      color: openFaq === i ? "var(--terracotta)" : "var(--deep)",
                      transition: "color 0.3s",
                    }}
                  >
                    {faq.q}
                  </span>
                  <span
                    style={{
                      color: "var(--terracotta)",
                      flexShrink: 0,
                      transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                      transition: "transform 0.3s",
                      fontSize: "1.5rem",
                      lineHeight: 1,
                    }}
                  >
                    +
                  </span>
                </button>
                <div
                  className="faq-answer"
                  style={{
                    maxHeight: openFaq === i ? "400px" : "0px",
                    paddingBottom: openFaq === i ? "28px" : "0px",
                  }}
                >
                  <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "0.92rem" }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section
        style={{
          padding: "120px 48px",
          background: "var(--deep)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* decorative circles */}
        <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.15)" }} />
        <div style={{ position: "absolute", bottom: -80, left: -80, width: 300, height: 300, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.1)" }} />

        <div style={{ position: "relative", zIndex: 2, maxWidth: 600, margin: "0 auto" }}>
          <span className="section-label" style={{ color: "var(--clay)" }}>Take the First Step</span>
          <h2 className="serif" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 300, color: "#fff", lineHeight: 1.2, marginBottom: 24 }}>
            Ready to Start Your
            <em style={{ display: "block", fontStyle: "italic", color: "var(--clay)" }}>Healing Journey?</em>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.9, fontSize: "0.95rem", marginBottom: 40 }}>
            I offer a free 20-minute phone consultation to see if we're a good fit. Reach out today — there's no pressure, just a conversation.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary">Schedule Free Consultation</button>
            <button className="btn-outline">Send a Message</button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#130E09", padding: "64px 48px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }} className="footer-grid">

            {/* Brand */}
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", color: "#fff", marginBottom: 8 }}>
                Dr. Maya Reynolds
              </div>
              <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--clay)", marginBottom: 20 }}>
                PsyD · Licensed Clinical Psychologist
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", lineHeight: 1.8 }}>
                Compassionate, trauma-informed therapy for adults in Santa Monica and across California.
              </p>
            </div>

            {/* Practice */}
            <div>
              <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--clay)", marginBottom: 20 }}>
                Practice
              </div>
              {["Anxiety Therapy", "Trauma & EMDR", "Burnout Recovery", "Telehealth CA"].map((l) => (
                <div key={l} style={{ marginBottom: 10 }}>
                  <a href="#" style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => e.target.style.color = "var(--clay)"}
                    onMouseLeave={(e) => e.target.style.color = "rgba(255,255,255,0.45)"}
                  >
                    {l}
                  </a>
                </div>
              ))}
            </div>

            {/* Contact */}
            <div>
              <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--clay)", marginBottom: 20 }}>
                Contact
              </div>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.85rem", lineHeight: 2 }}>
                123rd Street 45 W<br />
                Santa Monica, CA 90401<br />
                <a href="tel:3105550123" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>(310) 555-0123</a><br />
                <a href="mailto:hello@drmayareynolds.com" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>hello@drmayareynolds.com</a>
              </p>
            </div>

            {/* Hours */}
            <div>
              <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--clay)", marginBottom: 20 }}>
                Office Hours
              </div>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.85rem", lineHeight: 2 }}>
                Mon – Thu: 9am – 7pm<br />
                Friday: 9am – 5pm<br />
                Weekend: By appointment
              </p>
            </div>
          </div>

          {/* Bottom */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.75rem" }}>
              © 2026 Dr. Maya Reynolds, PsyD. All rights reserved. | Santa Monica Therapist | CA License #PSY12345
            </p>
            <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.75rem" }}>
              In a crisis? Call 988 or go to your nearest emergency room.
            </p>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .footer-grid { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 480px) {
            .footer-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </footer>
    </main>
  );
}
