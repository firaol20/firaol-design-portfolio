"use client";

import { useState } from "react";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";

const studioProjects = [
  {
    id: "aw-204",
    code: "AW-204",
    phase: "Permitting",
    name: "Kestrel Courtyard House",
    status: "Due Dec 29",
    statusTone: "urgent",
    summary: "Structural drawings finalized; awaiting municipal zoning review and envelope sign-off.",
    progress: 74,
    tasksDone: 12,
    tasksTotal: 16,
    leads: ["ML", "TV"],
    leadNames: "Maren, Tomas",
    nextMilestone: "Zoning permit submittal · In 3d",
  },
  {
    id: "aw-209",
    code: "AW-209",
    phase: "Schematic",
    name: "Soren Gallery Fit-out",
    status: "On track",
    statusTone: "track",
    summary: "Daylight study and custom oak millwork elevations prepared for client review.",
    progress: 48,
    tasksDone: 7,
    tasksTotal: 14,
    leads: ["DR", "PN"],
    leadNames: "Devon, Priya",
    nextMilestone: "Millwork sample sign-off · In 7d",
  },
  {
    id: "aw-198",
    code: "AW-198",
    phase: "Site",
    name: "Alder Roastery Pavilion",
    status: "On track",
    statusTone: "track",
    summary: "Timber joinery installation underway; acoustic baffle test scheduled Tuesday.",
    progress: 88,
    tasksDone: 21,
    tasksTotal: 24,
    leads: ["ML", "DR"],
    leadNames: "Maren, Devon",
    nextMilestone: "Acoustic site walk · In 11d",
  },
  {
    id: "aw-212",
    code: "AW-212",
    phase: "Schematic",
    name: "Marrow Civic Library",
    status: "In review",
    statusTone: "review",
    summary: "Reading room massing options and limestone facade palette ready for board deck.",
    progress: 32,
    tasksDone: 5,
    tasksTotal: 15,
    leads: ["PN", "TV"],
    leadNames: "Priya, Tomas",
    nextMilestone: "Board massing deck · In 14d",
  },
];

const studioDeadlines = [
  {
    projectId: "aw-204",
    date: "Dec 29",
    title: "Zoning permit submittal",
    project: "Kestrel Courtyard House",
    dueIn: "In 3d",
    urgent: true,
  },
  {
    projectId: "aw-209",
    date: "Jan 02",
    title: "Millwork sample sign-off",
    project: "Soren Gallery Fit-out",
    dueIn: "In 7d",
    urgent: false,
  },
  {
    projectId: "aw-198",
    date: "Jan 06",
    title: "Acoustic site walk",
    project: "Alder Roastery Pavilion",
    dueIn: "In 11d",
    urgent: false,
  },
  {
    projectId: "aw-212",
    date: "Jan 09",
    title: "Board massing deck",
    project: "Marrow Civic Library",
    dueIn: "In 14d",
    urgent: false,
  },
];

const studioActivity = [
  {
    initials: "TV",
    name: "Tomas Vega",
    action: "uploaded structural detail rev\u00A04",
    project: "Kestrel Courtyard House",
    time: "18m ago",
  },
  {
    initials: "DR",
    name: "Devon Reyes",
    action: "approved white oak veneer samples",
    project: "Soren Gallery Fit-out",
    time: "2h ago",
  },
  {
    initials: "PN",
    name: "Priya Nair",
    action: "shared limestone facade study",
    project: "Marrow Civic Library",
    time: "4h ago",
  },
  {
    initials: "ML",
    name: "Maren Lindqvist",
    action: "logged site inspection notes",
    project: "Alder Roastery Pavilion",
    time: "Yesterday",
  },
];

const componentReasoning = [
  {
    number: "01",
    component: "LEFT SIDEBAR NAVIGATION",
    title: "Quiet anchor with low-chrome hierarchy",
    decision:
      "Grouped 5 core studio views (Overview, Projects with count badge, Schedule, Team, Archive) and anchored the principal architect's profile at the bottom.",
    why: "Small creative teams switch between overview and project schedules frequently. Keeping navigation fixed and low-contrast prevents the sidebar from competing with project cards.",
  },
  {
    number: "02",
    component: "TOP KPI STRIP",
    title: "Contextual metrics instead of bare numbers",
    decision:
      "Refined the 3 summary cards from bare numerals ('4', '4', '82%') to include supporting sub-labels ('60% avg progress', '1 urgent in 3d', '18% studio buffer').",
    why: "Repeating '4' and '4' without context forces users to scan the cards below to understand urgency. One-line sub-labels make studio health legible in under two seconds.",
  },
  {
    number: "03",
    component: "PROJECT CARDS + PHASE FILTERS",
    title: "Calm 2×2 grid with milestone linkage",
    decision:
      "Paired phase filter pills (All, Schematic, Permitting, Site) with structured cards showing phase code, status pill, next milestone, progress bar, and named leads.",
    why: "Creative leads think in project phases and upcoming handoffs. Naming leads ('Maren, Tomas') and surfacing the next milestone connects progress directly to deadlines.",
  },
  {
    number: "04",
    component: "RIGHT RAIL: DEADLINES & ACTIVITY",
    title: "Balanced column with interactive cross-highlighting",
    decision:
      "Placed Upcoming deadlines above Team activity, added hover/click project highlighting, prevented orphan line wraps ('rev\u00A04'), and added a compact Studio availability strip.",
    why: "Separating time-sensitive deliverables from ambient team updates reduces cognitive overload while keeping both visible above the fold at 1440×1000 px.",
  },
];

const evaluationCriteria = [
  {
    criterion: "Visual Hierarchy",
    score: 4.5,
    summary:
      "Clear progression from page title & '+ Create project' CTA, to KPI strip, to the 2×2 active project grid and right-hand deadline rail.",
  },
  {
    criterion: "Cognitive Load",
    score: 4.5,
    summary:
      "Restrained 4-card cap in the overview, muted status pills, and phase filtering let small teams scan status without feeling overwhelmed.",
  },
  {
    criterion: "Typography & Spacing",
    score: 4.3,
    summary:
      "Consistent 16px/20px card padding, tabular numbers for dates and percentages, and non-breaking spaces prevent awkward orphan wraps.",
  },
  {
    criterion: "Color Contrast (WCAG AA)",
    score: 4.6,
    summary:
      "Deep forest green (#113d2e) CTA and darkened secondary metadata (#52524c on #ffffff / #f8f7f4) maintain crisp legibility across all labels.",
  },
  {
    criterion: "Responsive Layout",
    score: 4.0,
    summary:
      "Designed for 1440×1000 desktop and collapses cleanly to stacked tablet/mobile grids; a dedicated mobile drawer nav is the next logical step.",
  },
];

function StudioWorkspaceLive() {
  const [phaseFilter, setPhaseFilter] = useState("All");
  const [highlightedProject, setHighlightedProject] = useState(null);
  const [showCreateNote, setShowCreateNote] = useState(false);

  const visibleProjects =
    phaseFilter === "All"
      ? studioProjects
      : studioProjects.filter((p) => p.phase === phaseFilter);

  return (
    <div className="studio-app" role="region" aria-label="Fira's Studio Project Management Workspace">
      <aside className="studio-sidebar">
        <div>
          <div className="studio-brand">
            <span className="studio-mark" aria-hidden="true">A</span>
            <div>
              <strong>Fira&apos;s Studio</strong>
              <small>Architecture &amp; Interiors</small>
            </div>
          </div>

          <nav className="studio-nav" aria-label="Studio navigation">
            <a href="#final-interface" className="active" onClick={(e) => e.preventDefault()}>
              Overview
            </a>
            <a href="#final-interface" onClick={(e) => e.preventDefault()}>
              <span>Projects</span>
              <span className="studio-count">4</span>
            </a>
            <a href="#final-interface" onClick={(e) => e.preventDefault()}>
              Schedule
            </a>
            <a href="#final-interface" onClick={(e) => e.preventDefault()}>
              Team
            </a>
            <a href="#final-interface" onClick={(e) => e.preventDefault()}>
              Archive
            </a>
          </nav>
        </div>

        <div className="studio-user">
          <span className="studio-avatar">ML</span>
          <div>
            <strong>Maren Lindqvist</strong>
            <small>Principal Architect</small>
          </div>
        </div>
      </aside>

      <div className="studio-main">
        <header className="studio-header">
          <div>
            <h3>Studio overview</h3>
            <p>Saturday, Dec 26 · 4 active studio commissions</p>
          </div>
          <button
            type="button"
            className="studio-create-btn"
            onClick={() => setShowCreateNote((prev) => !prev)}
          >
            + Create project
          </button>
        </header>

        {showCreateNote && (
          <div className="studio-create-banner" role="status">
            <span>
              <strong>New commission flow:</strong> Opens a lightweight drawer for project code,
              phase, target deadline, and team leads without leaving the overview.
            </span>
            <button type="button" onClick={() => setShowCreateNote(false)}>
              Dismiss
            </button>
          </div>
        )}

        <div className="studio-kpi-row">
          <article className="studio-kpi">
            <div>
              <span>Active projects</span>
              <strong>4</strong>
              <small>60% avg phase completion</small>
            </div>
            <span className="studio-kpi-icon" aria-hidden="true">◫</span>
          </article>

          <article className="studio-kpi">
            <div>
              <span>Due next 14 days</span>
              <strong>4</strong>
              <small>1 urgent in 3d · 3 upcoming</small>
            </div>
            <span className="studio-kpi-icon warm" aria-hidden="true">◷</span>
          </article>

          <article className="studio-kpi">
            <div>
              <span>Studio capacity</span>
              <strong>82%</strong>
              <small>4 / 4 members · 18% buffer</small>
            </div>
            <span className="studio-kpi-icon" aria-hidden="true">◔</span>
          </article>
        </div>

        <div className="studio-columns">
          <section className="studio-projects-col">
            <div className="studio-section-top">
              <h4>Active projects</h4>
              <div className="studio-phase-pills" role="group" aria-label="Filter projects by phase">
                {["All", "Schematic", "Permitting", "Site"].map((phase) => (
                  <button
                    key={phase}
                    type="button"
                    className={phaseFilter === phase ? "active" : ""}
                    onClick={() => setPhaseFilter(phase)}
                  >
                    {phase}
                  </button>
                ))}
              </div>
            </div>

            <div className="studio-project-grid">
              {visibleProjects.map((project) => {
                const isHighlighted = highlightedProject === project.id;
                return (
                  <article
                    key={project.id}
                    className={`studio-project-card ${isHighlighted ? "highlighted" : ""}`}
                  >
                    <div className="studio-card-meta">
                      <span>{project.code} · {project.phase}</span>
                      <span className={`studio-status ${project.statusTone}`}>
                        {project.status}
                      </span>
                    </div>
                    <h5>{project.name}</h5>
                    <p>{project.summary}</p>

                    <div className="studio-progress-meta">
                      <span>Phase progress</span>
                      <strong>{project.progress}%</strong>
                    </div>
                    <div className="studio-bar" aria-hidden="true">
                      <span style={{ width: `${project.progress}%` }} />
                    </div>

                    <div className="studio-milestone">
                      Next: {project.nextMilestone}
                    </div>

                    <div className="studio-card-foot">
                      <div className="studio-leads">
                        <div className="studio-lead-avatars">
                          {project.leads.map((init) => (
                            <span key={init}>{init}</span>
                          ))}
                        </div>
                        <small>{project.leadNames}</small>
                      </div>
                      <span className="studio-tasks">
                        {project.tasksDone} / {project.tasksTotal} tasks
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <aside className="studio-rail">
            <section className="studio-rail-card">
              <div className="studio-rail-head">
                <h4>Upcoming deadlines</h4>
                <span>Next 14 days</span>
              </div>
              <div className="studio-deadline-list">
                {studioDeadlines.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className={`studio-deadline-item ${highlightedProject === item.projectId ? "active" : ""}`}
                    onMouseEnter={() => setHighlightedProject(item.projectId)}
                    onMouseLeave={() => setHighlightedProject(null)}
                    onClick={() =>
                      setHighlightedProject((prev) =>
                        prev === item.projectId ? null : item.projectId
                      )
                    }
                  >
                    <span className={`studio-date-tag ${item.urgent ? "urgent" : ""}`}>
                      {item.date}
                    </span>
                    <div className="studio-deadline-copy">
                      <strong>{item.title}</strong>
                      <small>{item.project}</small>
                    </div>
                    <span className="studio-due-in">{item.dueIn}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="studio-rail-card">
              <div className="studio-rail-head">
                <h4>Team activity</h4>
                <span>4 studio members</span>
              </div>
              <div className="studio-activity-list">
                {studioActivity.map((item) => (
                  <div className="studio-activity-item" key={item.name}>
                    <span className="studio-avatar small">{item.initials}</span>
                    <div>
                      <p>
                        <strong>{item.name}</strong> {item.action}
                      </p>
                      <small>
                        {item.project} · {item.time}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function StudioWorkspaceCaseStudy() {
  const [viewMode, setViewMode] = useState("final");

  return (
    <main className="ai-critique-page">
      <SiteHeader />

      <section className="ai-critique-hero section-shell">
        <Link href="/design-evaluation" className="evaluation-back">
          ← Back to Design Notes
        </Link>
        <p className="eyebrow">PRODUCT DESIGN CASE STUDY · CREATIVE WORKSPACE</p>
        <h1>
          Fira&apos;s Studio: calm
          <br />
          <em>project clarity.</em>
        </h1>
        <p className="ai-critique-lead">
          A project management workspace for small creative teams—built to surface
          active commissions, upcoming deadlines, team activity, and progress at a
          1440 × 1000 desktop scale without visual overwhelm.
        </p>

        <div className="ai-critique-meta">
          <div>
            <span>DOMAIN</span>
            <strong>Architecture &amp; Interiors Studio</strong>
          </div>
          <div>
            <span>TARGET VIEWPORT</span>
            <strong>1440 × 1000 px + Responsive</strong>
          </div>
          <div>
            <span>FOCUS</span>
            <strong>Hierarchy · Calm Density · Contrast</strong>
          </div>
        </div>
      </section>

      <section className="studio-doc-section section-shell">
        <div className="studio-doc-grid">
          <div>
            <span className="evaluation-index">01 / INTERPRETING THE BRIEF</span>
            <h2>
              Clarity without
              <br />
              <em>enterprise clutter.</em>
            </h2>
            <p className="studio-doc-copy">
              Most project tools are built for large engineering orgs—packed with
              nested tables, sprint velocity charts, and notification badges. For a
              4-person architecture and interiors studio, that density creates
              friction rather than clarity.
            </p>
            <p className="studio-doc-copy">
              I interpreted the brief around one core question:{" "}
              <strong>
                what does a creative lead need to see in the first 5 seconds?
              </strong>{" "}
              Four answers emerged: which commissions are active and what phase
              they&apos;re in, which deadlines are imminent, what teammates just
              shipped, and one unmistakable button to start a new project.
            </p>
          </div>

          <div className="studio-brief-cards">
            <article>
              <span>USER NEED</span>
              <h3>Scan status without digging</h3>
              <p>Surface phase progress and task completion directly on each card.</p>
            </article>
            <article>
              <span>USER NEED</span>
              <h3>Spot urgent deadlines early</h3>
              <p>Separate a dedicated 14-day deadline rail from general activity.</p>
            </article>
            <article>
              <span>CONSTRAINT</span>
              <h3>Stay calm at 1440 × 1000</h3>
              <p>Use generous breathing room and cap competing accent colors.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="studio-direction-band">
        <div className="section-shell">
          <span className="evaluation-index">02 / VISUAL DIRECTION &amp; DESIGN DECISIONS</span>
          <h2>
            Warm paper canvas,
            <br />
            <em>editorial restraint.</em>
          </h2>

          <div className="studio-decisions-grid">
            <article>
              <span>PALETTE &amp; CONTRAST</span>
              <h3>Warm neutrals + forest green</h3>
              <p>
                A soft stone canvas (#f8f7f4) with crisp white cards reduces glare
                during long studio reviews. Deep forest green (#113d2e) is reserved
                for the primary <strong>+ Create project</strong> CTA and progress
                fills, while warm terracotta marks urgent deadlines.
              </p>
            </article>
            <article>
              <span>TYPOGRAPHY</span>
              <h3>Clean sans with tabular numerals</h3>
              <p>
                Project titles, progress percentages, and deadline dates use clear
                weight contrast so numbers align cleanly and never jitter when
                filtering phases.
              </p>
            </article>
            <article>
              <span>LAYOUT ARCHITECTURE</span>
              <h3>Three-zone desktop grid</h3>
              <p>
                A fixed 210px sidebar anchors navigation, the central 2×2 grid
                gives active projects room to breathe, and the 320px right rail
                pairs deadlines with recent team activity.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="ai-critique-stage section-shell" id="final-interface">
        <div className="ai-stage-header">
          <div>
            <span className="evaluation-index">03 / THE FINAL INTERFACE</span>
            <h2>
              Interactive workspace
              <br />
              <em>with targeted refinements.</em>
            </h2>
          </div>

          <div className="redesign-switch" role="tablist" aria-label="Studio workspace version">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "final"}
              className={viewMode === "final" ? "active" : ""}
              onClick={() => setViewMode("final")}
            >
              Final Refined UI
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "initial"}
              className={viewMode === "initial" ? "active" : ""}
              onClick={() => setViewMode("initial")}
            >
              Initial Concept
            </button>
          </div>
        </div>

        {viewMode === "final" ? (
          <div className="ai-redesign-frame">
            <StudioWorkspaceLive />
            <p className="ai-frame-caption">
              Try filtering projects by phase (<strong>Schematic</strong>,{" "}
              <strong>Permitting</strong>, <strong>Site</strong>), hovering or
              clicking an upcoming deadline to highlight its project card, or
              clicking <strong>+ Create project</strong>.
            </p>
          </div>
        ) : (
          <figure className="ai-original-frame">
            <img
              src="/studio-workspace-initial.png"
              alt="Initial 1440x1000 Fira's Studio workspace showing sidebar, 3 KPI cards, 2x2 active projects grid, upcoming deadlines, and team activity"
            />
            <figcaption>
              Initial 1440 × 1000 concept. In the <strong>Final Refined UI</strong>,
              KPI cards gain supporting context, project cards display named team
              leads, deadlines cross-highlight cards, and secondary contrast &amp;
              line wrapping are tightened.
            </figcaption>
          </figure>
        )}
      </section>

      <section className="ai-critique-inspect">
        <div className="section-shell">
          <span className="evaluation-index">04 / COMPONENT REASONING</span>
          <h2>
            Why each component
            <br />
            <em>earns its place.</em>
          </h2>

          <div className="evaluation-findings">
            {componentReasoning.map((item) => (
              <article className="evaluation-finding" key={item.number}>
                <span className="finding-number">{item.number}</span>
                <div>
                  <span className="finding-category">{item.component}</span>
                  <h3>{item.title}</h3>
                  <div className="finding-details">
                    <div>
                      <b>Design Choice</b>
                      <p>{item.decision}</p>
                    </div>
                    <div>
                      <b>Reasoning</b>
                      <p>{item.why}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="ai-critique-scorecard section-shell">
        <span className="evaluation-index">05 / EVALUATING THE FINISHED DESIGN</span>
        <h2>
          Testing against the
          <br />
          <em>brief&apos;s constraints.</em>
        </h2>

        <div className="ai-score-grid">
          {evaluationCriteria.map((item) => (
            <article className="ai-score-card" key={item.criterion}>
              <div className="ai-score-top">
                <h3>{item.criterion}</h3>
                <strong>{item.score.toFixed(1)} / 5</strong>
              </div>
              <div className="ai-score-bar" aria-hidden="true">
                <span style={{ width: `${(item.score / 5) * 100}%` }} />
              </div>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </section> */}

      <footer className="evaluation-footer section-shell">
        <span>MORE DESIGN EVALUATIONS</span>
        <h2>
          Thoughtful systems,
          <br />
          <em>documented clearly.</em>
        </h2>
        <div className="evaluation-footer-links">
          <Link href="/design-evaluation">← Back to Design Notes</Link>
          <Link href="/design-evaluation/ai-critique">NORTH Analytics AI critique →</Link>
          <Link href="/#work">Explore selected work →</Link>
        </div>
      </footer>
    </main>
  );
}
