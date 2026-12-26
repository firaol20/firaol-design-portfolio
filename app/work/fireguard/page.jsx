import CaseStudy from "../CaseStudy";

const project = {
  "category": "MOBILE PRODUCT · UI/UX · FLUTTER",
  "title": "FireGuard",
  "subtitle": "Safety, made clearer.",
  "intro": "A mobile application project focused on making fire-safety information and reporting accessible through a dedicated digital experience.",
  "role": "UI/UX design, Flutter frontend, API development",
  "focus": "Mobile experience · Interface design · Application development",
  "status": "Academic / team project",
  "art": "fireguard",
  "artLabel": "FIREGUARD",
  "artTitle": "Stay aware. Stay safe.",
  "images": [
    {
      "src": "/fireguard-app.jpg",
      "alt": "FireGuard mobile app — active fire alert, zone monitoring, MQ-2 smoke sensor status, and firefighter response tracking"
    }
  ],
  "contextTitle": "Designing for an important moment",
  "context": "FireGuard is a mobile application project. The experience needs to communicate clearly and help people understand where to go and what to do within the app. In this kind of product, clarity and predictable interaction matter more than decorative complexity.",
  "contributions": [
    "Designed application screens and user interface layouts in Figma.",
    "Implemented the mobile frontend using Flutter for Android and iOS.",
    "Worked on the backend API that supports the application.",
    "Connected the interface with application services."
  ],
  "thinking": "I approached the work by considering how the user moves through the application and how the interface can remain understandable. I aimed for a consistent visual language, clear content hierarchy, and recognizable actions. The visual design should support the purpose of the product rather than distract from it.",
  "principles": [
    "Clear hierarchy",
    "Consistent components",
    "Purposeful color",
    "Readable interfaces"
  ],
  "reflection": "Working across design, frontend, and backend helped me think about the relationship between what a user sees and what the system needs to do. It also reinforced the importance of keeping interface decisions practical to implement and maintain.",
  "disclaimer": "This is a project overview based on my contribution. Add final screenshots, the exact feature scope, and any verified testing outcomes before treating this as a completed public case study."
};

export default function Page() {
  return <CaseStudy project={project} />;
}
