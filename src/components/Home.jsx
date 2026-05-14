import { useState, useEffect, useRef } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,500&family=Lato:wght@300;400;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --sand:      #F5EFE6;
  --sand-dark: #EDE4D6;
  --parchment: #FAF7F2;
  --ink:       #2A2420;
  --ink-soft:  #4A3F38;
  --muted:     #8C7E74;
  --rule:      #D9CFC4;
  --terracotta:#B5603A;
  --terra-l:   #F2E6DF;
  --terra-m:   #DCA991;
  --sage:      #4A6B5A;
  --sage-l:    #E4EDE8;
  --slate:     #3A4F6B;
  --slate-l:   #E2EAF2;
  --plum:      #5C3D6B;
  --plum-l:    #EDE4F5;
  --gold:      #C4963A;
  --gold-l:    #FDF3DC;
}

html { scroll-behavior: smooth; }

body {
  background: var(--parchment);
  color: var(--ink);
  font-family: 'Lato', sans-serif;
  font-weight: 300;
  line-height: 1.7;
  overflow-x: hidden;
}

/* ── NOISE TEXTURE OVERLAY ── */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 0;
}

/* ── NAV ── */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  padding: 0 48px;
  height: 64px;
  display: flex; align-items: center; justify-content: space-between;
  background: rgba(250,247,242,0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--rule);
  transition: all 0.3s ease;
}
.nav.scrolled {
  height: 56px;
  box-shadow: 0 2px 20px rgba(42,36,32,0.06);
}
.nav-brand {
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  font-weight: 500;
  color: var(--ink);
  letter-spacing: 0.02em;
  display: flex;
  align-items: center;
  gap: 10px;
}
.nav-brand-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--terracotta);
  flex-shrink: 0;
}
.nav-links {
  display: flex; gap: 32px; align-items: center;
}
.nav-link {
  font-size: 13px; font-weight: 400; letter-spacing: 0.06em;
  text-transform: uppercase; color: var(--muted);
  background: none; border: none; cursor: pointer;
  transition: color 0.2s;
  font-family: 'Lato', sans-serif;
}
.nav-link:hover { color: var(--ink); }
.nav-cta {
  font-size: 13px; font-weight: 700; letter-spacing: 0.06em;
  text-transform: uppercase; color: var(--parchment);
  background: var(--terracotta); border: none; cursor: pointer;
  padding: 9px 20px; border-radius: 2px;
  transition: all 0.2s; font-family: 'Lato', sans-serif;
}
.nav-cta:hover { background: var(--ink); }

/* ── HERO ── */
.hero {
  min-height: 100vh;
  display: flex; flex-direction: column;
  justify-content: center; align-items: flex-start;
  padding: 120px 48px 80px;
  max-width: 1100px; margin: 0 auto;
  position: relative;
}
.hero-eyebrow {
  font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
  text-transform: uppercase; color: var(--terracotta);
  margin-bottom: 28px;
  opacity: 0; transform: translateY(12px);
  animation: fadeUp 0.7s ease 0.2s forwards;
}
.hero-h1 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(44px, 6.5vw, 86px);
  font-weight: 400; line-height: 1.1;
  color: var(--ink); margin-bottom: 12px;
  max-width: 760px;
  opacity: 0; transform: translateY(16px);
  animation: fadeUp 0.8s ease 0.35s forwards;
}
.hero-h1 em {
  font-style: italic; color: var(--terracotta);
}
.hero-h2 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(20px, 2.8vw, 32px);
  font-weight: 400; font-style: italic;
  color: var(--muted); margin-bottom: 48px;
  max-width: 640px; line-height: 1.4;
  opacity: 0; transform: translateY(16px);
  animation: fadeUp 0.8s ease 0.5s forwards;
}
.hero-body {
  font-size: 17px; line-height: 1.85;
  color: var(--ink-soft); max-width: 560px;
  margin-bottom: 52px;
  opacity: 0; transform: translateY(16px);
  animation: fadeUp 0.8s ease 0.65s forwards;
}
.hero-body em { font-style: italic; color: var(--ink); }
.hero-actions {
  display: flex; gap: 16px; align-items: center; flex-wrap: wrap;
  opacity: 0; transform: translateY(16px);
  animation: fadeUp 0.8s ease 0.8s forwards;
}
.btn-primary {
  background: var(--terracotta); color: var(--parchment);
  padding: 16px 36px; border-radius: 2px; border: none; cursor: pointer;
  font-family: 'Lato', sans-serif; font-size: 14px; font-weight: 700;
  letter-spacing: 0.08em; text-transform: uppercase;
  transition: all 0.25s; display: inline-flex; align-items: center; gap: 10px;
}
.btn-primary:hover { background: var(--ink); transform: translateY(-1px); }
.btn-primary svg { transition: transform 0.2s; }
.btn-primary:hover svg { transform: translateX(4px); }
.btn-ghost {
  background: transparent; color: var(--ink-soft);
  padding: 16px 24px; border-radius: 2px;
  border: 1px solid var(--rule); cursor: pointer;
  font-family: 'Lato', sans-serif; font-size: 14px; font-weight: 400;
  letter-spacing: 0.04em; transition: all 0.2s;
}
.btn-ghost:hover { border-color: var(--ink); color: var(--ink); }

.hero-scroll-hint {
  position: absolute; bottom: 40px; left: 48px;
  display: flex; align-items: center; gap: 12px;
  font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--muted);
  opacity: 0; animation: fadeUp 0.8s ease 1.2s forwards;
}
.hero-scroll-line {
  width: 40px; height: 1px; background: var(--rule);
}

/* ── DECORATIVE ELEMENT ── */
.hero-deco {
  position: absolute; right: 48px; top: 50%;
  transform: translateY(-50%);
  width: 320px; height: 320px;
  opacity: 0; animation: fadeIn 1.2s ease 1s forwards;
  pointer-events: none;
}
@media(max-width: 900px) { .hero-deco { display: none; } }

/* ── DIVIDER ── */
.divider {
  max-width: 1100px; margin: 0 auto;
  padding: 0 48px;
  display: flex; align-items: center; gap: 20px;
  margin-bottom: 0;
}
.divider-line { flex: 1; height: 1px; background: var(--rule); }
.divider-mark {
  font-family: 'Playfair Display', serif;
  font-size: 18px; color: var(--rule); letter-spacing: 6px;
}

/* ── SECTION WRAPPER ── */
.section {
  max-width: 1100px; margin: 0 auto;
  padding: 96px 48px;
}
.section-sm { padding: 72px 48px; }

/* ── WHAT THIS IS ── */
.what-wrap {
  display: grid; grid-template-columns: 1fr 2fr; gap: 80px;
  align-items: start;
}
@media(max-width:760px) { .what-wrap { grid-template-columns: 1fr; gap: 40px; } }
.what-label {
  font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
  text-transform: uppercase; color: var(--terracotta);
  margin-bottom: 16px;
}
.what-heading {
  font-family: 'Playfair Display', serif;
  font-size: clamp(30px, 3.5vw, 44px); font-weight: 400;
  line-height: 1.2; color: var(--ink);
}
.what-heading em { font-style: italic; color: var(--terracotta); }
.what-body p {
  font-size: 16px; line-height: 1.9; color: var(--ink-soft);
  margin-bottom: 20px;
}
.what-body p:last-child { margin-bottom: 0; }
.what-body strong { color: var(--ink); font-weight: 700; }
.what-body em { font-style: italic; color: var(--ink); }
.disclaimer {
  margin-top: 28px; padding: 20px 24px;
  background: var(--gold-l); border-left: 3px solid var(--gold);
  border-radius: 2px;
  font-size: 13.5px; line-height: 1.75; color: var(--ink-soft);
}

/* ── MODULES ── */
.modules-intro {
  text-align: center; max-width: 560px; margin: 0 auto 64px;
}
.modules-label {
  font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
  text-transform: uppercase; color: var(--terracotta); margin-bottom: 16px;
}
.modules-heading {
  font-family: 'Playfair Display', serif;
  font-size: clamp(28px, 3.5vw, 40px); font-weight: 400;
  line-height: 1.25; color: var(--ink);
}
.modules-heading em { font-style: italic; }

.modules-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;
}
@media(max-width:660px) { .modules-grid { grid-template-columns: 1fr; } }

.module-card {
  border: 1px solid var(--rule); border-radius: 4px;
  overflow: hidden; cursor: pointer;
  transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
  position: relative; background: white;
}
.module-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 40px rgba(42,36,32,0.1);
  border-color: transparent;
}
.module-card-accent {
  height: 4px; width: 100%;
}
.module-card-inner { padding: 32px 32px 28px; }
.module-card-top {
  display: flex; justify-content: space-between;
  align-items: flex-start; margin-bottom: 20px;
}
.module-card-num {
  font-family: 'Playfair Display', serif;
  font-size: 48px; font-weight: 400; line-height: 1;
  opacity: 0.12; color: var(--ink);
}
.module-card-status {
  font-size: 10px; font-weight: 700; letter-spacing: 0.14em;
  text-transform: uppercase; padding: 4px 10px; border-radius: 20px;
}
.status-live { background: var(--sage-l); color: var(--sage); }
.status-soon { background: var(--sand-dark); color: var(--muted); }
.module-card-q {
  font-family: 'Playfair Display', serif;
  font-size: 22px; font-weight: 400; font-style: italic;
  line-height: 1.3; color: var(--ink); margin-bottom: 14px;
}
.module-card-name {
  font-size: 11px; font-weight: 700; letter-spacing: 0.14em;
  text-transform: uppercase; margin-bottom: 12px;
}
.module-card-desc {
  font-size: 13.5px; line-height: 1.75; color: var(--muted);
  margin-bottom: 24px;
}
.module-card-action {
  display: flex; align-items: center; gap: 8px;
  font-size: 13px; font-weight: 700; letter-spacing: 0.06em;
  text-transform: uppercase; background: none; border: none;
  cursor: pointer; padding: 0; font-family: 'Lato', sans-serif;
  transition: gap 0.2s;
}
.module-card:hover .module-card-action { gap: 14px; }

/* ── HOW IT WORKS ── */
.how-bg {
  background: var(--sand);
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
}
.how-inner {
  max-width: 1100px; margin: 0 auto; padding: 96px 48px;
}
.how-intro {
  text-align: center; max-width: 500px; margin: 0 auto 72px;
}
.how-label {
  font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
  text-transform: uppercase; color: var(--terracotta); margin-bottom: 16px;
}
.how-heading {
  font-family: 'Playfair Display', serif;
  font-size: clamp(28px, 3.5vw, 40px); font-weight: 400; line-height: 1.25;
}
.how-steps {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px;
  position: relative;
}
@media(max-width:700px) { .how-steps { grid-template-columns: 1fr; gap: 36px; } }
.how-connector {
  display: none;
}
@media(min-width:700px) {
  .how-steps::before {
    content: '';
    position: absolute;
    top: 24px; left: calc(33.33% + 12px); right: calc(33.33% + 12px);
    height: 1px; background: var(--rule);
  }
}
.how-step { position: relative; }
.how-step-num {
  width: 48px; height: 48px; border-radius: 50%;
  background: var(--parchment); border: 1px solid var(--rule);
  display: flex; align-items: center; justify-content: center;
  font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 400;
  color: var(--terracotta); margin-bottom: 20px;
  position: relative; z-index: 1;
}
.how-step-title {
  font-family: 'Playfair Display', serif;
  font-size: 20px; font-weight: 500; margin-bottom: 10px; line-height: 1.3;
}
.how-step-desc {
  font-size: 14px; line-height: 1.8; color: var(--muted);
}

/* ── SAFETY STATEMENT ── */
.safety-wrap {
  display: grid; grid-template-columns: 1fr 2fr; gap: 80px; align-items: start;
}
@media(max-width:760px) { .safety-wrap { grid-template-columns: 1fr; gap: 40px; } }
.safety-left { position: sticky; top: 100px; }
.safety-icon {
  width: 56px; height: 56px; border-radius: 50%;
  background: var(--terra-l); display: flex; align-items: center;
  justify-content: center; font-size: 24px; margin-bottom: 20px;
}
.safety-label {
  font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
  text-transform: uppercase; color: var(--terracotta); margin-bottom: 12px;
}
.safety-heading {
  font-family: 'Playfair Display', serif;
  font-size: 32px; font-weight: 400; line-height: 1.25; color: var(--ink);
}
.safety-heading em { font-style: italic; }
.safety-points { display: flex; flex-direction: column; gap: 20px; }
.safety-point {
  padding: 24px 28px;
  border: 1px solid var(--rule); border-radius: 4px;
  background: white;
}
.safety-point-title {
  font-size: 14px; font-weight: 700; color: var(--ink);
  margin-bottom: 6px; display: flex; align-items: center; gap: 10px;
}
.safety-point-mark {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--terracotta); flex-shrink: 0;
}
.safety-point-desc {
  font-size: 13.5px; line-height: 1.75; color: var(--muted);
}

/* ── FINAL CTA ── */
.cta-bg {
  background: var(--ink);
  position: relative; overflow: hidden;
}
.cta-bg::before {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(ellipse at 30% 50%, rgba(181,96,58,0.15) 0%, transparent 60%);
}
.cta-inner {
  max-width: 1100px; margin: 0 auto;
  padding: 120px 48px; text-align: center;
  position: relative; z-index: 1;
}
.cta-heading {
  font-family: 'Playfair Display', serif;
  font-size: clamp(36px, 5vw, 60px); font-weight: 400;
  line-height: 1.15; color: var(--parchment);
  margin-bottom: 20px;
}
.cta-heading em { font-style: italic; color: var(--terra-m); }
.cta-sub {
  font-size: 16px; line-height: 1.8; color: rgba(250,247,242,0.6);
  max-width: 480px; margin: 0 auto 48px;
}
.btn-light {
  background: var(--parchment); color: var(--ink);
  padding: 16px 40px; border-radius: 2px; border: none; cursor: pointer;
  font-family: 'Lato', sans-serif; font-size: 14px; font-weight: 700;
  letter-spacing: 0.08em; text-transform: uppercase;
  transition: all 0.25s; display: inline-flex; align-items: center; gap: 10px;
}
.btn-light:hover { background: var(--terra-m); color: var(--ink); }
.cta-note {
  margin-top: 24px; font-size: 12.5px;
  color: rgba(250,247,242,0.35); letter-spacing: 0.04em;
}

/* ── FOOTER ── */
.footer {
  background: var(--ink); border-top: 1px solid rgba(255,255,255,0.06);
  padding: 40px 48px;
}
.footer-inner {
  max-width: 1100px; margin: 0 auto;
  display: flex; justify-content: space-between; align-items: center;
  flex-wrap: wrap; gap: 16px;
}
.footer-brand {
  font-family: 'Playfair Display', serif;
  font-size: 15px; font-weight: 500; color: rgba(250,247,242,0.5);
}
.footer-note {
  font-size: 12px; color: rgba(250,247,242,0.3); line-height: 1.6;
  max-width: 480px; text-align: right;
}
@media(max-width:640px) { .footer-note { text-align: left; } }

/* ── ANIMATIONS ── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes spin-slow {
  from { transform: translateY(-50%) rotate(0deg); }
  to   { transform: translateY(-50%) rotate(360deg); }
}

.reveal {
  opacity: 0; transform: translateY(20px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.visible { opacity: 1; transform: translateY(0); }
.reveal-delay-1 { transition-delay: 0.1s; }
.reveal-delay-2 { transition-delay: 0.2s; }
.reveal-delay-3 { transition-delay: 0.3s; }
.reveal-delay-4 { transition-delay: 0.4s; }
`;

const MODULES = [
  {
    num: "01",
    question: "What makes me, me?",
    name: "Personality — The Big Five (OCEAN)",
    desc: "A scientifically validated look at the five core dimensions of your personality: Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism. More reliable than Myers-Briggs, and far more revealing.",
    status: "soon",
    color: "#4A6B5A",
    light: "#E4EDE8",
    accent: "#4A6B5A",
  },
  {
    num: "02",
    question: "Why do I love the way I love?",
    name: "Attachment Style — ECR-R",
    desc: "The gold-standard attachment assessment used in thousands of research studies. Understand how your earliest relationships shaped the way you connect, trust, and relate to the people you love most.",
    status: "live",
    color: "#3A4F6B",
    light: "#E2EAF2",
    accent: "#3A4F6B",
  },
  {
    num: "03",
    question: "Why do we keep having the same fight?",
    name: "Relationship Patterns — Gottman Method",
    desc: "Based on Dr. John Gottman's four decades of research into what makes relationships succeed or fail. Identify the patterns that are eroding your connection — and what to do instead.",
    status: "soon",
    color: "#B5603A",
    light: "#F2E6DF",
    accent: "#B5603A",
  },
  {
    num: "04",
    question: "Am I the problem?",
    name: "Narcissistic Traits — NPI Assessment",
    desc: "A gentle, research-grounded look at narcissistic traits on a spectrum. Not a diagnosis — never that. But sometimes the most important question we can ask ourselves is the one we've been avoiding.",
    status: "soon",
    color: "#5C3D6B",
    light: "#EDE4F5",
    accent: "#5C3D6B",
  },
];

const HOW_STEPS = [
  {
    num: "1",
    title: "Complete the assessments",
    desc: "Work through one or all four at your own pace. There's no timer. No judgment. No wrong answers — only honest ones.",
  },
  {
    num: "2",
    title: "Understand your patterns",
    desc: "See how your personality, attachment style, relationship habits, and self-awareness all connect into one coherent picture.",
  },
  {
    num: "3",
    title: "Know where to focus",
    desc: "Get specific, compassionate guidance on what to work on — whether that's in yourself, in your relationship, or both.",
  },
];

const SAFETY_POINTS = [
  {
    title: "Built on validated research",
    desc: "Every assessment here is grounded in peer-reviewed psychological science — not pop psychology, not trends. We cite the sources so you can verify everything yourself.",
  },
  {
    title: "Not a diagnosis. Never a diagnosis.",
    desc: "These tools measure tendencies, patterns, and dimensions — not clinical conditions. If anything you discover feels significant, please speak with a registered psychologist or therapist.",
  },
  {
    title: "Your results are yours",
    desc: "We will always encourage you toward professional support when it's warranted. This is a starting point — a place to find language for what you've always sensed. What you do with that is entirely up to you.",
  },
  {
    title: "Free, and always will be",
    desc: "The core assessments will never sit behind a paywall. We believe self-understanding shouldn't be a luxury. Optional deeper reports and partner tools will be available for a small one-time cost.",
  },
];

// ── Decorative SVG circle ──────────────────────────────────────────
function DecoCircle() {
  return (
    <svg viewBox="0 0 320 320" className="hero-deco" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="160" cy="160" r="140" stroke="#D9CFC4" strokeWidth="1" strokeDasharray="4 8"/>
      <circle cx="160" cy="160" r="100" stroke="#D9CFC4" strokeWidth="0.5"/>
      <circle cx="160" cy="160" r="60"  stroke="#B5603A" strokeWidth="0.5" opacity="0.4"/>
      <circle cx="160" cy="160" r="6"   fill="#B5603A" opacity="0.5"/>
      {[0,60,120,180,240,300].map(deg => {
        const rad = (deg * Math.PI) / 180;
        const x = 160 + 140 * Math.cos(rad);
        const y = 160 + 140 * Math.sin(rad);
        return <circle key={deg} cx={x} cy={y} r="3" fill="#D9CFC4"/>;
      })}
      {[0,45,90,135,180,225,270,315].map(deg => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 160 + 58 * Math.cos(rad);
        const y1 = 160 + 58 * Math.sin(rad);
        const x2 = 160 + 98 * Math.cos(rad);
        const y2 = 160 + 98 * Math.sin(rad);
        return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D9CFC4" strokeWidth="0.5"/>;
      })}
      <text x="160" y="152" textAnchor="middle" fontFamily="'Playfair Display', serif"
        fontSize="12" fill="#B5603A" opacity="0.5" fontStyle="italic">know</text>
      <text x="160" y="168" textAnchor="middle" fontFamily="'Playfair Display', serif"
        fontSize="12" fill="#B5603A" opacity="0.5" fontStyle="italic">yourself</text>
      <text x="160" y="184" textAnchor="middle" fontFamily="'Playfair Display', serif"
        fontSize="12" fill="#B5603A" opacity="0.5" fontStyle="italic">first</text>
    </svg>
  );
}

// ── Reveal on scroll ───────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ── Main ───────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeModule, setActiveModule] = useState(null);
  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <>
      <style>{CSS}</style>

      {/* NAV */}
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-brand">
          <div className="nav-brand-dot"/>
          Know Yourself First
        </div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => scrollTo('modules')}>Assessments</button>
          <button className="nav-link" onClick={() => scrollTo('how')}>How It Works</button>
          <button className="nav-link" onClick={() => scrollTo('safety')}>About</button>
          <button className="nav-cta" onClick={() => scrollTo('modules')}>Begin →</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <DecoCircle/>
        <p className="hero-eyebrow">Know Yourself First</p>
        <h1 className="hero-h1">
          Are you tired of repeating<br/>
          the <em>same cycles?</em>
        </h1>
        <p className="hero-h2">
          Nothing changes until you learn,<br/>you grow, you change.
        </p>
        <p className="hero-body">
          Know Yourself First is a free self-understanding tool built on validated
          psychological research. It helps you understand who you are, how you relate
          to the people closest to you, and where to focus if you want things to feel different.
          It won't diagnose you. It won't replace a therapist.
          <em> But it might show you something you've always sensed but never quite seen —
          and that clarity changes everything.</em>
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollTo('modules')}>
            Begin your journey
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="btn-ghost" onClick={() => scrollTo('how')}>
            How it works
          </button>
        </div>
        <div className="hero-scroll-hint">
          <div className="hero-scroll-line"/>
          Scroll to explore
        </div>
      </section>

      {/* DIVIDER */}
      <div className="divider"><div className="divider-line"/><div className="divider-mark">· · ·</div><div className="divider-line"/></div>

      {/* WHAT THIS IS */}
      <section className="section">
        <div className="what-wrap">
          <div className="reveal">
            <p className="what-label">What This Is</p>
            <h2 className="what-heading">
              A mirror,<br/>not a<br/><em>verdict.</em>
            </h2>
          </div>
          <div className="what-body reveal reveal-delay-2">
            <p>
              Most of us spend years sensing that something in our relationships isn't working —
              without ever having the language to describe what, or the framework to understand why.
              We repeat the same arguments. We attract the same dynamics. We wonder, quietly,
              if we're the problem.
            </p>
            <p>
              Know Yourself First brings together four of the most validated frameworks in
              psychological research — <strong>Personality (The Big Five)</strong>,
              <strong> Attachment Theory</strong>, <strong>Gottman's Relationship Research</strong>,
              and <strong>Narcissistic Trait Assessment</strong> — in one place, free, and designed
              to be genuinely useful rather than just interesting.
            </p>
            <p>
              You can complete one assessment or all four. You can explore your own patterns,
              understand a partner's style, or begin to see where two people's histories
              are colliding. This is not therapy. But it might be where therapy starts
              to make sense.
            </p>
            <div className="disclaimer">
              <strong>A note on professional support:</strong> Everything here is a starting point.
              If anything you discover feels significant, distressing, or raises questions
              you're not sure how to navigate, please reach out to a registered psychologist
              or therapist. We'll always tell you when that matters.
            </div>
          </div>
        </div>
      </section>

      {/* MODULES */}
      <div className="how-bg" id="modules">
        <div className="how-inner">
          <div className="modules-intro reveal">
            <p className="modules-label">The Assessments</p>
            <h2 className="modules-heading">
              Four questions.<br/>
              <em>One clearer picture.</em>
            </h2>
          </div>
          <div className="modules-grid">
            {MODULES.map((m, i) => (
              <div
                key={m.num}
                className={`module-card reveal reveal-delay-${i+1}`}
                style={{ '--card-color': m.color }}
                onClick={() => m.status === 'live' && setActiveModule(m)}
              >
                <div className="module-card-accent" style={{ background: m.color }}/>
                <div className="module-card-inner">
                  <div className="module-card-top">
                    <div className="module-card-num">{m.num}</div>
                    <span className={`module-card-status status-${m.status}`}>
                      {m.status === 'live' ? '✦ Available now' : 'Coming soon'}
                    </span>
                  </div>
                  <div className="module-card-q">{m.question}</div>
                  <div className="module-card-name" style={{ color: m.color }}>{m.name}</div>
                  <p className="module-card-desc">{m.desc}</p>
                  <button
                    className="module-card-action"
                    style={{ color: m.status === 'live' ? m.color : 'var(--muted)' }}
                  >
                    {m.status === 'live' ? 'Start this assessment' : 'Notify me when live'}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="section section-sm" id="how">
        <div className="how-intro reveal">
          <p className="how-label">How It Works</p>
          <h2 className="how-heading">
            Simple. At your<br/><em>own pace.</em>
          </h2>
        </div>
        <div className="how-steps">
          {HOW_STEPS.map((s, i) => (
            <div key={i} className={`how-step reveal reveal-delay-${i+1}`}>
              <div className="how-step-num">{s.num}</div>
              <div className="how-step-title">{s.title}</div>
              <p className="how-step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" style={{padding:'0 48px'}}>
        <div className="divider-line"/>
        <div className="divider-mark">· · ·</div>
        <div className="divider-line"/>
      </div>

      {/* SAFETY */}
      <section className="section" id="safety">
        <div className="safety-wrap">
          <div className="safety-left reveal">
            <div className="safety-icon">🤲</div>
            <p className="safety-label">Our Commitment</p>
            <h2 className="safety-heading">
              Honest.<br/>Gentle.<br/><em>Responsible.</em>
            </h2>
          </div>
          <div className="safety-points">
            {SAFETY_POINTS.map((pt, i) => (
              <div key={i} className={`safety-point reveal reveal-delay-${i+1}`}>
                <div className="safety-point-title">
                  <span className="safety-point-mark"/>
                  {pt.title}
                </div>
                <p className="safety-point-desc">{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="cta-bg">
        <div className="cta-inner">
          <h2 className="cta-heading">
            The most important relationship<br/>
            you'll ever have is with<br/>
            <em>yourself.</em>
          </h2>
          <p className="cta-sub">
            Start with the assessment that feels most relevant to you right now.
            There's no right order. There's no wrong place to begin.
          </p>
          <button className="btn-light" onClick={() => scrollTo('modules')}>
            Begin your journey
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <p className="cta-note">Free. No account required. No subscription.</p>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">Know Yourself First</div>
          <p className="footer-note">
            This platform provides self-understanding tools based on validated psychological research.
            It is not a clinical service and does not provide diagnosis or treatment.
            Always seek the guidance of a qualified mental health professional for personal concerns.
          </p>
        </div>
      </footer>
    </>
  );
}