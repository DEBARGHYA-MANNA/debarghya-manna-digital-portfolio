// The toolkit, grouped like the drawers of a parts cabinet.
// `note` says how the tool is used — no percentages, no star ratings.

export const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    blurb: "Where most of the hours go.",
    items: [
      { name: "React.js", note: "Component-driven interfaces: hooks, composition and state kept close to where it is used." },
      { name: "Next.js", note: "Routing, rendering modes and sensible defaults for shipping React applications." },
      { name: "JavaScript", note: "Modern ES: async flows, closures and the browser APIs underneath the frameworks." },
      { name: "HTML", note: "Semantic structure first: landmarks, labels, real buttons and real links." },
      { name: "CSS", note: "Grid and flexbox layouts, custom properties for systems, motion with restraint." },
    ],
  },
  {
    id: "state",
    label: "State",
    blurb: "Keeping data predictable and boring.",
    items: [
      { name: "Redux Toolkit", note: "Predictable app-wide state for workflow-heavy products: slices, thunks and selectors." },
      { name: "Context API", note: "Lightweight shared state — auth, theme, permissions — without reaching for a store." },
    ],
  },
  {
    id: "ui",
    label: "Styling & UI",
    blurb: "How it looks, feels and moves.",
    items: [
      { name: "Tailwind CSS", note: "Fast, consistent styling with a design-token mindset." },
      { name: "Material UI", note: "Data-heavy admin screens — tables, forms, dialogs — on a solid component base." },
      { name: "ShadCN UI", note: "Accessible, ownable components that can be restyled to fit the product." },
      { name: "Framer Motion", note: "Purposeful transitions and gesture feedback; never decoration for its own sake." },
    ],
  },
  {
    id: "realtime",
    label: "Real-time",
    blurb: "Interfaces that never wait for a refresh.",
    items: [
      { name: "WebSockets", note: "Persistent connections for updates that should not wait for a refresh." },
      { name: "Socket.IO", note: "Rooms, events and reconnection handling for live features." },
      { name: "WebRTC", note: "Peer media connections — the machinery behind browser video calls." },
      { name: "LiveKit", note: "Managed real-time rooms for audio and video experiences." },
    ],
  },
  {
    id: "backend",
    label: "Backend knowledge",
    blurb: "Enough to speak the API's language.",
    items: [
      { name: "Node.js", note: "Server-side JavaScript for APIs and tooling." },
      { name: "Express.js", note: "Routes, middleware and validation that the frontend can rely on." },
      { name: "MongoDB", note: "Document modelling for data that changes shape as products grow." },
      { name: "Mongoose", note: "Schemas and validation on top of MongoDB." },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    blurb: "The day-to-day.",
    items: [
      { name: "Git", note: "Small branches and readable history." },
      { name: "GitHub", note: "Pull requests, reviews and collaboration." },
      { name: "Firebase", note: "Quick auth, hosting and data when a project needs a managed backend." },
    ],
  },
];
