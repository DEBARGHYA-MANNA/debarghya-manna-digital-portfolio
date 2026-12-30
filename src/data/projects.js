// Selected work, in showcase order.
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
    id: "finova",
    plate: "01",
    name: "Finova",
    category: "Financial application",
    size: "lg",
    summary: "A finance dashboard for seeing money at a glance — balances, movement and the numbers that matter, arranged so the important thing is never the one you have to hunt for.",
    accent: "var(--paper-deep)",
    preview: "finova",
    stack: [],
    contribution: [
      "Dashboard interface: overview cards, charts and account-level detail in one consistent layout.",
      "Reusable chart and summary components, so every screen reads the same way.",
      "Responsive layout that keeps the key numbers visible on small screens.",
    ],
    challenge:
      "Financial screens fail when everything shouts at once. The challenge is hierarchy: deciding what the eye lands on first, what can wait, and how to keep a dense set of numbers scannable without turning the screen into a spreadsheet.",
    implementation: [
      "Layout built from a small set of reusable panels — summary, chart, list — composed per screen.",
      "Number formatting, loading and empty states treated as first-class cases, not afterthoughts.",
      "Responsive grid that collapses panels into a single column without losing the order of importance.",
    ],
    links: {
      demo: "https://finova-debarghya.vercel.app/",
      github: "https://github.com/DEBARGHYA-MANNA/finova",
    },
    draft: true,
  },
  {
    id: "bookmyevent",
    plate: "02",
    name: "BookMyEvent",
    category: "Event stall booking",
    size: "md",
    summary: "A stall-booking platform for live events: explore mapped grounds, choose three preferred stalls and apply through one clear flow.",
    accent: "var(--orange-pale)",
    preview: "bookmyevent",
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    contribution: [
      "Vendor-facing event discovery and ground-plan browsing.",
      "Three-preference stall selection with clear application feedback.",
      "Responsive layouts for vendors and event organisers.",
    ],
    challenge:
      "Event grounds change availability quickly, and vendors need to understand their options without a chain of calls. The interface has to make ground plans, preferences and application status legible while keeping the allotment rules understandable.",
    implementation: [
      "Event and ground-plan views share the same data model, with distinct available, preferred and allotted states.",
      "Preference selection and application status stay separate, so a chosen stall is not confused with an allotted one.",
      "Reusable event, map and application components support both vendor and organiser views.",
    ],
    links: {
      demo: "https://bookmyevent-eight.vercel.app/",
      github: "https://github.com/DEBARGHYA-MANNA/bookmyevent",
    },
    draft: true,
  },
  {
    id: "vmeetio",
    plate: "03",
    name: "VMeetio",
    category: "Real-time communication",
    size: "xl",
    summary: "A real-time meeting app: rooms you walk into, see everyone in, and talk in — with chat, controls and reconnection handled like first-class states.",
    accent: "var(--sky)",
    preview: "vmeetio",
    stack: ["React.js", "WebRTC", "Socket.IO", "LiveKit", "Node.js", "Tailwind CSS"],
    contribution: [
      "Frontend of the meeting experience: lobby, participant grid, in-call controls and chat.",
      "Interface states for joining, reconnecting, muting and leaving a room.",
      "Responsive layout that keeps controls reachable on small screens.",
    ],
    challenge:
      "A meeting room is a lot of independent, fast-changing state: who is in, who is speaking, whose camera is on, what has been typed. The challenge is keeping the participant grid, media tracks and chat in sync as people join, leave and toggle devices — without re-rendering the whole room on every event.",
    implementation: [
      "Room state split by concern (participants, media, chat), so a speaking indicator never re-renders the chat.",
      "Socket and media subscriptions owned by hooks, with strict cleanup on unmount and reconnect.",
      "Grid layout computed from participant count rather than fixed breakpoints.",
    ],
    links: { demo: "https://www.vmeetio.com/", github: null },
    draft: true,
  },
  {
    id: "homeo-storage",
    plate: "04",
    name: "Homeo Storage",
    category: "Storage management",
    size: "lg",
    summary: "A storage management system for organising what is kept where — inventory, records and retrieval in one tidy, searchable interface.",
    accent: "var(--leaf-pale)",
    preview: "homeo",
    stack: [],
    contribution: [
      "Frontend for the storage system: records, inventory views and search.",
      "Integration between the interface and the backend API for create, update and retrieval.",
      "Organised components for managing storage-related information.",
    ],
    challenge:
      "Storage systems live or die on retrieval. The challenge is keeping a growing body of records findable: search that behaves, filters that combine, and a layout that stays readable as the data grows.",
    implementation: [
      "Frontend and backend responsibilities kept separate, connected through a clean API layer.",
      "Search and filter state kept shareable, so a filtered view can be restored or sent to someone.",
      "Reusable table and form components across the management screens.",
    ],
    links: {
      demo: "https://homeo-storage-frontend.vercel.app/",
      github: "https://github.com/DEBARGHYA-MANNA/homeo-storage-frontend",
    },
    draft: true,
  },
  {
    id: "payflow",
    plate: "05",
    name: "PayFlow",
    category: "Fintech application",
    size: "md",
    summary: "A payments interface for sending, receiving and tracking money — a flow that stays calm and predictable even when the amounts get serious.",
    accent: "var(--sky-soft)",
    preview: "payflow",
    stack: [],
    contribution: [
      "Payment flow interface: send, receive, history and confirmation screens.",
      "Form and validation states designed so a failed payment explains itself.",
      "Consistent component patterns across every step of the flow.",
    ],
    challenge:
      "Money interfaces are judged on trust. Every step — entering an amount, confirming, waiting, failing — has to feel deliberate. The challenge is making the flow legible: what happens next, what it costs, and what to do when something goes wrong.",
    implementation: [
      "Multi-step flow modelled as a state machine, so the UI always knows which step it is on.",
      "Loading, success and error states designed per step, not bolted on afterwards.",
      "Reusable form controls with consistent validation and feedback.",
    ],
    links: {
      demo: "https://payflow-debarghya.vercel.app/",
      github: "https://github.com/DEBARGHYA-MANNA/payflow",
    },
    draft: true,
  },
  {
    id: "khaati",
    plate: "06",
    name: "Khaati Dairy",
    category: "E-commerce",
    size: "xl",
    summary: "A farm-to-doorstep dairy storefront — fresh milk, ghee and butter presented with the warmth of the farm and the clarity of a good shop.",
    accent: "var(--orange-pale)",
    preview: "khaati",
    stack: ["React.js", "Tailwind CSS"],
    contribution: [
      "Designed and built the storefront: product catalogue, product stories and a simple path to order.",
      "Product-focused sections with a clear hierarchy and calls to action.",
      "Responsive layouts for browsing on the go — most dairy orders happen on a phone.",
    ],
    challenge:
      "A traditional dairy business needs to feel trustworthy online: fresh, local, honest. The challenge is balancing that warmth with a shopping experience that stays simple — browse, understand, order — without clutter.",
    implementation: [
      "Reusable product and content sections, so new products slot in without a redesign.",
      "Image-led layout with reserved space to avoid layout shift while photos load.",
      "Mobile-first ordering flow with large, reachable touch targets.",
    ],
    links: {
      demo: "https://khaati-dairy.vercel.app/",
      github: "https://github.com/DEBARGHYA-MANNA/Dairy-Project",
    },
    draft: true,
  },
  {
    id: "skoolin",
    plate: "07",
    name: "Skoolin",
    category: "Study abroad platform",
    size: "xl",
    preview: "skoolin",
    accent: "var(--sky-soft)",
    summary:
      "A study-abroad platform for exploring countries, universities and courses, with counselling, application tracking and guidance in one journey.",
    stack: [],
    contribution: [
      "Destination, university and course discovery interfaces.",
      "Comparison, shortlisting and counselling paths for students.",
      "Application tracking and visa-guidance information arranged into a clear journey.",
    ],
    challenge:
      "Students are comparing countries, courses, fees, intakes and eligibility across a large catalogue. The challenge is turning that complexity into a guided, approachable experience without hiding important details.",
    implementation: [
      "Reusable destination, course and university cards built around consistent data.",
      "Search, filters and shortlist state kept separate from counselling and application flows.",
      "Responsive layouts for browsing and tracking across desktop and mobile.",
    ],
    links: {
      demo: "https://skoolin.in/",
      github: null,
    },
    draft: true,
  },
  {
    id: "rbac",
    plate: "08",
    name: "RBAC Admin System",
    category: "Admin tooling",
    size: "lg",
    summary: "A multi-level admin system where what you see depends on who you are — roles, permissions and data in one disciplined interface.",
    accent: "var(--leaf-pale)",
    preview: "rbac",
    stack: ["React.js", "Redux Toolkit", "Material UI", "Context API", "Node.js", "MongoDB"],
    contribution: [
      "Administration interface for managing users, roles and permissions across several levels.",
      "Permission-aware routing and UI: screens, menus and actions appear only when allowed.",
      "Data-heavy tables and forms built for daily, repeated use.",
    ],
    challenge:
      "With several admin levels, every screen asks the same question: should this person see this, and may they do it? Scattering role checks through components makes systems brittle — the challenge is expressing permissions once and reading them everywhere.",
    implementation: [
      "A single permission map consumed through one hook and one wrapper component.",
      "Route guards and navigation generated from the same permission data.",
      "Forms and tables that gracefully degrade to read-only rather than disappearing.",
    ],
    links: { demo: "http://65.0.132.74:9233/", github: null },
    draft: true,
  },
  {
    id: "arbee",
    plate: "09",
    name: "Arbee Boutique",
    category: "E-commerce",
    size: "md",
    summary: "An online boutique storefront: browse, filter, fill a cart that follows you, and check out without friction.",
    accent: "var(--orange-pale)",
    preview: "arbee",
    stack: ["React.js", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    contribution: [
      "Storefront interface: catalogue, product pages, cart and checkout flow.",
      "Reusable product and filter components shared across the catalogue.",
      "Responsive, touch-friendly shopping experience.",
    ],
    challenge:
      "Shopping interfaces are judged on friction. Filters, sizes, quantities and a cart that follows the visitor everywhere all have to feel instant — and never lose the customer's place.",
    implementation: [
      "Cart and filters held in Redux Toolkit slices, with memoised selectors for totals and counts.",
      "Product listing driven by URL-friendly filter state, so views can be shared and restored.",
      "Image-first layout with reserved space to avoid layout shift while photos load.",
    ],
    links: {
      demo: "https://arbeeboutique.com/",
      github: null,
    },
    draft: true,
  },
  {
    id: "recruitify",
    plate: "10",
    name: "Recruitify",
    category: "HR platform",
    size: "lg",
    summary: "A recruitment platform that moves candidates from first application to final decision — pipeline, reviews and all.",
    accent: "var(--sky-soft)",
    preview: "recruitify",
    stack: ["React.js", "Redux Toolkit", "ShadCN UI", "Tailwind CSS", "Node.js", "MongoDB"],
    contribution: [
      "Recruiter-facing interface: job postings, candidate lists and the hiring pipeline.",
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
];

