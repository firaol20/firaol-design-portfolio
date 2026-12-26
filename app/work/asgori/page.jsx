import CaseStudy from "../CaseStudy";

const project = {
  "category": "WEB PRODUCT · PRODUCT CONCEPT",
  "title": "Asgori",
  "subtitle": "A more local way to stay.",
  "intro": "An Ethiopia-focused stays platform concept built around a welcoming identity and a booking experience that feels familiar to its local audience.",
  "role": "Product concept, brand direction, UX planning",
  "focus": "Hospitality · Web experience · Local context",
  "status": "Concept / in development",
  "art": "asgori",
  "artLabel": "ASGORI",
  "artTitle": "Come on in.",
  "images": [
    {
      "src": "/asgori-hero.jpg",
      "alt": "Asgori hero screen — Discover Exceptional Stays Across Ethiopia"
    },
    {
      "src": "/asgori-stays.jpg",
      "alt": "Asgori recommended stays — verified properties across Ethiopian cities in ETB"
    }
  ],
  "contextTitle": "A stays experience with a local point of view",
  "context": "Asgori is an Airbnb-inspired stays platform concept, but the intention is to create a distinct identity and an experience adapted to the Ethiopian context. The name reflects a welcoming invitation: come on in.",
  "contributions": [
    "Explored the product direction and positioning.",
    "Developed a visual identity direction using a house-and-road idea.",
    "Considered how search and stay discovery should work for local users.",
    "Planned a clean interface that gives the accommodation and booking journey room to breathe."
  ],
  "thinking": "The design direction aims to feel welcoming, dependable, and straightforward. The identity should be recognizable without relying on a generic travel-platform look. The interface should make the core task—finding a suitable stay—easy to understand.",
  "principles": [
    "Local relevance",
    "Welcoming identity",
    "Simple discovery",
    "Trust and clarity"
  ],
  "reflection": "This concept has helped me think beyond individual screens and consider how naming, identity, user expectations, and product structure work together. The next step is to validate the booking flow and develop the interface into a testable product.",
  "disclaimer": "Asgori is presented as a concept in development. Do not interpret the planned features as launched or user-tested functionality."
};

export default function Page() {
  return <CaseStudy project={project} />;
}
