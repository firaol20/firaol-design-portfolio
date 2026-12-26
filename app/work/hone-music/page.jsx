import CaseStudy from "../CaseStudy";

const project = {
  "category": "E-COMMERCE · WEB PRODUCT",
  "title": "Hone Music",
  "subtitle": "A store built around sound.",
  "intro": "A music-instrument e-commerce project direction focused on helping customers explore instruments and make more informed purchasing decisions.",
  "role": "Web product planning and design direction",
  "focus": "E-commerce · Product discovery · User journeys",
  "status": "Client-oriented project",
  "art": "hone",
  "artLabel": "HONE MUSIC",
  "artTitle": "Make room for music.",
  "galleryLayout": "desktop-mobile",
  "images": [
    {
      "src": "/hone-music-hero.jpg",
      "alt": "Redesigned Hone Music desktop hero — boutique instrument store with warm charcoal palette, editorial typography, and studio photography",
      "caption": "Desktop view (1440px)"
    },
    {
      "src": "/hone-music-mobile.jpg",
      "alt": "Redesigned Hone Music mobile view — stacked hero, full-width CTAs, studio photography, and featured instrument preview",
      "caption": "Mobile view"
    }
  ],
  "contextTitle": "Making product discovery easier",
  "context": "Hone Music is an online music-instrument store project. The product direction considers how customers browse instruments, compare options, understand product details, and choose between delivery and showroom experiences.",
  "contributions": [
    "Worked on the proposed product experience and feature direction.",
    "Considered product discovery and comparison needs.",
    "Planned customer-facing flows for product details and purchase decisions.",
    "Considered supporting features such as ratings, sound previews, and delivery or showroom selection."
  ],
  "thinking": "For a specialist store, product pages need to do more than display a photo and price. The experience should help customers understand what they are buying, compare relevant details, and feel confident about the next step. The design should keep product information organized without overwhelming the user.",
  "principles": [
    "Useful product information",
    "Clear comparison",
    "Confident decisions",
    "Simple shopping flow"
  ],
  "reflection": "This project encouraged me to think about the relationship between business needs and customer experience. I would next validate the most important shopping tasks with real users and refine the product information hierarchy around those needs.",
  "disclaimer": "This page describes the project direction and planned experience. Update the role, implementation status, and delivered features to match the exact work completed before publishing."
};

export default function Page() {
  return <CaseStudy project={project} />;
}
