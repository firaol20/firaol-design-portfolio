
"use client";

import { useState } from "react";
import Link from "next/link";

const criteria = [
    {
        id: "hierarchy",
        title: "Visual hierarchy",
        description: "How clearly does the interface communicate what matters most?",
        evidence: "The page title and revenue metrics are visible, but some supporting labels compete for attention.",
        recommendation: "Strengthen the distinction between page headings, metric values, and supporting text.",
    },
    {
        id: "layout",
        title: "Layout and spacing",
        description: "Are elements aligned and grouped in a logical way?",
        evidence: "The dashboard uses recognizable content groups, but spacing between sections is not always consistent.",
        recommendation: "Use a consistent spacing scale and align related content to shared edges.",
    },
    {
        id: "typography",
        title: "Typography",
        description: "Are font sizes, weights, and line lengths easy to understand?",
        evidence: "Metric values are readable, but labels and descriptions could have a clearer type hierarchy.",
        recommendation: "Define a small type scale and use font weight consistently to communicate importance.",
    },
    {
        id: "color",
        title: "Color and contrast",
        description: "Does color support meaning and keep text readable?",
        evidence: "The restrained palette supports the dashboard style, but muted text may be difficult to read at smaller sizes.",
        recommendation: "Review text contrast and reserve stronger colors for meaningful emphasis and actions.",
    },
    {
        id: "consistency",
        title: "Visual consistency",
        description: "Do components follow consistent visual rules?",
        evidence: "Cards and chart elements are recognizable, but borders, spacing, and component treatments need more consistency.",
        recommendation: "Create reusable rules for card padding, borders, radii, and component states.",
    },
    {
        id: "usability",
        title: "Usability and clarity",
        description: "Can users understand the interface and identify likely next actions?",
        evidence: "The main navigation and report action are easy to identify, but some dashboard information lacks context.",
        recommendation: "Add useful labels and contextual information so users can interpret metrics more confidently.",
    },
];

export default function EvaluationReportPage() {
    const [scores, setScores] = useState({
        hierarchy: 3,
        layout: 3,
        typography: 3,
        color: 3,
        consistency: 3,
        usability: 4,
    });

    const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
    const average = (total / criteria.length).toFixed(1);

    function updateScore(id, value) {
        setScores((current) => ({
            ...current,
            [id]: Number(value),
        }));
    }

    return (
        <main className="report-page">
            <Link href="/design-evaluation" className="report-back">
                ← Back to Design Evaluation
            </Link>

            <section className="report-hero">
                <p className="eyebrow">DESIGN EVALUATION / REPORT 01</p>
                <h1>Looking beyond <em>the pixels.</em></h1>
                <p>
                    A structured visual-quality review of a fictional business dashboard.
                    The goal is to identify what works, what does not, and how the design
                    could become clearer and more useful.
                </p>
                <div className="report-meta">
                    <span>PROJECT: NORTH DASHBOARD</span>
                    <span>TYPE: SELF-INITIATED EXERCISE</span>
                    <span>METHOD: VISUAL REVIEW</span>
                </div>
            </section>

            <section className="report-brief">
                <div>
                    <p className="eyebrow">01 / THE BRIEF</p>
                    <h2>What are we evaluating?</h2>
                </div>
                <p>
                    North is a fictional business analytics dashboard. It is intended to
                    help administrators review revenue, customer activity, and business
                    performance. This exercise evaluates the clarity and visual quality
                    of the interface rather than the accuracy of its fictional data.
                </p>
            </section>

            <section className="report-score-section">
                <div className="report-section-heading">
                    <div>
                        <p className="eyebrow">02 / SCORING</p>
                        <h2>Visual quality scorecard</h2>
                        <p>Adjust each rating to explore the evaluation framework.</p>
                    </div>

                    <div className="report-total">
                        <strong>{average}<span>/5</span></strong>
                        <small>Overall average</small>
                    </div>
                </div>

                <div className="report-score-list">
                    {criteria.map((item, index) => (
                        <article className="report-score-item" key={item.id}>
                            <div className="report-score-top">
                                <div>
                                    <span className="report-number">0{index + 1}</span>
                                    <h3>{item.title}</h3>
                                </div>
                                <strong>{scores[item.id]}/5</strong>
                            </div>

                            <p className="report-description">{item.description}</p>

                            <input
                                className="report-slider"
                                type="range"
                                min="1"
                                max="5"
                                step="1"
                                value={scores[item.id]}
                                onChange={(event) => updateScore(item.id, event.target.value)}
                                aria-label={`${item.title} score`}
                            />

                            <div className="report-scale">
                                <span>Needs work</span>
                                <span>Excellent</span>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="report-score-note">
                    Scores are illustrative judgments for this practice exercise, not
                    results from user testing or an automated benchmark.
                </p>
            </section>

            <section className="report-observations">
                <p className="eyebrow">03 / FINDINGS</p>
                <h2>From observation to action.</h2>

                <div className="report-finding-list">
                    {criteria.map((item, index) => (
                        <article className="report-finding" key={item.id}>
                            <span>0{index + 1}</span>
                            <div>
                                <h3>{item.title}</h3>
                                <p className="finding-label">OBSERVATION</p>
                                <p>{item.evidence}</p>
                                <p className="finding-label">RECOMMENDATION</p>
                                <p>{item.recommendation}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="report-method">
                <p className="eyebrow">04 / MY EVALUATION PROCESS</p>
                <h2>How I approach a design review.</h2>

                <div className="report-method-grid">
                    <article>
                        <span>01</span>
                        <h3>Understand</h3>
                        <p>Identify the purpose, audience, and main tasks the interface should support.</p>
                    </article>
                    <article>
                        <span>02</span>
                        <h3>Inspect</h3>
                        <p>Review hierarchy, layout, typography, color, consistency, and clarity.</p>
                    </article>
                    <article>
                        <span>03</span>
                        <h3>Document</h3>
                        <p>Describe specific visual evidence instead of relying on vague opinions.</p>
                    </article>
                    <article>
                        <span>04</span>
                        <h3>Improve</h3>
                        <p>Turn each finding into a practical recommendation that can be tested.</p>
                    </article>
                </div>
            </section>

            <footer className="report-footer">
                <p>Independent practice project · Fictional interface and data</p>
            </footer>
        </main>
    );
}
