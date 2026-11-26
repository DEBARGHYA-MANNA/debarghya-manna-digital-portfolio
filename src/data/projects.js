// Selected work.
//
// HONESTY NOTES
// • `preview` points at an *interface sketch* drawn for this site from the project's
//   actual scope — they are not screenshots, and the UI says so.
// • Contribution / challenge / implementation copy describes the problem space of each
//   product in general terms. It is marked draft: true until the owner confirms scope.
// • No metrics, clients or results are claimed anywhere.
// • links.demo / links.github are null until real URLs exist.

export const projects = [
  {
    id: "vmeetio",
    plate: "01",
    name: "VMeetio",
    category: "Real-time communication",
    size: "xl",
    summary: "A real-time meeting and communication application: rooms you can walk into, see everyone in, and talk in.",
    accent: "var(--sky)",
    preview: "vmeetio",
    stack: ["React.js", "WebRTC", "Socket.IO", "LiveKit", "Node.js", "Tailwind CSS"],
    contribution: [
      "Frontend of the meeting experience: lobby, participant grid, in-call controls and chat.",
      "Interface states for joining, reconnecting, muting and leaving a room.",
      "Responsive layout that keeps controls reachable on small screens.",
    ],
    challenge:
      "A meeting room is a lot of independent, fast-changing state: who is in, who is speaking, whose camera is on, what has been typed. The challenge is keeping the participant grid, media tracks and chat in sync as people join, leave and toggle devices without re-rendering the whole room on every event.",
    implementation: [
      "Room state split by concern (participants, media, chat) so a speaking indicator never re-renders the chat.",
      "Socket and media subscriptions owned by hooks, with strict cleanup on unmount and reconnect.",
      "Grid layout computed from participant count rather than fixed breakpoints.",
    ],
    links: { demo: null, github: null },
    draft: true,
  },
  {
    id: "arbee",
    plate: "02",
    name: "Arbee Boutique",
    category: "E-commerce",
    size: "md",
    summary: "An online boutique storefront: browsing, filtering, a persistent cart and a calm checkout.",
    accent: "var(--orange-pale)",
    preview: "arbee",
    stack: ["React.js", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    contribution: [
      "Storefront interface: catalogue, product pages, cart and checkout flow.",
      "Reusable product and filter components shared across the catalogue.",
      "Responsive, touch-friendly shopping experience.",
    ],
    challenge:
      "Shopping interfaces are judged on friction. Filters, sizes, quantities and a cart that follows the visitor everywhere all have to feel instant and never lose the customer's place.",
    implementation: [
      "Cart and filters held in Redux Toolkit slices with memoised selectors for totals and counts.",
      "Product listing driven by URL-friendly filter state so views can be shared and restored.",
      "Image-first layout with reserved space to avoid layout shift while photos load.",
    ],
    links: { demo: null, github: null },
    draft: true,
  },
  {
    id: "rbac",
    plate: "03",
    name: "RBAC Admin System",
    category: "Admin tooling",
    size: "lg",
    summary: "A multi-level, role-based administration system where what you see depends on who you are.",
    accent: "var(--leaf-pale)",
    preview: "rbac",
    stack: ["React.js", "Redux Toolkit", "Material UI", "Context API", "Node.js", "MongoDB"],
    contribution: [
      "Administration interface for managing users, roles and permissions across several levels.",
      "Permission-aware routing and UI: screens, menus and actions appear only when allowed.",
      "Data-heavy tables and forms built for daily, repeated use.",
    ],
    challenge:
      "With several admin levels, every screen asks the same question: should this person see this, and may they do it? Scattering role checks through components makes systems brittle, so the challenge is expressing permissions once and reading them everywhere.",
    implementation: [
      "A single permission map consumed through one hook and one wrapper component.",
      "Route guards and navigation generated from the same permission data.",
      "Forms and tables that gracefully degrade to read-only rather than disappearing.",
    ],
    links: { demo: null, github: null },
    draft: true,
  },
  {
    id: "recruitify",
    plate: "04",
    name: "Recruitify",
    category: "HR platform",
    size: "lg",
    summary: "An HR recruitment platform for moving candidates from first application to final decision.",
    accent: "var(--sky-soft)",
    preview: "recruitify",
    stack: ["React.js", "Redux Toolkit", "ShadCN UI", "Tailwind CSS", "Node.js", "MongoDB"],
    contribution: [
      "Recruiter-facing interface: job postings, candidate lists and hiring pipeline.",
      "Multi-step forms and status workflows for applications.",
      "Search, filtering and sorting for large candidate lists.",
    ],
    challenge:
      "Hiring is a pipeline with a lot of people in it. The interface has to make a long list scannable, make moving a candidate between stages effortless, and keep the recruiter oriented about where everyone stands.",
    implementation: [
      "Pipeline stages modelled as data, so adding or reordering a stage is a configuration change.",
      "Optimistic updates when a candidate changes stage, with rollback if the request fails.",
      "Accessible form primitives for the multi-step application flow.",
    ],
    links: { demo: null, github: null },
    draft: true,
  },
  {
    id: "bookmystall",
    plate: "05",
    name: "BookMyStall",
    category: "Marketplace",
    size: "md",
    summary: "A marketplace for booking stalls: browse a venue, pick a spot and reserve it.",
    accent: "var(--paper-deep)",
    preview: "stall",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Firebase"],
    contribution: [
      "Booking interface: venue browsing, stall selection and reservation flow.",
      "Availability states that stay truthful while several people browse at once.",
      "Responsive layout for both organisers and stall owners.",
    ],
    challenge:
      "Booking is a promise. If two people can pick the same stall, trust evaporates, so the interface has to show availability honestly, confirm selections clearly and handle the moment someone else gets there first.",
    implementation: [
      "Stall map rendered from data, with distinct available, selected and booked states.",
      "Re-validation of availability right before confirming a reservation.",
      "Clear conflict messaging with a path to choose another stall.",
    ],
    links: { demo: null, github: null },
    draft: true,
  },
  {
    id: "khaati",
    plate: "06",
    name: "Khaati Dairy",
    category: "E-commerce",
    size: "xl",
    summary:
      "A farm-to-doorstep dairy storefront for exploring fresh milk, ghee, butter and other dairy products with a focus on freshness and quality.",
    accent: "var(--orange-pale)",
    preview: "khaati",
    stack: ["React.js", "Tailwind CSS"],
    contribution: [
      "Designed and developed a responsive dairy product storefront.",
      "Created product-focused sections, shopping interactions and brand storytelling.",
      "Built responsive layouts for product discovery and business information.",
    ],
    challenge:
      "Creating a digital storefront for a traditional dairy business requires balancing product presentation, customer trust and a simple shopping experience.",
    implementation: [
      "Reusable product and content sections for consistent presentation.",
      "Responsive layouts with clear product hierarchy and calls to action.",
      "Visual storytelling through product imagery, farm information and brand sections.",
    ],
    links: { demo: "https://khaati-dairy.vercel.app/", github: null },
    draft: true,
  },
  {
    id: "homeo-storage",
    plate: "07",
    name: "Homeo Storage",
    category: "Storage management",
    size: "lg",
    summary: "A storage management application designed to organize and manage stored information through a dedicated frontend and backend.",
    accent: "var(--leaf-pale)",
    preview: "homeo",
    stack: [],
    contribution: [
      "Frontend development for the storage management application.",
      "Integration between the frontend and backend services.",
      "Organized interface components for managing storage-related information.",
    ],
    challenge:
      "Building a reliable storage application requires maintaining consistent data between the interface and backend while keeping information organized and accessible.",
    implementation: [
      "Separated frontend and backend responsibilities.",
      "Connected the frontend with backend APIs for data operations.",
      "Structured application components around reusable interface patterns.",
    ],
    links: { demo: "https://homeo-storage-frontend.vercel.app/", github: null },
    draft: true,
  },
  {
    id: "payflow",
    plate: "08",
    name: "PayFlow",
    category: "Fintech application",
    size: "md",
    summary: "A finance-oriented application focused on presenting payment-related functionality through a modern digital interface.",
    accent: "var(--sky-soft)",
    preview: "payflow",
    stack: [],
    contribution: [
      "Frontend development and application interface design.",
      "Structured reusable components for a consistent user experience.",
      "Responsive layouts for different screen sizes.",
    ],
    challenge:
      "Financial interfaces need to present important information clearly while making common user interactions straightforward and predictable.",
    implementation: [
      "Component-based interface architecture.",
      "Reusable layouts and styling patterns.",
      "Responsive design across application screens.",
    ],
    links: { demo: "https://payflow-debarghya.vercel.app/", github: null },
    draft: true,
  },
  {
    id: "finova",
    plate: "09",
    name: "Finova",
    category: "Financial application",
    size: "lg",
    summary: "A modern financial application designed around presenting financial information and providing an organized digital experience.",
    accent: "var(--paper-deep)",
    preview: "finova",
    stack: [],
    contribution: [
      "Developed the application frontend and user interface.",
      "Created reusable components for consistent screen layouts.",
      "Focused on responsive design and clear information presentation.",
    ],
    challenge:
      "Financial applications need a clear visual hierarchy so users can understand important information without navigating through unnecessarily complicated interfaces.",
    implementation: [
      "Modular component-based frontend structure.",
      "Consistent styling and reusable interface elements.",
      "Responsive layouts for different screen sizes.",
    ],
    links: { demo: "https://finova-debarghya.vercel.app/", github: null },
    draft: true,
  },
];
