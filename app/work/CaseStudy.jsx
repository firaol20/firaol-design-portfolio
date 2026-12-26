import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

export default function CaseStudy({ project }) {
  return (
    <main className="case-page">
      <SiteHeader />

      <section className="case-hero section-shell">
        <Link className="back-link" href="/#work">← Back to selected work</Link>
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}<br /><em>{project.subtitle}</em></h1>
        <p className="case-intro">{project.intro}</p>
        <div className="case-facts">
          <div><span>MY ROLE</span><strong>{project.role}</strong></div>
          <div><span>FOCUS</span><strong>{project.focus}</strong></div>
          <div><span>STATUS</span><strong>{project.status}</strong></div>
        </div>
        {project.repoUrl && (
          <a
            className="case-repo-link"
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            View repository on GitHub ↗
          </a>
        )}
      </section>

      {project.images?.length ? (
        <section
          className={`case-gallery section-shell${
            project.galleryLayout === "desktop-mobile"
              ? " case-gallery-pair"
              : project.images.length === 1
                ? project.singleLayout === "wide"
                  ? " case-gallery-wide"
                  : project.singleLayout === "logo"
                    ? " case-gallery-logo"
                    : " case-gallery-single"
                : ""
          }`}
          aria-label={`${project.title} screens`}
        >
          {project.images.map((img) => (
            <figure className="case-gallery-item" key={img.src}>
              <img src={img.src} alt={img.alt} />
              {img.caption && <figcaption>{img.caption}</figcaption>}
            </figure>
          ))}
        </section>
      ) : (
        <section className={`case-art case-art-${project.art}`}>
          <div className="case-art-inner">
            <span>{project.artLabel}</span>
            <strong>{project.artTitle}</strong>
            <small>PROJECT VISUAL / CONCEPT PREVIEW</small>
          </div>
        </section>
      )}

      <section className="case-content section-shell">
        <div className="case-section">
          <span className="section-index">01 / THE CONTEXT</span>
          <div><h2>{project.contextTitle}</h2><p>{project.context}</p></div>
        </div>
        <div className="case-section">
          <span className="section-index">02 / MY CONTRIBUTION</span>
          <div><h2>What I worked on</h2><ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <div className="case-section">
          <span className="section-index">03 / DESIGN THINKING</span>
          <div><h2>Decisions with a reason</h2><p>{project.thinking}</p><div className="case-principles">{project.principles.map((item) => <span key={item}>{item}</span>)}</div></div>
        </div>
        <div className="case-section">
          <span className="section-index">04 / REFLECTION</span>
          <div><h2>What I learned</h2><p>{project.reflection}</p><p className="case-honesty">{project.disclaimer}</p></div>
        </div>
      </section>

      <footer className="case-footer section-shell">
        <span className="section-index">MORE SELECTED WORK</span>
        <h2>Curious about<br /><em>the next project?</em></h2>
        <Link className="text-link" href="/#work">Explore all projects →</Link>
      </footer>
    </main>
  );
}
