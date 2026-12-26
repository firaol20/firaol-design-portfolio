import CaseStudy from "../CaseStudy";

const project = {
  "category": "OPEN-SOURCE · DESIGN WORKFLOW EXPERIMENT",
  "title": "DesignPilot",
  "intro": "Design intelligence for AI coding agents. DesignPilot teaches AI agents to think like designers—creating better, more usable, more consistent, and more distinctive web and mobile interfaces.",
  "role": "Creator · Workflow and documentation",
  "focus": "Design knowledge · AI-assisted workflows",
  "status": "Published",
  "repoUrl": "https://github.com/firaol20/designpilot-ai",
  "art": "pilot",
  "artLabel": "DESIGNPILOT",
  "artTitle": "We are not teaching AI how to write prettier CSS. We are teaching AI how to make better design decisions.",
  "singleLayout": "wide",
  "images": [
    {
      "src": "/designpilot-social-preview.png",
      "alt": "DesignPilot — Design intelligence for AI coding agents",
      "caption": "DesignPilot — Design intelligence for AI coding agents."
    }
  ],
  "contextTitle": "Making design guidance more systematic",
  "context": "AI tools can generate interfaces quickly, but speed alone does not guarantee thoughtful design. DesignPilot explores how design principles and a structured discovery process can be packaged into a reusable skill for AI-assisted design workflows.",
  "contributions": [
    "Created the initial skill directory structure and SKILL.md.",
    "Developed and connected a discovery workflow in discover.md.",
    "Tested the workflow and reviewed its discovery report.",
    "Continued shaping the project as a reusable, downloadable design resource."
  ],
  "thinking": "The project starts from the idea that better outputs require better decisions before generation. A discovery step can clarify the product, users, content, and constraints before visual choices are made. Documenting the process also makes the workflow easier to inspect and improve.",
  "principles": [
    "Understand before designing",
    "Use explicit constraints",
    "Explain design decisions",
    "Iterate with critique"
  ],
  "reflection": "DesignPilot has helped me connect design knowledge with practical AI workflows. I want to keep testing whether structured guidance can improve consistency, usability, and the reasoning behind generated interfaces.",
  "disclaimer": "This is an ongoing experiment, not a validated AI-detection product. The current scope is design guidance and workflow structure."
};

export default function Page() {
  return <CaseStudy project={project} />;
}
