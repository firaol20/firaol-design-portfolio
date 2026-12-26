"use client";

import { useState } from "react";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";

const inspectionStrengths = [
  {
    title: "Clear primary action & navigation structure",
    detail:
      "The left sidebar groups five clear destinations (Overview, Customers, Revenue, Reports, Settings) with a soft active highlight on Overview, while '+ Create Report' stands out in solid indigo at the top right.",
  },
  {
    title: "Consistent card surfaces & readable KPIs",
    detail:
      "The three KPI cards share uniform borders, generous padding, and large bold figures ($142,850, 3,842, 4.28%) with green/red trend pills that make direction immediately scannable.",
  },
  {
    title: "Logical top-to-bottom reading flow",
    detail:
      "The page follows a familiar executive hierarchy: summary KPIs first, monthly Revenue Performance area chart second, and Recent Activity feed below.",
  },
];

const inspectionWeaknesses = [
  {
    number: "01",
    area: "RECENT ACTIVITY",
    title: "Redundant double avatars on every row",
    observation:
      "Each activity row displays both a circular person headshot and a circular initials badge (AC, LS, KL, MC) side by side before the company name.",
    impact:
      "Two adjacent circles per row add visual noise, and pairing a person's photo with company initials creates ambiguity about who the avatar represents.",
    fix: "Use a single clean company monogram or event-type icon per row, paired with a scannable status badge (Upgrade, Renewal, Trial, Paid).",
  },
  {
    number: "02",
    area: "DATA SCOPE",
    title: "Mismatched header date and chart timeframe",
    observation:
      "The top-right filter reads 'Oct 1 – Oct 31, 2026' (a single month), while the Revenue Performance chart dropdown reads 'Monthly revenue, 2026' and plots Jan–Oct.",
    impact:
      "Administrators cannot tell whether the $142,850 Revenue KPI reflects October alone or year-to-date, or why the chart ignores the header's date filter.",
    fix: "Clarify scope explicitly: label KPIs as October 2026 vs. September 2026 and align the chart subtitle/controls so 10-month trend vs. active month is unmistakable.",
  },
  {
    number: "03",
    area: "KPI CARDS",
    title: "Empty right-hand space and missing benchmarks",
    observation:
      "All three KPI cards leave the right ~45% blank, showing only a relative percentage ('+12.4% vs last month') without targets or absolute deltas.",
    impact:
      "Without a monthly goal or trendline, an admin knows revenue rose 12.4% but not whether it hit target or how the pace compares to prior months.",
    fix: "Add subtle sparklines, absolute deltas (+$15,750), and target progress bars so each card rewards a quick scan without feeling cluttered.",
  },
  {
    number: "04",
    area: "VIEWPORT & CHART",
    title: "Clipped Recent Activity and passive chart",
    observation:
      "At desktop proportions, the 4th activity row ('Invoice #4092 paid by Meridian Co') is cut off at the bottom, and the area chart lacks interactive/selected-month data callouts.",
    impact:
      "Key operational context is pushed below the fold, and reading exact monthly figures requires estimating against the $40k/$80k/$120k/$160k gridlines.",
    fix: "Tighten vertical spacing slightly, highlight the active month ($142.8k in Oct) with a target benchmark line, and replace '$0' on Kestrel Labs' trial with a clean 'Trial' pill.",
  },
];

const evaluationScores = [
  {
    criterion: "Visual Hierarchy",
    score: 3.5,
    note: "Strong primary CTA and large KPI numerals, though 'Overview' + 'Dashboard / Overview' repeats the active sidebar item and KPIs lack target/delta hierarchy.",
  },
  {
    criterion: "Spacing & Layout",
    score: 3.5,
    note: "Clean 3-column KPI grid and sidebar separation, but vertical height pushes the 4th Recent Activity row off the bottom edge of the viewport.",
  },
  {
    criterion: "Typography",
    score: 4.0,
    note: "Crisp sans-serif weights and clear contrast between card titles and values; chart axis labels and activity timestamps are legible.",
  },
  {
    criterion: "Color & Contrast",
    score: 4.0,
    note: "Restrained slate canvas with indigo accents and semantic green/red badges. High contrast on primary text; muted labels remain readable.",
  },
  {
    criterion: "Visual Consistency",
    score: 3.0,
    note: "Card radii and borders are consistent, but double-avatar rows (photo + initials) and '$0' for a non-monetary trial event break pattern clarity.",
  },
  {
    criterion: "Usability & Clarity",
    score: 3.0,
    note: "Easy to orient, yet the Oct 1–31 header filter conflicts with the Jan–Oct chart scope and the chart offers no exact monthly value readout.",
  },
];

const chartPoints = [
  { month: "Jan", value: 21, target: 30, x: 40, y: 152 },
  { month: "Feb", value: 36, target: 38, x: 108, y: 134 },
  { month: "Mar", value: 31, target: 45, x: 176, y: 140 },
  { month: "Apr", value: 66, target: 58, x: 244, y: 99 },
  { month: "May", value: 64, target: 68, x: 312, y: 101 },
  { month: "Jun", value: 91, target: 82, x: 380, y: 69 },
  { month: "Jul", value: 87, target: 92, x: 448, y: 74 },
  { month: "Aug", value: 100, target: 104, x: 516, y: 58 },
  { month: "Sep", value: 127, target: 118, x: 584, y: 26 },
  { month: "Oct", value: 142.8, target: 130, x: 652, y: 8 },
];

const activityRows = [
  {
    initials: "AC",
    tone: "indigo",
    text: "Apex Cloud upgraded to Enterprise Plan",
    badge: "Upgrade",
    amount: "+$4,800",
    amountTone: "positive",
    time: "12m ago",
  },
  {
    initials: "LS",
    tone: "emerald",
    text: "Linear Studio renewed Annual Subscription",
    badge: "Renewal",
    amount: "+$2,400",
    amountTone: "positive",
    time: "1h ago",
  },
  {
    initials: "KL",
    tone: "amber",
    text: "New trial started by Kestrel Labs",
    badge: "Trial",
    amount: "14-day trial",
    amountTone: "neutral",
    time: "3h ago",
  },
  {
    initials: "MC",
    tone: "slate",
    text: "Invoice #4092 paid by Meridian Co",
    badge: "Paid",
    amount: "+$1,650",
    amountTone: "positive",
    time: "5h ago",
  },
];

function RedesignedNorthDashboard() {
  const [selectedMonth, setSelectedMonth] = useState("Oct");
  const [activityFilter, setActivityFilter] = useState("All");

  const activePoint =
    chartPoints.find((p) => p.month === selectedMonth) || chartPoints[9];

  const visibleActivities =
    activityFilter === "All"
      ? activityRows
      : activityRows.filter((row) => row.badge === activityFilter);

  const linePath = chartPoints
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = `${linePath} L 652 176 L 40 176 Z`;

  const targetPath = chartPoints
    .map((p, idx) => {
      const targetY = 176 - (p.target / 160) * 168;
      return `${idx === 0 ? "M" : "L"} ${p.x} ${targetY.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="north-redesign" role="region" aria-label="Redesigned NORTH Analytics Dashboard">
      <aside className="north-sidebar">
        <div className="north-brand">
          <span className="north-logo-mark" aria-hidden="true">▲</span>
          <span>NORTH Analytics</span>
        </div>

        <nav className="north-nav" aria-label="Dashboard navigation">
          <span className="north-nav-group">WORKSPACE</span>
          <a href="#redesign-preview" className="active" onClick={(e) => e.preventDefault()}>
            Overview
          </a>
          <a href="#redesign-preview" onClick={(e) => e.preventDefault()}>
            Customers
          </a>
          <a href="#redesign-preview" onClick={(e) => e.preventDefault()}>
            Revenue
          </a>
          <a href="#redesign-preview" onClick={(e) => e.preventDefault()}>
            Reports
          </a>
          <a href="#redesign-preview" onClick={(e) => e.preventDefault()}>
            Settings
          </a>
        </nav>

        <div className="north-profile">
          <div className="north-avatar">EV</div>
          <div>
            <strong>Elena Vance</strong>
            <small>VP of Operations</small>
          </div>
        </div>
      </aside>

      <div className="north-main">
        <header className="north-topbar">
          <div>
            <h3>Overview</h3>
            <p>October 2026 performance · Compared to September 2026</p>
          </div>
          <div className="north-actions">
            <span className="north-date-pill">Oct 1 – Oct 31, 2026</span>
            <button type="button" className="north-cta">
              + Create Report
            </button>
          </div>
        </header>

        <div className="north-kpis">
          <article className="north-kpi-card">
            <div className="north-kpi-head">
              <span>Monthly Revenue</span>
              <span className="north-delta positive">↑ +12.4%</span>
            </div>
            <div className="north-kpi-body">
              <div>
                <strong>$142,850</strong>
                <small>+$15,750 vs Sep · Target $130k</small>
              </div>
              <svg className="north-spark" viewBox="0 0 80 28" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="2"
                  points="2,22 18,18 34,20 50,12 66,8 78,3"
                />
              </svg>
            </div>
            <div className="north-progress" aria-label="109% of monthly target">
              <span style={{ width: "100%" }} />
            </div>
          </article>

          <article className="north-kpi-card">
            <div className="north-kpi-head">
              <span>Active Customers</span>
              <span className="north-delta positive">↑ +5.1%</span>
            </div>
            <div className="north-kpi-body">
              <div>
                <strong>3,842</strong>
                <small>+186 net new · Target 3,800</small>
              </div>
              <svg className="north-spark" viewBox="0 0 80 28" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2"
                  points="2,24 18,21 34,17 50,15 66,10 78,6"
                />
              </svg>
            </div>
            <div className="north-progress emerald" aria-label="101% of target">
              <span style={{ width: "96%" }} />
            </div>
          </article>

          <article className="north-kpi-card">
            <div className="north-kpi-head">
              <span>Conversion Rate</span>
              <span className="north-delta negative">↓ -0.3%</span>
            </div>
            <div className="north-kpi-body">
              <div>
                <strong>4.28%</strong>
                <small>-0.01 pts vs Sep · Target 4.50%</small>
              </div>
              <svg className="north-spark" viewBox="0 0 80 28" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="2"
                  points="2,10 18,12 34,9 50,14 66,13 78,16"
                />
              </svg>
            </div>
            <div className="north-progress amber" aria-label="95% of target">
              <span style={{ width: "86%" }} />
            </div>
          </article>
        </div>

        <section className="north-chart-card">
          <div className="north-section-head">
            <div>
              <h4>Revenue Performance</h4>
              <p>
                YTD trajectory (Jan – Oct 2026) ·{" "}
                <strong>
                  {activePoint.month}: ${activePoint.value}k
                </strong>{" "}
                vs ${activePoint.target}k target
              </p>
            </div>
            <div className="north-legend">
              <span><i className="dot-actual" /> Actual</span>
              <span><i className="dot-target" /> Target</span>
            </div>
          </div>

          <div className="north-chart-wrap">
            <svg viewBox="0 0 680 198" className="north-chart-svg" role="img" aria-label="Monthly revenue from January to October 2026">
              <defs>
                <linearGradient id="northArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[176, 134, 92, 50, 8].map((y, idx) => (
                <g key={y}>
                  <line x1="36" y1={y} x2="660" y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
                  <text x="4" y={y + 4} fill="#64748b" fontSize="10">
                    {["$0", "$40k", "$80k", "$120k", "$160k"][idx]}
                  </text>
                </g>
              ))}

              <path d={areaPath} fill="url(#northArea)" />
              <path
                d={targetPath}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path d={linePath} fill="none" stroke="#4f46e5" strokeWidth="2.5" />

              {chartPoints.map((p) => {
                const isActive = p.month === selectedMonth;
                return (
                  <g
                    key={p.month}
                    className="north-chart-point"
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${p.month}: $${p.value}k actual vs $${p.target}k target`}
                    aria-pressed={isActive}
                    onClick={() => setSelectedMonth(p.month)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedMonth(p.month);
                      }
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isActive ? 5.5 : 3.5}
                      fill={isActive ? "#4f46e5" : "#ffffff"}
                      stroke="#4f46e5"
                      strokeWidth="2"
                    />
                    <text
                      x={p.x}
                      y="194"
                      textAnchor="middle"
                      fill={isActive ? "#1e1b4b" : "#64748b"}
                      fontWeight={isActive ? "700" : "400"}
                      fontSize="10"
                    >
                      {p.month}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>

        <section className="north-activity-card">
          <div className="north-section-head">
            <div>
              <h4>Recent Activity</h4>
              <p>Latest account upgrades, renewals, and billing events</p>
            </div>
            <div className="north-filter-pills" role="group" aria-label="Filter activity">
              {["All", "Upgrade", "Renewal", "Trial", "Paid"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={activityFilter === tab ? "active" : ""}
                  onClick={() => setActivityFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="north-activity-list">
            {visibleActivities.map((item) => (
              <div className="north-activity-row" key={item.text}>
                <span className={`north-mono ${item.tone}`}>{item.initials}</span>
                <span className="north-activity-text">{item.text}</span>
                <span className="north-event-badge">{item.badge}</span>
                <span className={`north-amount ${item.amountTone}`}>{item.amount}</span>
                <span className="north-time">{item.time}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function AICritiqueCaseStudyPage() {
  const [viewMode, setViewMode] = useState("redesign");
  const totalScore = (
    evaluationScores.reduce((sum, item) => sum + item.score, 0) /
    evaluationScores.length
  ).toFixed(1);

  return (
    <main className="ai-critique-page">
      <SiteHeader />

      <section className="ai-critique-hero section-shell">
        <Link href="/design-evaluation" className="evaluation-back">
          ← Back to Design Notes
        </Link>
        <p className="eyebrow">AI UI CRITIQUE & REDESIGN · CASE STUDY</p>
        <h1>
          Evaluating an AI-generated
          <br />
          <em>SaaS dashboard.</em>
        </h1>
        <p className="ai-critique-lead">
          AI design tools can produce a clean first draft in seconds—but real
          product quality comes from inspecting what&apos;s actually on screen,
          spotting subtle usability gaps, and redesigning with clear intent.
        </p>

        <div className="ai-critique-meta">
          <div>
            <span>PRODUCT</span>
            <strong>NORTH Analytics (B2B SaaS)</strong>
          </div>
          <div>
            <span>STAGES</span>
            <strong>Inspect → Evaluate → Redesign → Document</strong>
          </div>
          <div>
            <span>OVERALL AI SCORE</span>
            <strong>{totalScore} / 5.0</strong>
          </div>
        </div>
      </section>

      <section className="ai-critique-stage section-shell" id="redesign-preview">
        <div className="ai-stage-header">
          <div>
            <span className="evaluation-index">01 / ORIGINAL VS. REDESIGN</span>
            <h2>
              Preserving the AI output,
              <br />
              <em>refining the experience.</em>
            </h2>
          </div>

          <div className="redesign-switch" role="tablist" aria-label="Dashboard version">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "original"}
              className={viewMode === "original" ? "active" : ""}
              onClick={() => setViewMode("original")}
            >
              Original AI Output
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "redesign"}
              className={viewMode === "redesign" ? "active" : ""}
              onClick={() => setViewMode("redesign")}
            >
              Redesigned UI
            </button>
          </div>
        </div>

        {viewMode === "original" ? (
          <figure className="ai-original-frame">
            <img
              src="/ai-critique-original.png"
              alt="Unmodified AI-generated NORTH Analytics dashboard showing left sidebar, three KPI cards, Revenue Performance chart, and Recent Activity feed"
            />
            <figcaption>
              Preserved unmodified AI-generated output (<code>ai-critique-original.png</code>).
              Switch to <strong>Redesigned UI</strong> to interact with the improved dashboard.
            </figcaption>
          </figure>
        ) : (
          <div className="ai-redesign-frame">
            <RedesignedNorthDashboard />
            <p className="ai-frame-caption">
              Interactive redesign: click any month on the chart to inspect Revenue vs. Target,
              or filter Recent Activity by event type.
            </p>
          </div>
        )}
      </section>

      <section className="ai-critique-inspect">
        <div className="section-shell">
          <span className="evaluation-index">02 / INSPECT — EVIDENCE FROM THE ORIGINAL</span>
          <h2>
            What works, and what
            <br />
            <em>actually needs fixing.</em>
          </h2>

          <div className="ai-strengths-grid">
            {inspectionStrengths.map((item) => (
              <article className="ai-strength-card" key={item.title}>
                <span>STRENGTH</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="evaluation-findings">
            {inspectionWeaknesses.map((item) => (
              <article className="evaluation-finding" key={item.number}>
                <span className="finding-number">{item.number}</span>
                <div>
                  <span className="finding-category">{item.area}</span>
                  <h3>{item.title}</h3>
                  <div className="finding-details">
                    <div>
                      <b>Visible Observation</b>
                      <p>{item.observation}</p>
                    </div>
                    <div>
                      <b>Usability Impact</b>
                      <p>{item.impact}</p>
                    </div>
                    <div>
                      <b>Redesign Fix</b>
                      <p>{item.fix}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="ai-critique-scorecard section-shell">
        <span className="evaluation-index">03 / EVALUATE — SCORECARD</span>
        <h2>
          Scoring the original
          <br />
          <em>across six dimensions.</em>
        </h2>

        <div className="ai-score-grid">
          {evaluationScores.map((item) => (
            <article className="ai-score-card" key={item.criterion}>
              <div className="ai-score-top">
                <h3>{item.criterion}</h3>
                <strong>{item.score.toFixed(1)} / 5</strong>
              </div>
              <div className="ai-score-bar" aria-hidden="true">
                <span style={{ width: `${(item.score / 5) * 100}%` }} />
              </div>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </section> */}

      <footer className="evaluation-footer section-shell">
        <span>CONTINUE EXPLORING</span>
        <h2>
          Design with
          <br />
          <em>evidence.</em>
        </h2>
        <div className="evaluation-footer-links">
          <Link href="/design-evaluation">← Back to Design Notes</Link>
          <Link href="/design-evaluation/report">View interactive rubric →</Link>
          <Link href="/#work">Explore selected work →</Link>
        </div>
      </footer>
    </main>
  );
}
