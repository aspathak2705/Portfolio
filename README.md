# Atharva Pathak — Portfolio

Personal portfolio of **Atharva Pathak** (AI/ML & Backend Engineer specializing in LLMs, RAG, LangGraph, and FastAPI), built with a tactile paper-and-collage desk aesthetic.

**Live Site:** https://react-portfolio-one-cyan.vercel.app/

The repository includes both the **React + Vite application** (`react-portfolio/`) and a **standalone static build** (`index.html` + `assets/`).

---

## Key Features

- **Tactile Collage & Case-File UI**: Graph-paper hero stage, cutout artwork, tape accents, and interactive case-file folders (`Projects`, `Skills`, `Experience`).
- **Hash-Routed Views**: Smooth navigation across `#home`, `#about`, `#work`, `#experience` (`#skills`, `#history`), and `#contact`.
- **Motion & WebGL Effects**:
  - **GSAP + ScrollTrigger** scroll choreography (`SplitText`, `ScrollStack`, `CountUp`)
  - **Motion** interactive transitions (`FlowingMenu`, `RotatingText`, `Magnet`, `TiltedCard`, `GlareHover`, `ShinyText`, `ScrambledText`)
  - **Three.js** 3D GitHub contribution graph (`ContributionGraph3D`) and dither shader backdrop (`Dither`)
  - Custom cursor (`Cursor`) and click-spark particle bursts (`ClickSpark`)
- **Live GitHub Integration**: Fetches public repositories via the GitHub REST API and contribution history via `github-contributions-api`, with 1-hour `localStorage` caching to stay within anonymous rate limits.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | React 19, Vite 8 |
| **Animation & Motion** | GSAP (`@gsap/react`, `ScrollTrigger`), Motion |
| **3D & Shaders** | Three.js |
| **Icons & Typography** | Hugeicons (`@hugeicons/react`), Anton, League Gothic, Oswald, Space Mono, Inter, Kaushan Script, Caveat |
| **Data** | GitHub REST API, `github-contributions-api` |

---

## Project Structure

```text
.
├── assets/                  # Static collage & portrait WebP assets
├── index.html               # Standalone static portfolio page
└── react-portfolio/         # Main React + Vite application
    ├── public/              # Public static assets & resume PDF
    ├── src/
    │   ├── components/      # Views (Home, About, Work, Experience, Contact) & UI/FX components
    │   ├── App.jsx          # Hash router & global effects wrapper
    │   ├── data.js          # Contact info, projects, skills, work, education & certifications
    │   ├── github.js        # Cached GitHub repos & contribution calendar hook (useGithub)
    │   ├── art.jsx          # Collage & visual artwork helpers
    │   ├── icons.js         # Icon mappings
    │   ├── lib.js           # GSAP / ScrollTrigger setup & reduced-motion helper
    │   ├── styles.css       # Global styles & responsive design-unit tokens
    │   └── main.jsx         # React entry point
    ├── package.json
    └── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**

### Run Locally

```bash
git clone https://github.com/aspathak2705/Portfolio.git
cd Portfolio/react-portfolio
npm install
npm run dev
```

### Build for Production

```bash
cd react-portfolio
npm run build
npm run preview
```

---

## Featured Case Files

- **AutoHR** (`KoneAutoHR-Demo`) — Autonomous enterprise HR induction platform built with LLMs, RAG, LangGraph, FastAPI, NVIDIA NIM, Playwright, and Microsoft Teams automation.
- **MeraVyapar AI** (`MeraVyapar-AI`) — Merchant financial autopilot with a 5-stage ingestion, parsing, normalization, reconciliation, and market intelligence pipeline.
- **BhoomiSakha** (`BhommiFlow`) — Predictive land acquisition intelligence using GraphRAG and LangGraph across a 6-stage causal analysis pipeline.

---

## Author

**Atharva Pathak**

- GitHub: [@aspathak2705](https://github.com/aspathak2705)
- LinkedIn: [atharva-pathak-38b63b22b](https://www.linkedin.com/in/atharva-pathak-38b63b22b)
- Email: atharvapathak2705@gmail.com
