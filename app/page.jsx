import Link from "next/link";
import SiteHeader from "./components/SiteHeader";

const projects = [
  {
    number: "01", href: "/work/designpilot",
    name: "DesignPilot",
    type: "Open-source · AI design workflow",
    description:
      "An experimental design skill intended to help AI tools follow a more thoughtful, structured UI design process.",
    tags: ["Design systems", "AI workflows", "Documentation"],
    visual: "pilot",
    note: "Structured skill architecture and discovery workflow guiding AI tools toward intentional UI decisions.",
  },
  {
    number: "02", href: "/work/fireguard",
    name: "FireGuard",
    type: "Mobile product · UI/UX · Flutter",
    description:
      "A mobile application concept focused on making fire-safety information and reporting easier to access.",
    tags: ["Product design", "Figma", "Flutter", "API integration"],
    visual: "fireguard",
    note: "My contribution: interface design in Figma, Flutter frontend, and backend API development.",
  },
  {
    number: "03", href: "/work/asgori",
    name: "Asgori",
    type: "Web product · Product thinking",
    description:
      "An Ethiopia-focused stays platform concept, designed around a welcoming and locally relevant booking experience.",
    tags: ["Product thinking", "Web experience", "UX"],
    visual: "asgori",
    note: "Brand direction, search flow, and locally grounded booking experience concept.",
  },
  {
    number: "04", href: "/work/hone-music",
    name: "Hone Music",
    type: "E-commerce · Web experience",
    description:
      "An online music-instrument store concept with attention to product discovery and a clear shopping journey.",
    tags: ["E-commerce", "User flows", "Web design"],
    visual: "hone",
    note: "Focused on instrument comparison, product discovery, and delivery-or-showroom flows.",
  },
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function ProjectVisual({ type }) {
  if (type === "fireguard") {
    return (
      <div className="visual visual-fireguard-real">
        <div className="fireguard-phone-frame">
          <img
            src="/fireguard-app.jpg"
            alt="FireGuard mobile app showing active fire emergency alert, zone status, MQ-2 smoke sensor reading, and firefighter response status"
          />
        </div>
        <div className="visual-label">FIREGUARD / MOBILE</div>
      </div>
    );
  }
  if (type === "asgori") {
    return (
      <div className="visual visual-asgori-real">
        <img
          className="asgori-shot-sub"
          src="/asgori-stays.jpg"
          alt="Asgori recommended stays listing cards in Hawassa, Bishoftu, Bahir Dar, and Gonder"
        />
        <div className="visual-label">ASGORI / STAYS PLATFORM</div>
      </div>
    );
  }
  if (type === "hone") {
    return (
      <div className="visual visual-hone-real">
        <img
          src="/hone-music-hero.jpg"
          alt="Redesigned Hone Music e-commerce hero featuring matte black electric and acoustic guitars, editorial typography, and warm brass accents"
        />
        <div className="visual-label">HONE MUSIC / E-COMMERCE</div>
      </div>
    );
  }
  return (
    <div className="visual visual-pilot-preview">
      <img
        src="/designpilot-social-preview.png"
        alt="DesignPilot — Design intelligence for AI coding agents"
      />
      <div className="visual-label">DESIGNPILOT / AI DESIGN SKILL</div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <Link className="project-visual-wrap project-click" href={project.href} aria-label={`View ${project.name} case study`}>
        <ProjectVisual type={project.visual} />
      </Link>
      <div className="project-meta">
        <span>{project.number} / {project.type}</span>
        <Link className="project-arrow" href={project.href} aria-label={`Read ${project.name} case study`}><Arrow diagonal /></Link>
      </div>
      <h3><Link href={project.href}>{project.name}</Link></h3>
      <p>{project.description}</p>
      <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <p className="project-note">{project.note}</p>
      <Link className="case-study-link" href={project.href}>View case study <Arrow /></Link>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <SiteHeader isHome />

      <section className="hero section-shell" id="top">
        <div className="hero-topline"><span>INDEPENDENT DESIGNER & DEVELOPER</span><span>ADDIS ABABA, ETHIOPIA</span></div>
        <div className="hero-main">
          <div>
            <p className="eyebrow"><span className="status-dot" /> OPEN TO SELECT OPPORTUNITIES</p>
            <h1>Designing<br />with <em>intention.</em></h1>
          </div>
          <div className="hero-aside">
            <div className="hero-portrait-wrap">
              <span className="hero-portrait-ring" aria-hidden="true" />
              <span className="hero-portrait-tick tick-tl" aria-hidden="true" />
              <span className="hero-portrait-tick tick-tr" aria-hidden="true" />
              <span className="hero-portrait-tick tick-bl" aria-hidden="true" />
              <span className="hero-portrait-tick tick-br" aria-hidden="true" />
              <div className="hero-portrait">
                <img
                  src="/photofme.jpg"
                  alt="Portrait of Firaol Bashada"
                />
              </div>
              <span className="hero-portrait-tag" aria-hidden="true">
                <i /> FIG. 01
              </span>
            </div>
            <p>I&apos;m Firaol — a software engineering student &amp; product designer who shapes clear digital experiences and evaluates AI-generated interfaces with engineering rigor.</p>
            <a className="text-link" href="#work">Explore selected work <Arrow /></a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>UI / UX DESIGN</span><span>AI UI EVALUATION</span><span>SOFTWARE ENGINEERING</span>
          <span className="scroll-cue">SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="intro-band">
        <div className="section-shell intro-inner">
          <span className="section-index">A LITTLE ABOUT MY WORK / 001</span>
          <p>I care about the details that make a digital product feel clear, considered, and easy to use—combining a designer&apos;s eye, an engineer&apos;s mindset, and structured critique of both human and AI-generated interfaces.</p>
        </div>
      </section>

      <section className="work-section section-shell" id="work">
        <div className="section-heading">
          <div><span className="section-index">SELECTED PROJECTS / 002</span><h2>Work in<br /><em>progress.</em></h2></div>
          <p>A selection of projects and experiments across product design, interface development, and AI-assisted workflows.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </section>

      <section className="home-evaluation-section section-shell">
        <div className="section-heading">
          <div>
            <span className="section-index">AI UI EVALUATION &amp; CRITIQUE / 003</span>
            <h2>Critiquing &amp;<br /><em>refining AI UI.</em></h2>
          </div>
          <p>Beyond building interfaces from scratch, I systematically inspect, score, and redesign AI-generated and product UIs with evidence.</p>
        </div>

        <div className="home-evaluation-grid">
          <Link href="/design-evaluation/ai-critique" className="home-eval-card">
            <span className="home-eval-kicker">CASE STUDY · AI UI CRITIQUE</span>
            <h3>NORTH Analytics — Original vs. Redesign</h3>
            <p>Preserved an unmodified AI-generated SaaS dashboard, identified concrete visual &amp; data-scope flaws, scored it across 6 dimensions, and built an interactive redesign.</p>
            <span className="home-eval-cta">Read AI critique case study <Arrow /></span>
          </Link>

          <Link href="/design-evaluation/studio-workspace" className="home-eval-card">
            <span className="home-eval-kicker">CASE STUDY · WORKSPACE DESIGN</span>
            <h3>Fira&apos;s Studio — Creative Team Workspace</h3>
            <p>1440×1000 project management workspace designed for calm clarity, milestone-linked cards, cross-highlighted deadlines, and WCAG AA contrast.</p>
            <span className="home-eval-cta">Explore workspace case study <Arrow /></span>
          </Link>
        </div>

        <div className="home-eval-all">
          <Link className="text-link" href="/design-evaluation">View all Design Notes &amp; Evaluation Rubric <Arrow /></Link>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="section-shell approach-inner">
          <div><span className="section-index">HOW I THINK / 004</span><h2>Good design is<br /><em>more than looks.</em></h2></div>
          <div className="principles">
            <article><span>01</span><div><h3>Clarity first</h3><p>A strong interface makes the important things easy to understand and the next step easy to find.</p></div></article>
            <article><span>02</span><div><h3>Consistency matters</h3><p>Typography, spacing, color, and components should work together as one coherent system.</p></div></article>
            <article><span>03</span><div><h3>Details have a purpose</h3><p>Visual polish should support usability, not compete with it. Every choice should have a reason.</p></div></article>
          </div>
        </div>
      </section>

      <section className="about-section section-shell" id="about">
        <div><span className="section-index">A BIT ABOUT ME / 005</span><h2>Designer&apos;s eye.<br /><em>Builder&apos;s mindset.</em></h2></div>
        <div className="about-copy">
          <p>I&apos;m a fourth-year Software Engineering student at Addis Ababa Science and Technology University. I work across UI/UX design, frontend and backend development, and Flutter mobile development.</p>
          <p>I enjoy understanding why a design works: how hierarchy guides attention, how spacing creates rhythm, and how thoughtful interaction makes a product feel natural. I&apos;m also exploring AI engineering and how AI can become a useful part of real products.</p>
          <p>In 2025, I placed first in a GDG hackathon — an experience that challenged me to think, collaborate, and build under pressure.</p>
          <div className="tool-list"><span>TOOLS & TECHNOLOGIES</span><p>Figma · Flutter · React · Next.js · JavaScript · Python · Git</p></div>
        </div>
      </section>

      <footer className="footer">
        <div className="section-shell">
          <span className="section-index">HAVE A PROJECT IN MIND? / 006</span>
          <h2>Let&apos;s make<br /><em>something useful.</em></h2>
          <a className="footer-cta" href="mailto:design.with.firaol@gmail.com">design.with.firaol@gmail.com <Arrow diagonal /></a>
          <div className="footer-bottom"><span>© 2026 FIRAOL BASHADA</span><a href="https://github.com/firaol20" target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a><span>BUILT WITH CURIOSITY.</span></div>
        </div>
      </footer>
    </main>
  );
}
