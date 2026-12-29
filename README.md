# Debarghya Manna — The Digital Workshop

An illustrated, multi-page developer portfolio. React 19 + Vite, plain JavaScript (no TypeScript),
CSS Modules, Framer Motion for selected interactions. Every illustration and interface sketch is
hand-built SVG — no stock art, no image generation.

```bash
npm install
npm run dev      # develop
npm run build    # outputs a single self-contained dist/index.html (fonts inlined)
```

## The pages

| Route | Page | Contents |
| --- | --- | --- |
| `#/` | **Home** | Hero + workshop scene, four featured projects, capability lines, the parts cabinet, CTA |
| `#/work` | **01 Work** | All ten project plates + case-study sheet (`#/work?project=payflow` opens one directly) |
| `#/about` | **02 About** | Full-width header, the maker, how I work, and the experience logbook |
| `#/build` | **03 Build notes** | Blueprints: architecture and patterns |
| `#/contact` | **04 Contact** | The workshop at dusk, email, LinkedIn, GitHub, résumé |

The **toolkit sits on the home page** (after the capability lines) rather than on its own page —
it is the first thing a recruiter looks for, and the home page is where they land.
| anything else | 404 | "Wrong turn in the workshop" |

Routing is hash-based on purpose: the build ships one self-contained HTML file, so `#/work`
gives real shareable URLs, working back/forward, per-page `<title>` and page transitions
without needing a server. Each page has exactly one `h1`, and a **folio band** hands you to the
next page, so the site still reads as one connected place.

## Live now
- Email, LinkedIn and GitHub are real (`src/data/socialLinks.js`). Two résumé PDFs are available in `public/assets/resume/`: an ATS-friendly default and a website-themed alternate.
- Ten projects with interface sketches (`src/data/projects.js`).
- Three experience entries: Webhibe Technologies (current), Netfotech Solutions ×2.

## Résumé downloads

- `public/assets/resume/Debarghya-Manna-Resume-ATS.pdf` — single-column, ATS-friendly layout with selectable text and standard headings.
- `public/assets/resume/Debarghya-Manna-Resume-Website.pdf` — matching the website's warm-paper, ink, green, sky and orange theme.

The default download uses the ATS file. The themed alternate is linked from the contact page and mobile menu; both paths are configured in `src/data/socialLinks.js`.

## Still to do

| What | Where |
| --- | --- |
| **Stack lists** for projects still marked "stack · to be confirmed" (including Skoolin) | `src/data/projects.js` |
| **Screenshots** — previews are interface sketches drawn from each project's scope | `src/data/projects.js` |
| **GitHub and demo links** for projects still marked as pending | `src/data/projects.js` (`links`) |
| Review the wording of the responsibilities in the logbook | `src/data/experience.js` |
| Hide the orange "to confirm" notes | `src/data/site.js` → `showDraftNotes: false` |
| Availability line (currently "Open to conversations") | `src/data/site.js` → `availability` |

## Project structure

```
src/
  router.jsx         hash routes, page list, titles
  pages/             Home · Work · AboutPage · BuildPage · ContactPage · NotFound
  data/              projects · experience · skills · socialLinks · site   (all content lives here)
  styles/            tokens.css (colour system) · fonts.css · base.css · animations.css
  components/
    hero/            iso.js (isometric projection toolkit) · WorkshopScene · WorkshopBuilding
                     ComputerMonitor · Environment · Details · Primitives · Spot · HeroContent
    projects/        ProjectShowcase · ProjectCard · ProjectDetails (dialog) · ProjectScreens
                     (the ten interface sketches) · BrowserFrame
    sections/        About · Experience · Toolkit · BehindTheBuild · Contact
    layout/          Navigation · Footer · SectionWrapper · PageFolio (the "next page" band)
    ui/              Button · SectionLabel · AnimatedText · Reveal · Icons · CustomCursor · DraftNote
  hooks/             useMediaQuery · useReducedMotion
```

### Design system
- **Colour**: every colour is a custom property in `src/styles/tokens.css`. The illustration reads
  its own `--sc-*` scene tokens, so the same SVG lives in daylight (`scene-day`) and dusk
  (`scene-dusk`) with one class change.
- **Type**: Instrument Serif (display) · DM Sans (text) · IBM Plex Mono (labels), embedded as data
  URIs in `src/styles/fonts.css` so they can never silently fall back.
- **Motion**: Framer Motion for reveals, page transitions, the case-study sheet and the cursor.
  Everything honours `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`.

## Notes on honesty
Nothing here invents employers, metrics, clients or results. Unverified facts are placeholders
marked with orange sticky notes, and the site's copy states that project previews are interface
sketches rather than screenshots.

Finova, PayFlow, Homeo Storage, Khaati Dairy, VMeetio, BookMyEvent, Recruitify, RBAC Admin System,
Arbee Boutique and Skoolin are the owner's projects; descriptions describe scope and approach only.
