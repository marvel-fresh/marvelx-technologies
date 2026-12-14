import { useEffect, useRef, useState, type FormEvent } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  CreditCard,
  Globe2,
  Layers3,
  Lightbulb,
  Menu,
  Network,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Our Approach", href: "/approach" },
  { label: "Contact", href: "/contact" },
];
const CONTACT_EMAIL = "hello@marvelxtechnologies.com";

const services = [
  { title: "Website development", icon: Globe2 },
  { title: "Mobile applications", icon: Smartphone },
  { title: "Custom software", icon: Code2 },
  { title: "Product & UI/UX design", icon: Palette },
  { title: "API & platform integration", icon: Network },
  { title: "Payments & fintech", icon: CreditCard },
  { title: "Business automation", icon: Workflow },
  { title: "Technology consulting", icon: Lightbulb },
];

const principles = [
  {
    number: "01",
    title: "Innovation first.",
    text: "We start with real needs and build useful technology that makes a meaningful difference.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Modern technology.",
    text: "We use thoughtful, current foundations to make dependable products for the way people live and work.",
    icon: Cpu,
  },
  {
    number: "03",
    title: "Scalable solutions.",
    text: "We design for today while leaving room for new people, new ideas and what comes next.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Security and reliability.",
    text: "Trust, resilience and careful engineering belong in every product from day one.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "User-centered design.",
    text: "We make the complex feel clear by putting the people using our products first.",
    icon: Smartphone,
  },
  {
    number: "06",
    title: "Continuous improvement.",
    text: "We keep listening, learning and making every next version more useful.",
    icon: Workflow,
  },
];

const approach = [
  { number: "01", name: "Discover", text: "Listen closely. Understand the people, the problem and the opportunity." },
  { number: "02", name: "Strategize", text: "Turn what we learn into a clear, practical plan for the right solution." },
  { number: "03", name: "Design", text: "Shape an intuitive experience that feels as good as it works." },
  { number: "04", name: "Develop", text: "Build resilient, carefully crafted technology for real-world use." },
  { number: "05", name: "Launch", text: "Deliver with care, ready for the people who will use it." },
  { number: "06", name: "Improve", text: "Learn, iterate and make every next version even better." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

function CursorGlow() {
  useEffect(() => {
    function updatePointer(event: PointerEvent) {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    }

    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => window.removeEventListener("pointermove", updatePointer);
  }, []);

  return <div className="pointer-glow" aria-hidden="true" />;
}

function TiltCard({ className, children }: { className: string; children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(pointerY, { stiffness: 180, damping: 22, mass: 0.35 });
  const rotateY = useSpring(pointerX, { stiffness: 180, damping: 22, mass: 0.35 });

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 7);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -7);
  }

  function resetTilt() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.article
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      variants={fadeUp}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      {children}
    </motion.article>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className={`brand${compact ? " brand--compact" : ""}`} to="/" aria-label="MARVELX Technologies home">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-wordmark">MARVELX<span>TECHNOLOGIES</span></span>
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <div className="nav-shell">
        <Brand />
        <nav id="primary-navigation" className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink to={item.href} key={item.label} end={item.href === "/"} onClick={() => setMenuOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <Link className="nav-mobile-cta" to="/contact" onClick={() => setMenuOpen(false)}>
            Get in touch <ArrowUpRight size={15} />
          </Link>
        </nav>
        <Link className="nav-cta" to="/contact">
          Get in touch <ArrowUpRight size={15} strokeWidth={2} />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function HeroArtwork({ parallaxY }: { parallaxY: MotionValue<number> }) {
  const reduceMotion = useReducedMotion();
  const [coreActive, setCoreActive] = useState(false);

  return (
    <motion.div
      className={`hero-art${coreActive ? " hero-art--core-active" : ""}`}
      style={{ y: reduceMotion ? 0 : parallaxY }}
      role="img"
      aria-label="An interconnected ecosystem of digital products"
    >
      <div className="art-grid" />
      <div className="orbit orbit--outer" />
      <div className="orbit orbit--inner" />
      <div className="orbit orbit--tilt" />
      <div className="orbit-point orbit-point--top" />
      <div className="orbit-point orbit-point--right" />
      <div className="orbit-point orbit-point--left" />
      <div className="orbit-point orbit-point--bottom" />
      <div className="core-glow" />
      <div
        className={`core${coreActive ? " core--active" : ""}`}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" && !reduceMotion) setCoreActive(true);
        }}
        onPointerLeave={() => setCoreActive(false)}
      >
        <span className="core-object" aria-hidden="true">
          <span className="core-object-mark">M<span>.</span></span>
          <i className="core-object-ring core-object-ring--one" />
          <i className="core-object-ring core-object-ring--two" />
          <span className="core-object-particles">
            <i className="core-particle core-particle--one" />
            <i className="core-particle core-particle--two" />
            <i className="core-particle core-particle--three" />
            <i className="core-particle core-particle--four" />
          </span>
        </span>
        <span className="core-caption">THE CONNECTIVE CORE</span>
      </div>
      <div className="art-label art-label--elite">
        <span className="mini-brand mini-brand--elite">E</span>
        <span><b>ELITE SUB</b><small>Everyday payments</small></span>
        <ArrowUpRight size={14} />
      </div>
      <div className="art-label art-label--leon">
        <span className="mini-brand mini-brand--leon">L</span>
        <span><b>LEON VEST</b><small>Smarter saving</small></span>
        <ArrowUpRight size={14} />
      </div>
      <div className="art-label art-label--future">
        <span className="mini-brand mini-brand--future"><Sparkles size={14} /></span>
        <span><b>WHAT&apos;S NEXT</b><small>More products in the works</small></span>
        <ArrowUpRight size={14} />
      </div>
      <div className="art-caption"><span className="caption-dot" /> ONE COMPANY. MANY POSSIBILITIES.</div>
      <div className="art-coordinate">06° 31&apos; N &nbsp; 03° 22&apos; E</div>
    </motion.div>
  );
}

function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 34]);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={shouldReduceMotion ? "visible" : "hidden"}
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } } }}
        >
          <motion.div className="eyebrow" variants={fadeUp}>
            <span className="eyebrow-line" /> A TECHNOLOGY COMPANY FOR WHAT&apos;S NEXT
          </motion.div>
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const, staggerChildren: 0.08 },
              },
            }}
          >
            <span className="sr-only">Technology that moves the future forward.</span>
            <span className="hero-heading-lines" aria-hidden="true">
              <span className="hero-heading-line">
                {["Technology", "that", "moves"].map((word) => (
                  <motion.span className="hero-word" variants={fadeUp} key={word}>{word}</motion.span>
                ))}
              </span>
              <span className="hero-heading-line hero-heading-line--accent">
                {["the", "future", "forward."].map((word) => (
                  <motion.span className="hero-word" variants={fadeUp} key={word}>{word}</motion.span>
                ))}
              </span>
            </span>
          </motion.h1>
          <motion.p variants={fadeUp}>
            We build innovative digital products, intelligent software and technology platforms designed to transform businesses and simplify everyday life.
          </motion.p>
          <motion.div className="hero-actions" variants={fadeUp}>
            <Link className="button button--primary" to="/products">
              Discover our products <ArrowRight size={16} />
            </Link>
            <Link className="text-link" to="/contact">Partner with us <ArrowUpRight size={16} /></Link>
          </motion.div>
          <motion.div className="hero-note" variants={fadeUp}>
            <span className="note-rule" /> An independent technology company<br />
            <span className="hero-note-indent">building a family of useful products.</span>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: shouldReduceMotion ? 1 : 0, scale: shouldReduceMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
        >
          <HeroArtwork parallaxY={parallaxY} />
        </motion.div>
      </div>
      <a className="scroll-cue" href="#home-intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      <div className="hero-index">01 <span>/</span> 06</div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text, light = false }: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  light?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={`section-heading${light ? " section-heading--light" : ""}`}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={fadeUp}
    >
      <div>
        <div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="about section-pad" id="about">
      <motion.div
        className="about-top"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <div className="about-index"><span>01</span> / ABOUT MARVELX</div>
        <div className="about-statement">
          <h2>We are building<br /><span>more than technology.</span></h2>
          <p>
            MARVELX is an independent technology company building and growing digital products of our own.
            From everyday payments to smarter ways to save, we turn meaningful ideas into dependable tools for real life.
          </p>
          <Link className="text-link" to="/products">Get to know our products <ArrowDownRight size={16} /></Link>
        </div>
      </motion.div>
      <motion.div
        className="about-bottom"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
      >
        <motion.div
          className="about-photo"
          aria-label="Abstract architectural blue light artwork"
          variants={fadeUp}
        >
          <div className="light-ribbon light-ribbon--one" />
          <div className="light-ribbon light-ribbon--two" />
          <div className="light-ribbon light-ribbon--three" />
          <div className="photo-crosshair photo-crosshair--top" />
          <div className="photo-crosshair photo-crosshair--bottom" />
          <span className="photo-label">A FUTURE, BUILT WITH INTENTION</span>
          <span className="photo-number">MX—001</span>
        </motion.div>
        <motion.div className="purpose-grid" variants={{ visible: { transition: { staggerChildren: 0.11 } } }}>
          <motion.article variants={fadeUp}>
            <span className="purpose-number">01 / MISSION</span>
            <h3>Make technology matter.</h3>
            <p>Develop accessible, impactful technology that solves everyday challenges and gives people more ways to move forward.</p>
          </motion.article>
          <motion.article variants={fadeUp}>
            <span className="purpose-number">02 / VISION</span>
            <h3>Build for a bigger world.</h3>
            <p>Become a leading technology company creating digital products that make a difference in people&apos;s lives, everywhere.</p>
          </motion.article>
          <motion.article variants={fadeUp}>
            <span className="purpose-number">03 / VALUES</span>
            <h3>Progress, with purpose.</h3>
            <p>Innovation. Excellence. Reliability. Customer satisfaction. The principles behind every product we put into the world.</p>
          </motion.article>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Products() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="products section-pad" id="products">
      <SectionHeading
        eyebrow="A FAMILY OF PRODUCTS"
        title={<>Independent ideas.<br /><span>One shared ambition.</span></>}
        text="We don’t just build technology for others. We create and grow our own digital products — each with a distinct purpose, united by the same belief in better."
      />
      <motion.div
        className="product-grid"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ visible: { transition: { staggerChildren: 0.16 } } }}
      >
        <TiltCard className="product-card product-card--elite">
          <div className="product-card-top">
            <div className="product-brand">
              <span className="product-logo product-logo--elite"><Zap size={20} fill="currentColor" /></span>
              <span><strong>elite<span>sub</span></strong><small>A MARVELX PRODUCT</small></span>
            </div>
            <span className="product-category">FINTECH <i>·</i> DIGITAL SERVICES</span>
          </div>
          <div className="product-visual product-visual--elite">
            <div className="elite-orbit elite-orbit--one" />
            <div className="elite-orbit elite-orbit--two" />
            <div className="elite-phone">
              <div className="phone-notch" />
              <div className="phone-content">
                <span className="phone-greeting">Good morning,</span>
                <b>What do you need today?</b>
                <div className="phone-balance"><small>WALLET BALANCE</small><strong>₦ 12,450<span>.00</span></strong></div>
                <div className="phone-services">
                  <i><Zap size={13} /></i><i><Layers3 size={13} /></i><i><CreditCard size={13} /></i><i><Blocks size={13} /></i>
                </div>
                <div className="phone-labels"><span>Airtime</span><span>Data</span><span>Bills</span><span>More</span></div>
              </div>
            </div>
            <div className="visual-float visual-float--airtime"><Zap size={13} /> Airtime topped up <Check size={13} /></div>
            <span className="visual-spark visual-spark--one">✳</span>
          </div>
          <div className="product-detail">
            <div>
              <h3>Everyday services,<br />made effortless.</h3>
              <p>One easy-to-use platform for airtime, data, electricity, cable TV and the digital essentials of everyday life.</p>
            </div>
            <div className="product-features">
              <span><Check size={14} /> Airtime & data</span>
              <span><Check size={14} /> Bill payments</span>
              <span><Check size={14} /> Simple, secure access</span>
            </div>
          </div>
          <div className="product-footer">
            <span>BUILT FOR THE EVERYDAY</span>
            <div className="product-footer-actions">
              <Link to="/products/elite-sub">Product details <ArrowRight size={14} /></Link>
              <a href="https://elitesub.online" target="_blank" rel="noreferrer">Visit Elite Sub <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </TiltCard>

        <TiltCard className="product-card product-card--leon">
          <div className="product-card-top">
            <div className="product-brand">
              <span className="product-logo product-logo--leon"><Layers3 size={20} /></span>
              <span><strong>LEON<span>VEST</span></strong><small>A MARVELX PRODUCT</small></span>
            </div>
            <span className="product-category">FINANCIAL TECHNOLOGY</span>
          </div>
          <div className="product-visual product-visual--leon">
            <div className="leon-sun" />
            <div className="leon-chart">
              <span className="chart-label">YOUR GOALS, GROWING</span>
              <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              <svg viewBox="0 0 360 112" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 94 C28 91 28 76 58 79 S90 89 116 67 S152 71 178 55 S211 58 237 35 S275 52 299 26 S334 30 360 8" />
                <path className="chart-fill" d="M0 94 C28 91 28 76 58 79 S90 89 116 67 S152 71 178 55 S211 58 237 35 S275 52 299 26 S334 30 360 8 L360 112 L0 112 Z" />
              </svg>
              <div className="chart-total"><small>GROUP SAVINGS GOAL</small><strong>₦ 850,000</strong></div>
            </div>
            <div className="coming-soon"><span /> IN THE WORKS <span className="coming-soon-tag">COMING SOON</span></div>
            <span className="leon-star">✳</span>
          </div>
          <div className="product-detail">
            <div>
              <h3>Small steps.<br />Bigger goals.</h3>
              <p>A considered way for individuals and groups to organize savings, manage contributions and reach financial goals together.</p>
            </div>
            <div className="product-features">
              <span><Check size={14} /> Personal & group goals</span>
              <span><Check size={14} /> Organized contributions</span>
              <span><Check size={14} /> Progress you can see</span>
            </div>
          </div>
          <div className="product-footer product-footer--leon">
            <span>DESIGNED TO GROW WITH YOU</span>
            <div className="product-footer-actions">
              <Link to="/products/leon-vest">Product details <ArrowRight size={14} /></Link>
              <Link to="/contact">Get product updates <ArrowRight size={15} /></Link>
            </div>
          </div>
        </TiltCard>
      </motion.div>
      <div className="product-horizon">
        <span className="horizon-symbol"><Sparkles size={16} /></span>
        <p><b>And there&apos;s more on the horizon.</b> We&apos;re always exploring what&apos;s next.</p>
        <Link to="/contact">Build with us <ArrowUpRight size={15} /></Link>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="approach section-pad" id="approach">
      <SectionHeading
        eyebrow="HOW WE BUILD"
        title={<>From first question<br /><span>to what&apos;s next.</span></>}
        text="Good technology doesn’t happen by accident. We bring clarity, care and craft to every step — then keep showing up after launch."
      />
      <div className="approach-track">
        <div className="track-line" />
        {approach.map((step, index) => (
          <article className={`approach-step${index % 2 ? " approach-step--offset" : ""}`} key={step.number}>
            <span className="step-node"><span /></span>
            <span className="step-number">{step.number}</span>
            <h3>{step.name}<ChevronDown size={15} /></h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
      <div className="approach-foot"><span>ALWAYS MOVING FORWARD</span><span>01 — 06</span></div>
    </section>
  );
}

function PageIntro({ label, title, text }: { label: string; title: React.ReactNode; text: string }) {
  return (
    <section className="route-intro">
      <div className="route-intro-inner">
        <div className="eyebrow"><span className="eyebrow-line" />{label}</div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function HomePage() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <Hero />
      <section className="home-intro section-pad" id="home-intro">
        <div className="home-intro-index">AN INDEPENDENT TECHNOLOGY COMPANY</div>
        <div className="home-intro-copy">
          <h2>One parent company.<br /><span>A growing world of products.</span></h2>
          <p>MARVELX builds and grows digital products of our own—bringing together technology, thoughtful design and a long-term view of what people need.</p>
          <Link className="inline-route-link" to="/about">Get to know MARVELX <ArrowRight size={15} /></Link>
        </div>
      </section>
      <section className="home-products section-pad" id="featured-products">
        <SectionHeading
          eyebrow="A FAMILY OF PRODUCTS"
          title={<>Useful ideas.<br /><span>Built under one roof.</span></>}
          text="Each MARVELX product has its own purpose, identity and place in the world. Discover the brands we’re building."
        />
        <motion.div
          className="home-product-grid"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
        >
          <TiltCard className="home-product-card">
          <Link className="home-product-tile home-product-tile--elite" to="/products/elite-sub">
            <span className="home-tile-meta">01 / FINTECH &amp; DIGITAL SERVICES</span>
            <span className="home-tile-mark home-tile-mark--elite">E</span>
            <strong>ELITE SUB</strong>
            <span className="home-tile-description">A simpler way to access everyday digital services.</span>
            <span className="home-tile-link">Discover Elite Sub <ArrowUpRight size={15} /></span>
            <span className="home-tile-orbit" aria-hidden="true" />
          </Link>
          </TiltCard>
          <TiltCard className="home-product-card">
          <Link className="home-product-tile home-product-tile--leon" to="/products/leon-vest">
            <span className="home-tile-meta">02 / FINANCIAL TECHNOLOGY</span>
            <span className="home-tile-mark home-tile-mark--leon">L</span>
            <strong>LEON VEST</strong>
            <span className="home-tile-description">A more organized way to save and reach goals together.</span>
            <span className="home-tile-status"><i /> COMING SOON</span>
            <span className="home-tile-link">Discover Leon Vest <ArrowUpRight size={15} /></span>
            <span className="home-tile-orbit" aria-hidden="true" />
          </Link>
          </TiltCard>
        </motion.div>
        <Link className="home-all-products" to="/products">Explore the product family <ArrowRight size={15} /></Link>
      </section>
      <section className="home-capabilities section-pad">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title={<>The capabilities behind<br /><span>what comes next.</span></>}
          text="The experience to take an idea from first conversation to something people can use, trust and come back to."
        />
        <div className="home-service-list">
          {services.slice(0, 4).map(({ title, icon: Icon }, index) => (
            <Link to="/services" key={title}>
              <span>0{index + 1}</span><Icon size={19} /><strong>{title}</strong><ArrowUpRight size={15} />
            </Link>
          ))}
        </div>
        <Link className="home-all-products" to="/services">Explore our capabilities <ArrowRight size={15} /></Link>
      </section>
      <section className="home-why section-pad">
        <div className="eyebrow eyebrow--light"><span className="eyebrow-line" /> WHY MARVELX</div>
        <h2>Built with care.<br /><span>Designed for the long run.</span></h2>
        <p>We pair innovation with thoughtful engineering, user-centered design and a commitment to keep improving.</p>
        <div className="home-why-points">
          {principles.slice(0, 3).map(({ number, title }) => <span key={number}><i>{number}</i>{title}</span>)}
        </div>
        <Link className="button button--outline" to="/about">What guides us <ArrowRight size={15} /></Link>
      </section>
      <section className="home-approach section-pad">
        <SectionHeading
          eyebrow="OUR APPROACH"
          title={<>From a good question<br /><span>to meaningful progress.</span></>}
          text="A clear, collaborative path from understanding the problem to improving what we launch."
        />
        <div className="home-approach-steps">
          {approach.map((step) => <span key={step.number}><i>{step.number}</i>{step.name}</span>)}
        </div>
        <Link className="home-all-products" to="/approach">See how we work <ArrowRight size={15} /></Link>
      </section>
      <section className="home-contact-cta">
        <span className="eyebrow"><span className="eyebrow-line" /> HAVE SOMETHING IN MIND?</span>
        <div><h2>Let’s build what’s next.</h2><p>Tell us about your idea, project or partnership.</p></div>
        <Link className="button button--primary" to="/contact">Start a conversation <ArrowUpRight size={15} /></Link>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro
        label="ABOUT MARVELX"
        title={<>We’re here to build<br /><span>what moves life forward.</span></>}
        text="An independent technology company creating digital products and intelligent systems to solve real problems and open up what’s possible."
      />
      <About />
      <section className="story-section section-pad">
        <SectionHeading
          eyebrow="OUR STORY"
          title={<>A parent company<br /><span>with a builder’s mindset.</span></>}
          text="MARVELX exists to create products—not just projects. We bring ideas to life, give them the foundations to grow and build a portfolio that can serve people in more ways over time."
        />
        <div className="story-pillars">
          <article><span>01 / OUR PHILOSOPHY</span><h3>Start with people.</h3><p>Technology earns its place when it makes something easier, clearer or more accessible for the people using it.</p></article>
          <article><span>02 / OUR PROMISE</span><h3>Build for the long term.</h3><p>We make deliberate decisions about reliability, trust and growth—not just what gets an idea launched.</p></article>
          <article><span>03 / OUR AMBITION</span><h3>Grow a family of brands.</h3><p>We’re building a company that can support multiple independent products, each with a distinct purpose and shared standards.</p></article>
        </div>
        <div className="story-values"><span>OUR VALUES</span><strong>Innovation</strong><i /> <strong>Excellence</strong><i /> <strong>Reliability</strong><i /> <strong>Customer satisfaction</strong></div>
      </section>
      <section className="home-contact-cta">
        <span className="eyebrow"><span className="eyebrow-line" /> BUILD THE FUTURE WITH US</span>
        <div><h2>Let’s make good ideas useful.</h2><p>We’re always open to a thoughtful conversation.</p></div>
        <Link className="button button--primary" to="/contact">Get in touch <ArrowUpRight size={15} /></Link>
      </section>
    </>
  );
}

function ProductsPage() {
  return (
    <>
      <PageIntro
        label="THE MARVELX PORTFOLIO"
        title={<>Independent products.<br /><span>One shared ambition.</span></>}
        text="Meet the digital brands built and owned by MARVELX TECHNOLOGIES—each made for a different need, each designed to grow."
      />
      <Products />
      <section className="future-products-section section-pad">
        <span className="future-products-icon"><Blocks size={22} /></span>
        <div><span className="eyebrow">WHAT’S NEXT</span><h2>More ideas are taking shape.</h2><p>We’re exploring new ways to make everyday services more useful. Future product announcements will appear here.</p></div>
        <Link className="button button--primary" to="/contact">Partner with MARVELX <ArrowUpRight size={15} /></Link>
      </section>
    </>
  );
}

function ProductDetailPage({ product }: { product: "elite" | "leon" }) {
  const isElite = product === "elite";
  const details = isElite
    ? {
        eyebrow: "A MARVELX PRODUCT · FINTECH / DIGITAL SERVICES",
        title: <>Everyday services,<br /><span>one easy place.</span></>,
        text: "Elite Sub is a digital VTU platform that makes it easy to purchase airtime and data, pay electricity bills, subscribe to cable TV and access other digital services.",
        features: ["Airtime and data purchases", "Electricity bill payments", "Cable TV subscriptions", "A convenient home for everyday digital services"],
      }
    : {
        eyebrow: "A MARVELX PRODUCT · FINANCIAL TECHNOLOGY / SAVINGS",
        title: <>Make room for<br /><span>what’s next.</span></>,
        text: "Leon Vest is a digital savings and contribution platform designed to help individuals and groups organize savings, manage contributions and work toward financial goals.",
        features: ["Organize personal savings goals", "Coordinate group contributions", "Keep progress clear and easy to follow", "Build better financial habits together"],
      };

  return (
    <>
      <PageIntro label={details.eyebrow} title={details.title} text={details.text} />
      <section className={`product-detail-page section-pad ${isElite ? "product-detail-page--elite" : "product-detail-page--leon"}`}>
        <div className="product-detail-page-art" aria-label={`${isElite ? "Elite Sub" : "Leon Vest"} product concept artwork`}>
          <div className="detail-art-orbit" />
          <div className={`detail-art-card ${isElite ? "detail-art-card--elite" : "detail-art-card--leon"}`}>
            <div className="detail-art-header">
              <span className={`detail-art-mark ${isElite ? "detail-art-mark--elite" : "detail-art-mark--leon"}`}>{isElite ? "E" : "L"}</span>
              <span><small>A MARVELX PRODUCT</small><strong>{isElite ? "ELITE SUB" : "LEON VEST"}</strong></span>
            </div>
            {isElite ? (
              <>
                <span className="detail-app-greeting">Your everyday, connected.</span>
                <span className="detail-app-balance">WALLET BALANCE <b>••••••</b></span>
                <div className="detail-app-actions"><span><i><Zap size={15} /></i>Airtime</span><span><i><Network size={15} /></i>Data</span><span><i><CreditCard size={15} /></i>Bills</span></div>
                <span className="detail-app-caption">Illustrative product preview</span>
              </>
            ) : (
              <>
                <span className="detail-leon-goal">Make room for <em>what’s next.</em></span>
                <span className="detail-leon-progress"><i /></span>
                <span className="detail-leon-caption">Save together. Grow together.</span>
                <span className="detail-app-caption">Illustrative product concept</span>
              </>
            )}
          </div>
          {!isElite && <span className="product-coming-label"><i /> COMING SOON</span>}
        </div>
        <div className="product-detail-page-copy">
          <span className="eyebrow"><span className="eyebrow-line" /> PRODUCT OVERVIEW</span>
          <h2>{isElite ? "Digital essentials, without the extra steps." : "A more considered way to save."}</h2>
          <p>{details.text}</p>
          <ul className="detail-feature-list">
            {details.features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}
          </ul>
          {isElite
            ? <a className="button button--primary" href="https://elitesub.online" target="_blank" rel="noreferrer">Visit Elite Sub <ArrowUpRight size={15} /></a>
            : <Link className="button button--primary" to="/contact">Get Leon Vest updates <ArrowRight size={15} /></Link>}
        </div>
      </section>
      {!isElite && (
        <section className="how-it-works section-pad">
          <SectionHeading eyebrow="HOW IT WORKS" title={<>Make progress,<br /><span>one contribution at a time.</span></>} text="Leon Vest is being developed to make personal saving and group contributions easier to organize. Product details will be shared as launch approaches." />
          <div className="leon-steps">
            {["Set a goal", "Choose your rhythm", "Contribute together", "Track your progress"].map((item, index) => <article key={item}><span>0{index + 1}</span><h3>{item}</h3></article>)}
          </div>
        </section>
      )}
      <section className="product-detail-footer-cta"><p>Part of a growing family of MARVELX products.</p><Link to="/products">Explore all products <ArrowRight size={15} /></Link></section>
    </>
  );
}

function ServicesPage() {
  const descriptions = [
    "Fast, accessible websites shaped around your brand, audience and business goals.",
    "Mobile experiences designed to make your product useful wherever people are.",
    "Purpose-built software that fits the way your business actually works.",
    "Research-led interfaces and product journeys that make complex tasks feel clear.",
    "Connect your tools and services with reliable, well-considered API integrations.",
    "Thoughtful fintech platforms and payment experiences designed for everyday use.",
    "Reduce repetitive work with automation that gives teams time back.",
    "Practical technology guidance to help you choose the right next step.",
  ];

  return (
    <>
      <PageIntro
        label="OUR CAPABILITIES"
        title={<>The right capability<br /><span>for what comes next.</span></>}
        text="Our in-house expertise brings ideas from first conversation to launch—and helps them keep improving."
      />
      <section className="services-page section-pad">
        <div className="services-page-grid">
          {services.map(({ title, icon: Icon }, index) => (
            <article key={title}>
              <div className="services-page-card-top"><span>0{index + 1}</span><Icon size={21} /></div>
              <h2>{title}</h2>
              <p>{descriptions[index]}</p>
              <Link to="/contact">Discuss a project <ArrowRight size={14} /></Link>
            </article>
          ))}
        </div>
      </section>
      <section className="home-contact-cta">
        <span className="eyebrow"><span className="eyebrow-line" /> HAVE A CHALLENGE TO SOLVE?</span>
        <div><h2>Bring us the problem.</h2><p>We’ll help you find a thoughtful way forward.</p></div>
        <Link className="button button--primary" to="/contact">Talk to our team <ArrowUpRight size={15} /></Link>
      </section>
    </>
  );
}

function ApproachPage() {
  return (
    <>
      <PageIntro
        label="OUR APPROACH"
        title={<>Thoughtfully built.<br /><span>From start to what’s next.</span></>}
        text="A practical, collaborative process brings clarity to the challenge, focus to the work and care to what we put into the world."
      />
      <Approach />
      <section className="approach-principles section-pad">
        <SectionHeading eyebrow="HOW WE WORK" title={<>Clear thinking.<br /><span>Open collaboration.</span></>} text="We keep the people and purpose behind the product close at every stage—so decisions stay grounded and progress stays visible." />
        <div className="approach-principle-row"><span>01</span><strong>Make the problem clear before reaching for a solution.</strong></div>
        <div className="approach-principle-row"><span>02</span><strong>Share progress early and invite useful feedback.</strong></div>
        <div className="approach-principle-row"><span>03</span><strong>Build for real use, then keep learning from it.</strong></div>
      </section>
    </>
  );
}

function Contact() {
  const [submissionMessage, setSubmissionMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const subject = encodeURIComponent(String(formData.get("subject")));
    const body = encodeURIComponent(
      `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmissionMessage(
      `Your email app should open with a draft addressed to ${CONTACT_EMAIL}. Replace this placeholder inbox with MARVELX's official email before launch.`,
    );
  }

  return (
    <section className="contact section-pad" id="contact">
      <div className="contact-intro">
        <div className="eyebrow"><span className="eyebrow-line" /> START A CONVERSATION</div>
        <h2>Have an idea?<br /><span>Let&apos;s build it.</span></h2>
        <p>We&apos;re always interested in thoughtful ideas, meaningful collaborations and people who want to build something useful.</p>
        <div className="contact-aside">
          <span className="aside-icon"><ArrowDownRight size={18} /></span>
          <span>Tell us what you&apos;re imagining.<br /><b>We&apos;ll take it from there.</b></span>
        </div>
        <div className="contact-coordinates">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
      <div className="contact-form-wrap">
        <form onSubmit={handleSubmit}>
          <div className="form-heading"><span>01 / YOUR MESSAGE</span><span>ALL FIELDS REQUIRED</span></div>
          <label>
            <span>Your name</span>
            <input name="name" type="text" placeholder="How should we address you?" autoComplete="name" required />
          </label>
          <label>
            <span>Email address</span>
            <input name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
          </label>
          <label>
            <span>Subject</span>
            <input name="subject" type="text" placeholder="What would you like to explore?" required />
          </label>
          <label>
            <span>Your message</span>
            <textarea name="message" rows={3} placeholder="A little about your idea, project or question..." required />
          </label>
          <button className="button button--primary form-submit" type="submit">Send your message <ArrowRight size={16} /></button>
          <p className="form-privacy"><ShieldCheck size={13} /> Your email app will open with a draft; this site does not store your details.</p>
          {submissionMessage && <p className="form-status" role="status">{submissionMessage}</p>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Building Technology.<br /><b>Powering Possibilities.</b></p>
          <span className="footer-description">An independent technology company building digital products for a more connected world.</span>
          <span className="footer-tagline">AN INDEPENDENT TECHNOLOGY COMPANY</span>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-heading">COMPANY</span>
            <Link to="/about">About MARVELX</Link>
            <Link to="/services">Services</Link>
            <Link to="/approach">Our approach</Link>
            <Link to="/contact">Careers <span className="footer-enquire">ENQUIRE</span></Link>
          </div>
          <div>
            <span className="footer-heading">OUR PRODUCTS</span>
            <a href="https://elitesub.online" target="_blank" rel="noreferrer">Elite Sub <ArrowUpRight size={12} /></a>
            <Link to="/products/leon-vest">Leon Vest <span className="footer-soon">SOON</span></Link>
            <Link to="/products">Future products</Link>
          </div>
          <div>
            <span className="footer-heading">CONTACT</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} <ArrowUpRight size={12} /></a>
            <Link to="/contact">Start a conversation <ArrowUpRight size={12} /></Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 MARVELX TECHNOLOGIES. ALL RIGHTS RESERVED.</span>
        <span className="footer-bottom-center"><i /> BUILT FOR WHAT&apos;S NEXT</span>
        <motion.a
          className="footer-back-top"
          href="#top"
          whileHover={reduceMotion ? undefined : { y: -2 }}
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
          }}
        >
          BACK TO TOP <ArrowUpRight size={13} />
        </motion.a>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const metadata: Record<string, { title: string; description: string }> = {
      "/": {
        title: "MARVELX TECHNOLOGIES — Building Technology. Powering Possibilities.",
        description: "MARVELX TECHNOLOGIES builds digital products, software solutions and intelligent platforms that power businesses and simplify everyday life.",
      },
      "/about": {
        title: "About MARVELX TECHNOLOGIES — Our Story, Mission & Vision",
        description: "Meet MARVELX TECHNOLOGIES: an independent parent company building a growing family of digital products for a more connected world.",
      },
      "/products": {
        title: "Our Products — MARVELX TECHNOLOGIES",
        description: "Explore digital products built and owned by MARVELX TECHNOLOGIES, including Elite Sub and Leon Vest.",
      },
      "/products/elite-sub": {
        title: "Elite Sub — Everyday Digital Services | MARVELX",
        description: "Discover Elite Sub, the MARVELX VTU platform for airtime, data, electricity bills, cable TV and digital services.",
      },
      "/products/leon-vest": {
        title: "Leon Vest — Digital Savings Platform | MARVELX",
        description: "Meet Leon Vest, a coming-soon digital savings and contributions platform from MARVELX TECHNOLOGIES.",
      },
      "/services": {
        title: "Technology Services — MARVELX TECHNOLOGIES",
        description: "Explore MARVELX capabilities in software, websites, mobile applications, fintech, design, integrations and automation.",
      },
      "/approach": {
        title: "Our Approach — MARVELX TECHNOLOGIES",
        description: "Discover how MARVELX turns ideas into products through discovery, strategy, design, development, launch and continuous improvement.",
      },
      "/contact": {
        title: "Contact MARVELX TECHNOLOGIES",
        description: "Talk to MARVELX about product partnerships, project enquiries and technology ideas.",
      },
    };
    const current = metadata[pathname] ?? {
      title: "Page Not Found — MARVELX TECHNOLOGIES",
      description: "This MARVELX page could not be found. Explore the company, its products and its capabilities.",
    };
    document.title = current.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", current.description);
  }, [pathname]);

  return null;
}

function AppLayout() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <CursorGlow />
        <ScrollToTop />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/elite-sub" element={<ProductDetailPage product="elite" />} />
              <Route path="/products/leon-vest" element={<ProductDetailPage product="leon" />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/approach" element={<ApproachPage />} />
              <Route path="/contact" element={<><PageIntro label="CONTACT MARVELX" title={<>Have an idea?<br /><span>Let’s build it.</span></>} text="Tell us what you’re thinking. We’re open to project enquiries, product partnerships and a good conversation about what’s possible." /><Contact /></>} />
              <Route path="*" element={<><PageIntro label="PAGE NOT FOUND" title={<>This page isn’t<br /><span>on our map yet.</span></>} text="The page may have moved. Head back home or explore our products and capabilities." /><div className="not-found-links"><Link className="button button--primary" to="/">Back to MARVELX home <ArrowRight size={15} /></Link><Link to="/products">Explore products <ArrowUpRight size={15} /></Link></div></>} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
