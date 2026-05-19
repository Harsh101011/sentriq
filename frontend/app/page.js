'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import styles from './page.module.css';

// ── Scroll animation hook ─────────────────────────────────
function useFadeUp() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ── Breath circle component ───────────────────────────────
function BreathCircle() {
  return (
    <div className={styles.breathWrap} aria-hidden="true">
      <div className={styles.breathRing3} />
      <div className={styles.breathRing2} />
      <div className={styles.breathRing1} />
      <div className={styles.breathCore} />
    </div>
  );
}

// ── Feature card ──────────────────────────────────────────
function FeatureCard({ icon, title, desc, accent, delay }) {
  return (
    <div className={`card fade-up ${styles.featureCard}`} style={{ transitionDelay: delay }}>
      <div className={styles.featureIcon} style={{ background: accent }}>
        <span>{icon}</span>
      </div>
      <h4 className={styles.featureTitle}>{title}</h4>
      <p className={styles.featureDesc}>{desc}</p>
    </div>
  );
}

// ── Principle ─────────────────────────────────────────────
function Principle({ kanji, title, desc, delay }) {
  return (
    <div className={`fade-up ${styles.principle}`} style={{ transitionDelay: delay }}>
      <span className={styles.kanji}>{kanji}</span>
      <h3 className={styles.principleTitle}>{title}</h3>
      <p className={styles.principleDesc}>{desc}</p>
    </div>
  );
}

// ── Step ──────────────────────────────────────────────────
function Step({ number, title, desc, delay }) {
  return (
    <div className={`fade-up ${styles.step}`} style={{ transitionDelay: delay }}>
      <div className={styles.stepNum}>{number}</div>
      <div>
        <h4 className={styles.stepTitle}>{title}</h4>
        <p className={styles.stepDesc}>{desc}</p>
      </div>
    </div>
  );
}

// ── Testimonial ───────────────────────────────────────────
function Testimonial({ quote, name, role, delay }) {
  return (
    <div className={`card fade-up ${styles.testimonial}`} style={{ transitionDelay: delay }}>
      <p className={styles.quoteText}>"{quote}"</p>
      <div className={styles.quoteAuthor}>
        <div className={styles.quoteAvatar}>{name[0]}</div>
        <div>
          <p className={styles.quoteName}>{name}</p>
          <p className={styles.quoteRole}>{role}</p>
        </div>
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────
export default function Home() {
  const { user } = useAuth();
  useFadeUp();

  return (
    <div className={styles.page}>

      {/* ── NAV ── */}
      <nav className={styles.nav}>
        <div className={`container flex-between ${styles.navInner}`}>
          <span className={styles.logo}>Sentriq</span>
          <div className={styles.navLinks}>
            <a href="#philosophy">Philosophy</a>
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="/api/v1/docs" target="_blank" rel="noopener" className="text-muted" style={{ fontSize: '.85rem' }}>API Docs</a>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {user ? (
              <Link href="/dashboard" className="btn btn-moss btn-sm">Dashboard →</Link>
            ) : (
              <>
                <Link href="/auth/login" className="btn btn-secondary btn-sm">Sign in</Link>
                <Link href="/auth/register" className="btn btn-primary btn-sm">Begin</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <div className={`badge badge-moss ${styles.heroBadge} fade-up`} style={{ transitionDelay: '0ms' }}>
              Digital Wellness Platform
            </div>
            <h1 className={`fade-up ${styles.heroTitle}`} style={{ transitionDelay: '80ms' }}>
              Find stillness<br />
              <em>in the rhythm</em><br />
              of your days.
            </h1>
            <p className={`fade-up ${styles.heroSub}`} style={{ transitionDelay: '160ms' }}>
              Sentriq helps you build mindful daily rituals that reduce cognitive noise,
              restore calm focus, and align your actions with what truly matters.
            </p>
            <div className={`fade-up ${styles.heroCtas}`} style={{ transitionDelay: '240ms' }}>
              <Link href="/auth/register" className="btn btn-primary btn-lg">Begin your practice</Link>
              <Link href="#philosophy" className="btn btn-secondary btn-lg">Explore the philosophy</Link>
            </div>
            <div className={`fade-up ${styles.heroMeta}`} style={{ transitionDelay: '320ms' }}>
              <span>✦ No noise. No clutter.</span>
              <span className={styles.heroDot} />
              <span>✦ Secure & private.</span>
              <span className={styles.heroDot} />
              <span>✦ Yours, always.</span>
            </div>
          </div>
          <div className={`fade-up ${styles.heroVisual}`} style={{ transitionDelay: '200ms' }}>
            <BreathCircle />
            <p className={styles.breathLabel}>breathe</p>
          </div>
        </div>
        <div className={styles.heroDivider} />
      </section>

      {/* ── PHILOSOPHY ── */}
      <section id="philosophy" className={`section ${styles.philosophySection}`}>
        <div className="container">
          <div className={`text-center fade-up ${styles.sectionHeader}`}>
            <span className={styles.sectionLabel}>Our Philosophy</span>
            <h2>Rooted in<br /><em>Wabi-Sabi & Lagom</em></h2>
            <p className={styles.sectionDesc}>
              We draw from Japanese wabi-sabi (beauty in imperfection) and Scandinavian lagom (just enough) — 
              crafting an experience that feels complete without excess.
            </p>
          </div>
          <div className="grid-3 mt-4">
            <Principle kanji="間" title="Ma — Negative space" desc="Intentional emptiness creates room for clarity. We build tools that breathe, so your mind can too." delay="0ms" />
            <Principle kanji="侘寂" title="Wabi-Sabi — Imperfection" desc="Progress over perfection. Your practice grows gradually, naturally, without judgment or pressure." delay="100ms" />
            <Principle kanji="均衡" title="Balance — Kinkou" desc="Effort and rest in harmony. Sentriq gently reminds you that stillness is also productive." delay="200ms" />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className={`section ${styles.featuresSection}`}>
        <div className="container">
          <div className={`text-center fade-up ${styles.sectionHeader}`}>
            <span className={styles.sectionLabel}>What Sentriq Offers</span>
            <h2>Every feature<br /><em>crafted with intention</em></h2>
          </div>
          <div className="grid-3 mt-4">
            <FeatureCard icon="🔐" title="Secure Authentication" accent="rgba(122,140,110,.12)" delay="0ms"
              desc="JWT-powered login with refresh tokens and role-based access. Your data stays private, always." />
            <FeatureCard icon="🌿" title="Mindful Rituals" accent="rgba(196,146,106,.12)" delay="80ms"
              desc="Create, edit, and track daily rituals by category — breathwork, journaling, movement, and more." />
            <FeatureCard icon="⚡" title="Instant API" accent="rgba(143,168,178,.12)" delay="160ms"
              desc="Full REST API with Swagger documentation. Integrate Sentriq into any workflow or application." />
            <FeatureCard icon="📊" title="Progress Tracking" accent="rgba(122,140,110,.12)" delay="240ms"
              desc="Mark rituals complete, filter by category, track streaks. Small wins compound into lasting change." />
            <FeatureCard icon="🛡️" title="Role-Based Access" accent="rgba(196,146,106,.12)" delay="320ms"
              desc="Admin and user roles with fine-grained permissions. Build teams and manage members with control." />
            <FeatureCard icon="🌸" title="Calm Dashboard" accent="rgba(143,168,178,.12)" delay="400ms"
              desc="A beautiful, distraction-free interface that helps you focus on what matters — your wellbeing." />
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className={`section ${styles.howSection}`}>
        <div className="container">
          <div className={`flex-between ${styles.howLayout}`}>
            <div className={styles.howLeft}>
              <span className={`fade-up ${styles.sectionLabel}`}>How it works</span>
              <h2 className="fade-up" style={{ transitionDelay: '60ms' }}>
                Your ritual<br /><em>journey begins here</em>
              </h2>
              <p className={`fade-up text-muted mt-2`} style={{ transitionDelay: '120ms', maxWidth: '400px' }}>
                From first login to daily practice in minutes. No complex onboarding. 
                No overwhelming settings. Just you, your intentions, and a calm space.
              </p>
            </div>
            <div className={styles.steps}>
              <Step number="01" title="Create your account" desc="Register with a name, email, and password. Fully secured with bcrypt hashing and JWT tokens." delay="0ms" />
              <Step number="02" title="Set your first ritual" desc="Choose a category, set a duration, add a description. One ritual is enough to start." delay="100ms" />
              <Step number="03" title="Practice & complete" desc="Mark rituals complete as you move through your day. See your progress clearly, without judgment." delay="200ms" />
              <Step number="04" title="Reflect & refine" desc="Adjust your rituals as your needs evolve. Sentriq grows with you, gracefully." delay="300ms" />
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className={`section ${styles.testimonialsSection}`}>
        <div className="container">
          <div className={`text-center fade-up ${styles.sectionHeader}`}>
            <span className={styles.sectionLabel}>Voices</span>
            <h2>Words from<br /><em>our community</em></h2>
          </div>
          <div className="grid-3 mt-4">
            <Testimonial delay="0ms" name="Naomi Chen"    role="UX Designer & meditator"
              quote="Sentriq changed how I start my mornings. The interface feels like stepping into a quiet room." />
            <Testimonial delay="100ms" name="Ravi Mehra"  role="Software engineer"
              quote="I've tried every habit app. Sentriq is the first that doesn't feel like another task to manage." />
            <Testimonial delay="200ms" name="Sofía Vidal" role="Yoga instructor"
              quote="The design alone makes me want to open it. Clean, warm, and beautifully intentional." />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={`section ${styles.ctaSection}`}>
        <div className="container text-center">
          <div className={`fade-up ${styles.ctaBox}`}>
            <span className={styles.sectionLabel}>Begin today</span>
            <h2 className={styles.ctaTitle}>
              A calmer life starts<br /><em>with one small ritual.</em>
            </h2>
            <p className={styles.ctaDesc}>
              Join Sentriq. Build your practice. Return to what matters.
            </p>
            <div className={styles.ctaBtns}>
              <Link href="/auth/register" className="btn btn-primary btn-lg">Start for free</Link>
              <Link href="/auth/login" className="btn btn-secondary btn-lg">Sign in</Link>
            </div>
            <p className={styles.ctaNote}>No credit card needed · Full API access · Exportable data</p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <div className={`container flex-between ${styles.footerInner}`}>
          <div>
            <span className={styles.footerLogo}>Sentriq</span>
            <p className={styles.footerTagline}>Mindful productivity for a distracted world.</p>
          </div>
          <div className={styles.footerLinks}>
            <Link href="/dashboard">Dashboard</Link>
            <a href="http://localhost:3001/api/v1/docs" target="_blank" rel="noopener">API Docs</a>
            <a href="http://localhost:3001/api/v1/health" target="_blank" rel="noopener">Health</a>
            <Link href="/auth/login">Sign in</Link>
          </div>
        </div>
        <div className={styles.footerBar}>
          <div className="container">
            <p className={styles.footerCopy}>© 2024 Sentriq. Crafted with intention.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
