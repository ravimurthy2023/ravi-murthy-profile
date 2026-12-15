# Ravi N. Murthy — Executive Technical Profile & Resume Dashboard

An interactive, zero-build **Executive Technical Profile, Operating Playbook, Print-Ready Resume, and Private Job Search Dashboard** built as a standalone static web application (`HTML`, `CSS`, and vanilla `JavaScript`).

---

## 1. What This Dashboard Is

Traditional PDF resumes flatten 25+ years of executive engineering leadership, hands-on systems architecture, and day-to-day operational depth into static bullet points. This dashboard turns that profile into an interactive **Modern Bento Interface** tailored for two audiences:

1. **External / Hiring Leaders, Recruiters & Peers** — Explore executive metrics, organization scale, competency depth, production systems, operating philosophy, and a clean ATS-friendly printable resume across three external-safe views (**Bento Dashboard**, **Day-to-Day & Ops**, and **Executive Resume**).
2. **Personal Executive Workspace** — Track active target roles, application statuses, tailored positioning angles, and interview preparation notes inside a clearly isolated, non-printable **Job Search** tab.

---

## 2. How It Was Created

### Source Material Synthesized
All content is consolidated into a single structured data file (`profile-data.js`) from:
- **`Resume - Ravi N. Murthy.pdf`** — Core executive summary, competencies, career history, and Wharton CTO Executive Program credentials.
- **`~/work/Application-resumes/Ravi_Murthy_Daily_Work_Profile.md`** — Two-period Boston Dynamics organization structure (pre/post July 2026 reorg), team charters, production ML model portfolio, typical day, operating rhythm, hands-on vs. delegated boundaries, home private cloud, and JetBot TeleOp-to-ML lab details.
- **`~/work/Application-resumes/Ravi_Murthy_Profile_Director.md`** — Director-level external positioning, quantified system results (5 ms safety-stop fix, 60% → >90% CI green rate, ~650 CPH throughput, 3.5× MuJoCo simulation speedup, 13× OTel telemetry throughput), LinkedIn, and relocation readiness.
- **`~/work/Application-resumes/job-search.md`** — Private target role criteria, executive search pipeline, and interview preparation notes.

### Technical Architecture & Design Choices
- **Zero-Build, Zero-Dependency Stack:** Pure semantic HTML5, modern CSS Grid + Custom Properties, and vanilla ES6 JavaScript. There are no build tools, bundlers, or external chart libraries—so it runs offline, loads instantaneously, and can be hosted anywhere.
- **Single Source of Truth (`profile-data.js`):** All views—including the interactive Bento Dashboard, SVG Radar Chart, Operating Playbook, Print Resume, and Job Search Tracker—render dynamically from `window.PROFILE_DATA`. Updating a metric or bullet in `profile-data.js` automatically updates every view.
- **Custom Interactive SVG Visualization:** The 6-axis Core Competency Radar is generated programmatically in SVG with clickable vertices synced to the Pillar Inspector panel.
- **Dark-First & Light Theme System:** Driven by CSS custom properties (`data-theme="dark"` / `data-theme="light"`), persisted in `localStorage`.
- **Privacy & Anonymization Guardrails:**
  - All external-facing views strictly follow anonymization rules—omitting internal colleague names, customer site names, internal release versions, and facility addresses.
  - The **Job Search** tab is marked as a private personal workspace and automatically excluded from printing via `@media print`.

### Project Structure (`ravi-murthy-profile/`)

| File | Purpose |
|---|---|
| `index.html` | Page structure, sticky 4-tab command bar, bento containers, architecture deep-dive drawer, and view sections. |
| `styles.css` | 12-column responsive bento grid, dark/light theme tokens, micro-interactions, and dedicated `@media print` ATS PDF stylesheet. |
| `profile-data.js` | Structured JSON-like JS dataset powering every section, KPI, architecture card, model table, resume entry, and job-search opportunity. |
| `app.js` | Zero-dependency controller handling view navigation, SVG radar rendering, two-period org switching, live search/highlighting, domain filters, drawer modal, and clipboard copy. |
| `Resume - Ravi N. Murthy.pdf` | Original PDF resume linked directly for one-click download. |
| `README.md` | Documentation of the dashboard's purpose, architecture, and sections. |

---

## 3. What Each Section & View Means

### Top Command Bar (Always Accessible)
- **4-Tab View Switcher:** Switch seamlessly between **Bento Dashboard**, **Day-to-Day & Ops**, **Executive Resume**, and **Job Search**.
- **Global Live Search (`/` shortcut):** Type any keyword (e.g., `Triton`, `MuJoCo`, `DPDK`, `Claude`, `JetBot`, `Thor`, `SHA-256`) to highlight matching roles, architectures, and opportunities in real time.
- **Theme Toggle:** Switches between Obsidian Dark mode and Architectural Light mode.
- **Print PDF:** Triggers the browser print dialog using `@media print`, which automatically hides all dashboard chrome and private tabs and prints **only** the crisp, single-column **Executive Resume**.

---

### View 1: Bento Dashboard *(Default · External-Safe)*

1. **Executive Identity Hero Card**
   - Displays headline positioning, credentials (**Wharton CTO Program '25**, **Boston Dynamics · Stretch**, **Open to Relocation**), management tenure (`25+ yrs engineering · 12+ yrs management · 11 yrs managing managers`), expandable executive summary, one-click copy contact chips (email & phone), LinkedIn link, and direct download of the original PDF.
   - **Focus Lens Chips:** Clicking a domain (`AI & GenAI`, `Perception & MLOps`, `Embedded & Platform`, `Security & Gov`, `Cloud & Networking`, `Exec Leadership`) highlights matching architectures and career bullets across the dashboard and syncs the Competency Radar.

2. **6-Tile Executive Impact KPI Cluster**
   - Animated, high-signal metrics summarizing scope and measurable outcomes:
     - `25+` Years Engineering (12+ yrs leadership, 11 yrs managing managers)
     - `28 / ~35` Current / Peak Org Scale (grown from 7 to ~35 peak; 28 FT across 3 teams today)
     - `99.999%` Carrier Availability (Oracle Session Border Controller)
     - `>90%` Master CI Green Rate (recovered from 60%; `-20%` AI pre-merge target)
     - `~650` Cases/Hour (CPH) daily master testing average + 5 ms safety-stop timeout fixed
     - `13× / 3.5×` Telemetry log-publisher throughput (`<5m` observability) & MuJoCo simulation speedup

3. **Core Competency Radar (6 Pillars)**
   - Interactive hexagonal SVG chart plotting executive depth across **Embedded & OS**, **Perception & ML**, **GenAI & Agents**, **Security & CI/CD**, **Cloud & Net**, and **Exec Leadership**.
   - Clicking any vertex updates the **Pillar Inspector** below with concrete skills; clicking any skill chip filters the dashboard by that skill.

4. **Organization Evolution & Scope (Boston Dynamics)**
   - Interactive org blueprint with a **Period Switcher** reflecting the real two-phase evolution:
     - **Jul 2026+ (28 FT · 3 Teams):** Hybrid structure—direct management of *Platform Software*, plus *Truck Unload (TU App)* and *Perception & ML* (including a 2nd-line Annotation Manager) through two managers.
     - **2022–Jul '26 (~35 Peak · 7 Domains):** Proof-of-concept-to-commercial-fleet growth from 7 people / 1 manager to ~35 engineers through 3 managers, including the four functions built/led prior to the July 2026 company reorg (*Simulation built from zero*, *Dev Test Automation built from zero*, *Cloud Integration*, and *Data & Telemetry*).
   - Clicking any team card displays its charter, ownership scope, and deliverables.

5. **Flagship Systems & Technical Architectures (6 Cards + Deep-Dive Drawer)**
   - Visual cards with pipeline topology strips and key metrics covering:
     1. *Stretch Core Platform, Security & Trunk-Based CI/CD*
     2. *Multi-Gen Perception & ML Model Delivery Stack*
     3. *Simulation-First Validation & OTel Telemetry Platform*
     4. *AI-First Engineering & Open-Source Agentic Tooling* (345 Claude Code skills, 93 agents, 78 plugins, ReAct agent)
     5. *Private Cloud Infrastructure & JetBot TeleOp-to-ML Stack*
     6. *99.999% Cloud-Native Carrier SBC & Mist Cloud SaaS*
   - Clicking any card opens a **slide-over Architecture Deep-Dive Drawer** with detailed engineering narrative, metrics, topology, and clickable stack tags.

6. **Engineering Leadership Experience & Career Timeline**
   - Interactive tenure bar and company filter tabs (`All Roles`, `Boston Dynamics`, `Personal Lab & OSS`, `Juniper`, `Oracle`, `Earlier`) with domain-aware highlighting and live search keyword highlighting.

7. **Education, Independent AI & Technology Matrix (Right Sidebar)**
   - **Education & Credentials:** Highlights the **Wharton CTO Executive Program (Dec 2025)** and **B.E. Computer Science (S.I.T., Bangalore University)**.
   - **Independent AI & Robotics Card:** Showcases the open-source Claude Code library (`345 skills / 93 agents / 78 plugins`) with a quick jump link to the personal lab blueprint.
   - **Technology & Governance Matrix:** Grouped clickable pills; clicking any technology filters the dashboard to show exactly where it was applied.

---

### View 2: Day-to-Day & Ops *(Executive Operating Playbook · External-Safe)*

Designed to answer *"How does Ravi actually run an engineering organization day to day?"*

1. **A Typical Executive Day (8 Core Blocks):** Chronological walkthrough from morning fleet/CI triage and cross-org standups through live field escalations, release/branch calls, 1:1s, architecture/security reviews, hardware liaison, and budget/vendor ownership.
2. **Hands-On Ownership vs. Led Through Managers:** Side-by-side matrix distinguishing what Ravi owns directly (Platform SW team, release/branching, CI/CD governance, field escalations, product security, CPU/GPU scheduling, budget/comp) versus what scales through his managers (TU App KPIs, customer integrations, Perception/ML pipelines, full-time annotation ops).
3. **Operating Rhythm:** Governance cadence spanning Continuous, Daily, Nightly, Weekly/Sprint, Per Release, and Monthly/Quarterly/Annual cycles.
4. **5-Tier Validation Funnel:** Visual progression of *"Find defects at the desk, not on the warehouse floor"* (`CPU Sim ~11s` → `GPU Full-Stack Sim` → `HIL Bench` → `Test Stand` → `Customer Fleet`).
5. **Production Model Portfolio Table:** Breakdown of the 8 production Perception & ML models across Hardware Generation 1 & 2, content-hash pinned ONNX weights, prebuilt TensorRT engines, Triton serving, and daily K8s GPU retraining.
6. **How I Run Engineering Organizations (9 Principles):** Core operating beliefs covering process-first hiring, daily 1-outcome incident triage, platforms-as-products, buy-over-build, and AI inside quality gates.
7. **Home Private Cloud & JetBot Architecture Blueprint:** Dual-network isolation diagram (`192.168.1.0/24` Home ↔ DeepLab RTX 3090 NAT ↔ `172.16.50.0/24` Air-Gapped Lab), 4-tier enterprise/edge hardware inventory (ProLiant DL360p Gen8 160 GB ECC, RTX 3090, Ryzen 9 9950X, Jetson Orin Nano Super / Nano B01 / Pico W), and transparent engineering status notes.

---

### View 3: Executive Resume *(ATS-Friendly · Print-Ready)*

- Renders a clean, white-paper executive resume directly from `profile-data.js` with full header contact info, Executive Summary, Core Competencies, Engineering Leadership Experience & Technical Labs, and Education.
- Includes toolbar actions to **Copy Executive Summary**, **Download Original PDF**, or **Print / Save as PDF**.

---

### View 4: Job Search *(Private Personal Workspace · Non-Printable)*

- Clearly flagged with a lock icon and private notice banner, and excluded from `@media print`.
- **Target Role Profile & Positioning:** Captures target levels (`Director / Senior Director / Senior Manager`), target domains, timeline, relocation flexibility, and director-level budget/comp edge.
- **Pipeline Summary KPIs & Filterable Tracker:** Status filters (`All`, `Active / Interviewing`, `Outreach / Follow-Up`, `Applied / Tailored`, `Closed / Passed`) across all tracked companies, displaying role, location, tailored positioning angle, and specific interview preparation notes.

---

## 4. How to Run, Customize & Share

### Run Locally
- **Option 1 (Direct File):** Double-click `index.html` to open directly in any modern browser.
- **Option 2 (Local HTTP Server):**
  ```bash
  cd ~/work/ravi-murthy-profile
  python3 -m http.server 8765
  ```
  Then open `http://localhost:8765/`.

### Update Content
Edit [`profile-data.js`](profile-data.js) to update metrics, add new roles or projects, refresh model portfolio entries, or update job-search statuses. No build step is required—just refresh the browser.

### Sharing Externally
If you deploy this publicly (e.g., GitHub Pages, Netlify, or Cloudflare Pages) and want to omit your personal **Job Search** workspace from public hosting, simply remove the `#tab-jobsearch` button and `#jobsearch-view` section from `index.html` and the `jobSearch` block from `profile-data.js`.
