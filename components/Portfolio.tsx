"use client";

import { motion, useReducedMotion } from "framer-motion";

const projects = [
  {
    number: "01",
    name: "Fiidom AliExpress Dropship",
    category: "SHOPIFY EMBEDDED APP",
    period: "Oct 2025 — Aug 2026",
    summary:
      "A dropshipping solution connecting AliExpress suppliers and Shopify, with AI-assisted product workflows and real-time processing updates.",
    contribution:
      "Built and maintained Shopify embedded app UI with Polaris and App Bridge, implemented real-time updates with Pusher, developed AI-supported product flows, and integrated backend REST APIs.",
    stack: [
      "React.js",
      "TypeScript",
      "Shopify Polaris",
      "App Bridge",
      "Pusher",
      "REST API",
    ],
    href: "https://apps.shopify.com/fiidomds",
    linkLabel: "Shopify App Store",
  },
  {
    number: "02",
    name: "MCNC Exchange",
    category: "CRYPTOCURRENCY TRADING PLATFORM",
    period: "Mar 2024 — Aug 2025",
    summary:
      "A digital-asset trading platform featuring real-time market data, trading tools, and portfolio management.",
    contribution:
      "Implemented interfaces from Figma, integrated REST APIs and WebSocket data, worked on authentication and user flows, integrated financial charts, and optimized frontend rendering.",
    stack: [
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "WebSocket",
    ],
  },
  {
    number: "03",
    name: "NFTGram",
    category: "NFT MARKETPLACE",
    period: "Ezcon project",
    summary:
      "An NFT marketplace for creating, buying, and selling digital assets, with blockchain integration and support for token standards.",
    contribution:
      "Built and maintained responsive UI from Figma, considered cross-browser compatibility and accessibility, and collaborated with backend, design, business, and customer teams using Scrum.",
    stack: ["Next.js", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS"],
  },
];

const skills = [
  "Next.js",
  "React.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML & CSS",
  "Shopify Polaris",
  "Shopify App Bridge",
  "REST API",
  "WebSocket",
  "Pusher",
];

export default function Portfolio() {
  const reduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 26 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <main id="top" className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Thanh Son Tran home">
          ST<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="top-contact" href="mailto:thanhsontran127@gmail.com">
          <span className="availability-dot" /> Let&apos;s talk
        </a>
      </header>

      <section className="hero page-width">
        <motion.div
          className="hero-copy-block"
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease }}
        >
          <p className="eyebrow">
            <span /> FRONTEND DEVELOPER · HO CHI MINH CITY
          </p>
          <h1>
            I build thoughtful
            <br />
            digital <em>experiences.</em>
          </h1>
          <p className="hero-description">
            I&apos;m Thanh Son Tran, a Frontend Developer who enjoys building
            responsive interfaces, integrating APIs, and turning product ideas
            into practical web experiences.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <span>↘</span>
            </a>
            <a
              href="/CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              View my CV <span>↗</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1, delay: 0.15, ease }}
          aria-hidden="true"
        >
          <div className="art-ring ring-a" />
          <div className="art-ring ring-b" />
          <div className="art-ring ring-c" />
          <div className="art-glow" />
          <div className="art-letter">
            S<span>.</span>
          </div>
          <span className="art-label label-a">BUILD WITH PURPOSE</span>
          <span className="art-label label-b">REACT / NEXT.JS / TS</span>
          <span className="art-plus plus-a">+</span>
          <span className="art-plus plus-b">+</span>
        </motion.div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-track">
            <i />
          </span>
          <span>01 — 04</span>
        </div>
      </section>

      <section id="work" className="work-section page-width section">
        <motion.div
          className="section-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease }}
        >
          <div>
            <p className="eyebrow">SELECTED EXPERIENCE</p>
            <h2>
              Work that <em>matters.</em>
            </h2>
          </div>
          <p className="section-intro">
            Products and interfaces I&apos;ve helped build across e-commerce and
            digital assets.
          </p>
        </motion.div>

        <div className="project-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65, delay: index * 0.07, ease }}
            >
              <div className="project-number">{project.number}</div>
              <div className="project-content">
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="contribution">
                  <span>MY CONTRIBUTION</span>
                  <p>{project.contribution}</p>
                </div>
                <div className="tags">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="project-detail">
                <span>{project.period}</span>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.linkLabel} ↗
                  </a>
                ) : (
                  <span className="muted-detail">
                    Details available on request
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section page-width section">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease }}
        >
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>
            Curious by nature.
            <br />
            <em>Frontend by craft.</em>
          </h2>
        </motion.div>
        <motion.div
          className="about-details"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
        >
          <p>
            I&apos;m driven by a passion for refining technical skills and
            streamlining processes. I enjoy learning, improving usability, and
            working with cross-functional teams to deliver thoughtful products.
          </p>
          <div className="education-row">
            <span className="small-label">EDUCATION</span>
            <div>
              <strong>International University</strong>
              <span>Bachelor of Computer Science</span>
              <span>Sep 2019 — Sep 2025</span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="skills-section page-width section">
        <div className="skills-heading">
          <p className="eyebrow">TOOLS OF THE TRADE</p>
          <h2>
            My toolkit<em>.</em>
          </h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-row"
              key={skill}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.035 }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{skill}</strong>
              <span className="skill-arrow">↗</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section page-width">
        <motion.div
          className="contact-panel"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>
            Let&apos;s make
            <br />
            <em>something useful.</em>
          </h2>
          <a
            className="button button-primary"
            href="mailto:thanhsontran127@gmail.com"
          >
            Email me
          </a>
          <p className="contact-email">Mail: thanhsontran127@gmail.com</p>
          <p className="contact-email">Phone: +84 916 407 532</p>
          <div className="contact-orbit" aria-hidden="true" />
        </motion.div>
      </section>

      <footer className="footer page-width">
        <a className="brand" href="#top">
          ST<span>.</span>
        </a>
        <span>Designed &amp; built by Thanh Son Tran</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
