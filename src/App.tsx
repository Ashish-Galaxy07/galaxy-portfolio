import { FormEvent, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Github, Instagram, Linkedin, Mail, Menu, X } from "lucide-react";
import { portfolio } from "./content/portfolio";

const nav = ["Work", "About", "Skills", "Journey", "Contact"];

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.22, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}

function CustomCursor() {
  const reduced = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 24, stiffness: 300, mass: 0.35 });
  const springY = useSpring(y, { damping: 24, stiffness: 300, mass: 0.35 });

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, x, y]);

  if (reduced) return null;
  return (
    <motion.div className="custom-cursor" style={{ x: springX, y: springY }} aria-hidden="true" />
  );
}

function AmbientBackground() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const firstY = useTransform(scrollYProgress, [0, 1], [-80, 380]);
  const secondY = useTransform(scrollYProgress, [0, 1], [140, -280]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -240]);
  return (
    <div className="ambient-scene" aria-hidden="true">
      <motion.div className="ambient-glow ambient-glow-one" style={reduced ? {} : { y: firstY }} />
      <motion.div className="ambient-glow ambient-glow-two" style={reduced ? {} : { y: secondY }} />
      <motion.div className="ambient-grid" style={reduced ? {} : { y: gridY }} />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Back to top">
        AK<span>.</span>
      </a>
      <nav aria-label="Main navigation">
        {nav.map((item) => (
          <a href={`#${item.toLowerCase()}`} key={item}>
            {item}
          </a>
        ))}
      </nav>
      <a className="resume-link" href={portfolio.resumeUrl} download>
        <Download size={15} /> Resume
      </a>
      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {nav.map((item) => (
              <a href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} key={item}>
                {item}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="top" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <motion.div
        className="orb orb-one"
        animate={reduced ? {} : { x: [0, 38, 0], y: [0, -25, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb orb-two"
        animate={reduced ? {} : { x: [0, -35, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="hero-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          ASHISH KUMAR <i /> SOFTWARE DEVELOPER <i /> CURIOUS LEARNER
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          Making the
          <br />
          <em>next thing</em>
          <br />
          feel obvious.
        </motion.h1>
        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
        >
          <p>{portfolio.tagline} Based in India, learning fast and building with intent.</p>
          <a href="#work" className="round-link" aria-label="See selected work">
            <ArrowDown size={19} />
          </a>
        </motion.div>
      </div>
      <p className="hero-index" aria-hidden="true">
        01 — 05
      </p>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="section work">
      <Reveal>
        <SectionHeading eyebrow="Selected work" title="A few things I’ve made." />
      </Reveal>
      <div className="project-list">
        {portfolio.projects.map((project, index) => (
          <Reveal delay={index * 0.05} key={project.title}>
            <article className="project">
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  loading={index > 0 ? "lazy" : "eager"}
                />
                <span>{project.number}</span>
              </div>
              <div className="project-copy">
                <div>
                  <p className="project-summary">{project.summary}</p>
                  <h3>{project.title}</h3>
                </div>
                <p className="project-description">{project.description}</p>
                <p className="project-outcome">
                  <b>Focus</b> {project.outcome}
                </p>
                <div className="project-footer">
                  <ul>
                    {project.tech.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} source on GitHub`}
                  >
                    View source <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about">
      <Reveal>
        <SectionHeading eyebrow="About" title={portfolio.about.heading} />
      </Reveal>
      <Reveal delay={0.1}>
        <div className="about-content">
          <p>{portfolio.about.body}</p>
          <div className="stats">
            <div>
              <strong>04</strong>
              <span>Shipped projects</span>
            </div>
            <div>
              <strong>03+</strong>
              <span>Hackathons</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>Curiosity</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
function Skills() {
  return (
    <section id="skills" className="section skills">
      <Reveal>
        <SectionHeading eyebrow="Capabilities" title="Tools are useful. Taste is essential." />
      </Reveal>
      <div className="skill-grid">
        {portfolio.skills.map((group, i) => (
          <Reveal delay={i * 0.06} key={group.category}>
            <div className="skill-card">
              <span>0{i + 1}</span>
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Journey() {
  return (
    <section id="journey" className="section journey">
      <Reveal>
        <SectionHeading eyebrow="Journey" title="Always in motion." />
      </Reveal>
      <div className="timeline">
        {portfolio.journey.map((item, i) => (
          <Reveal delay={i * 0.07} key={item.title}>
            <article>
              <p>{item.period}</p>
              <div>
                <span className="timeline-dot" />
                <h3>{item.title}</h3>
                <h4>{item.org}</h4>
                <p>{item.detail}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
function Contact() {
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    try {
      const response = await fetch("https://formspree.io/f/xlgzwarg", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error("Unable to send message");
      form.reset();
      setSent(true);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };
  return (
    <section id="contact" className="section contact">
      <Reveal>
        <p className="eyebrow">
          LET’S CONNECT <i /> OPEN TO OPPORTUNITIES
        </p>
        <h2>
          Have a thoughtful
          <br />
          <em>idea?</em> Let’s talk.
        </h2>
        <div className="contact-grid">
          <div className="contact-links">
            <p>Open to internships, collaborations, and thoughtful product work.</p>
            <a className="email" href={`mailto:${portfolio.email}`}>
              <Mail size={17} /> {portfolio.email}
            </a>
            <div className="contact-socials">
              <a href={portfolio.socials.github} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
              <a href={portfolio.socials.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>
          <a className="email" href={`mailto:${portfolio.email}`}>
            {portfolio.email} <ArrowUpRight />
          </a>
          <form onSubmit={submit}>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" placeholder="Jane Doe" required />
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="jane@example.com" required />
            <label htmlFor="message">A quick note is all it takes.</label>
            <textarea id="message" name="message" placeholder="What are you working on?" required />
            <button type="submit">
              {sent ? "Opening your email client…" : "Start a conversation"}{" "}
              <ArrowUpRight size={17} />
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <p>© {new Date().getFullYear()} Ashish Kumar</p>
      <div>
        <a href={portfolio.socials.github} target="_blank" rel="noreferrer">
          <Github size={18} />
          <span className="sr-only">GitHub</span>
        </a>
        <a href={portfolio.socials.linkedin} target="_blank" rel="noreferrer">
          <Linkedin size={18} />
          <span className="sr-only">LinkedIn</span>
        </a>
        <a href={`mailto:${portfolio.email}`}>
          <Mail size={18} />
          <span className="sr-only">Email</span>
        </a>
        <a href={portfolio.socials.instagram} target="_blank" rel="noreferrer">
          <Instagram size={18} />
          <span className="sr-only">LinkedIn</span>
        </a>
      </div>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}

export function App() {
  return (
    <>
      <AmbientBackground />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <Work />
        <About />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
