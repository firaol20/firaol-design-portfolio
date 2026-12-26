
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

const findings = [
    {
        number: "01",
        category: "VISUAL HIERARCHY",
        title: "The hierarchy is unclear",
        observation:
            "Several elements compete for attention, making the primary task difficult to identify.",
        impact:
            "Users must spend extra time understanding what matters and where to go next.",
        solution:
            "Establish one dominant heading, emphasize the primary action, and organize supporting information into clear groups.",
    },
    {
        number: "02",
        category: "SPACING & ALIGNMENT",
        title: "Spacing feels inconsistent",
        observation:
            "Related elements have different gaps, while unrelated sections appear too close together.",
        impact:
            "The interface feels visually disorganized and becomes harder to scan.",
        solution:
            "Introduce a consistent spacing scale and use larger gaps to separate independent content sections.",
    },
    {
        number: "03",
        category: "TYPOGRAPHY",
        title: "Typography lacks structure",
        observation:
            "Headings, labels, and supporting text have similar visual weight.",
        impact:
            "Users cannot quickly distinguish important information from secondary content.",
        solution:
            "Establish a typography scale with intentional differences in size, weight, and line height.",
    },
    {
        number: "04",
        category: "COLOR & CONTRAST",
        title: "Important actions lack emphasis",
        observation:
            "The primary action does not stand out sufficiently from secondary interface elements.",
        impact:
            "Users may overlook the intended next step.",
        solution:
            "Use a distinct, accessible color treatment for the primary action while keeping secondary actions visually quieter.",
    },
];

const steps = [
    ["01", "Understand", "Identify the product, audience, user goals, and context before evaluating its visual design."],
    ["02", "Inspect", "Examine hierarchy, spacing, typography, color, alignment, consistency, and interaction cues."],
    ["03", "Explain", "Describe the issue objectively and explain its effect on usability or visual quality."],
    ["04", "Improve", "Recommend specific, practical improvements based on user needs rather than personal preference."],
];

function SampleInterface() {
    return (
        <div className="review-screen">
            <aside className="review-sidebar">
                <div className="review-logo">north<span>.</span></div>
                <div className="review-nav active">Overview</div>
                <div className="review-nav">Projects</div>
                <div className="review-nav">Messages</div>
                <div className="review-nav">Settings</div>
                <div className="review-user">● Alex Morgan</div>
            </aside>

            <div className="review-main">
                <div className="review-top">MONDAY, 12 MAY</div>
                <h3>Good morning, Alex</h3>
                <p>Here's what's happening with your workspace.</p>

                <div className="review-stats">
                    <div><small>ACTIVE PROJECTS</small><strong>08</strong><span>+2 this month</span></div>
                    <div><small>TASKS TO REVIEW</small><strong>14</strong><span>3 overdue</span></div>
                    <div><small>COMPLETED</small><strong>32</strong><span>+8 this week</span></div>
                </div>

                <div className="review-panels">
                    <div>
                        <b>Recent activity</b>
                        <p>Design review · 2h ago</p>
                        <p>New task · Yesterday</p>
                        <p>Project update · Monday</p>
                    </div>
                    <div>
                        <b>Quick actions</b>
                        <button>New project</button>
                        <button>Invite member</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function DesignEvaluation() {
    return (
        <main className="evaluation-page">
            <SiteHeader />

            <section className="evaluation-hero section-shell">
                <Link href="/" className="evaluation-back">← Back to portfolio</Link>
                <div className="eyebrow">DESIGN PRACTICE / VISUAL CRITIQUE</div>
                <h1>Look closer.<br /><em>Design better.</em></h1>
                <p>
                    Good design is more than an attractive interface.
                    It's about understanding visual decisions, identifying
                    problems, and knowing how to make things better.
                </p>
                <div className="evaluation-label">
                    SELF-INITIATED PRACTICE · FICTIONAL DASHBOARD
                </div>

                <div className="evaluation-index-grid" aria-label="Design evaluation case studies">
                    <Link href="/design-evaluation/studio-workspace" className="evaluation-index-card">
                        <span>CASE STUDY 01</span>
                        <strong>Fira&apos;s Studio Workspace →</strong>
                        <small>1440×1000 creative team workspace &amp; refinements</small>
                    </Link>
                    <Link href="/design-evaluation/ai-critique" className="evaluation-index-card">
                        <span>CASE STUDY 02</span>
                        <strong>NORTH Analytics AI Critique →</strong>
                        <small>Evaluating &amp; redesigning an AI-generated SaaS UI</small>
                    </Link>

                    <Link href="/design-evaluation/report" className="evaluation-index-card">
                        <span>RUBRIC</span>
                        <strong>Evaluation Scorecard →</strong>
                        <small>Interactive 6-dimension UI critique rubric</small>
                    </Link>
                </div>
            </section>

            <section className="evaluation-example section-shell">
                <div className="evaluation-heading">
                    <span>01 / THE INTERFACE</span>
                    <p>A fictional dashboard created for this design critique exercise.</p>
                </div>
                <SampleInterface />
            </section>

            <section className="evaluation-analysis">
                <div className="section-shell">
                    <span className="evaluation-index">02 / DESIGN ANALYSIS</span>
                    <div className="evaluation-heading-large">
                        <h2>What I would<br /><em>look at first.</em></h2>
                        <p>
                            I evaluate an interface as a complete experience.
                            Every visual decision should have a purpose and
                            support the user's understanding.
                        </p>
                    </div>

                    <div className="evaluation-findings">
                        {findings.map((item) => (
                            <article className="evaluation-finding" key={item.number}>
                                <span className="finding-number">{item.number}</span>
                                <div>
                                    <span className="finding-category">{item.category}</span>
                                    <h3>{item.title}</h3>
                                    <div className="finding-details">
                                        <div>
                                            <b>Observation</b>
                                            <p>{item.observation}</p>
                                        </div>
                                        <div>
                                            <b>Why it matters</b>
                                            <p>{item.impact}</p>
                                        </div>
                                        <div>
                                            <b>Recommendation</b>
                                            <p>{item.solution}</p>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="evaluation-method section-shell">
                <span className="evaluation-index">03 / MY APPROACH</span>
                <h2>From observation<br />to <em>improvement.</em></h2>

                <div className="evaluation-steps">
                    {steps.map(([number, title, description]) => (
                        <article key={number}>
                            <span>{number}</span>
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </article>
                    ))}
                </div>

                <div className="evaluation-note">
                    <h3>My design philosophy</h3>
                    <p>
                        Good critique is specific, respectful, and actionable.
                        I believe design feedback should explain not only what
                        is wrong, but why it matters and how it can be improved.
                    </p>
                </div>
            </section>

            <footer className="evaluation-footer section-shell">
                <span>LET&apos;S CREATE SOMETHING MEANINGFUL</span>
                <h2>Design with<br /><em>purpose.</em></h2>
                <div className="evaluation-footer-links">
                    <Link href="/#work">Explore my projects →</Link>
                    <Link href="/design-evaluation/studio-workspace">Studio workspace case study →</Link>
                    <Link href="/design-evaluation/ai-critique">AI UI critique case study →</Link>
                    <Link href="/design-evaluation/redesign">View redesign experiment →</Link>
                    <Link href="/design-evaluation/report">
                        Read the evaluation report →
                    </Link>
                </div>
            </footer>
        </main>
    );
}
