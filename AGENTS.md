# AGENTS.md

Repository guidance for AI coding agents working on **Phan Tuệ Anh's Digital Portfolio** (HUS - ĐHQGHN · K71A5 Khoa học dữ liệu), structured following **Lauren Tan's (poteto)** Five-Layer Enforcement Hierarchy.

---

## 1. Core Engineering Philosophy

- **Evidence Before Confidence:** Inspect the actual HTML/CSS/JS files and assets before making claims or edits. Never guess file paths or layout behavior.
- **Run the Product:** Do not assume an edit works without verifying local links, asset paths, Light/Dark theme persistence, and visual layout.
- **Turn Repeated Corrections into Durable Constraints:** Every recurring visual or content bug caught during review is codified below as a hard rule or verification check.
- **Treat the Codebase as Memory:** Keep all 9 HTML pages structurally identical in navbar, footer, and script loading so agents replicate clean patterns.
- **Earned Skills Only:** Keep active skills minimal to preserve context window budget; invoke heavy design skills only when explicitly needed.

---

## 2. Layer 1 - Directory Topology (Hard Boundary)

```text
/
├── index.html              # Home (Hero + Objectives + 6 Project Cards)
├── projects.html           # Projects index (6 Visual Bento Cards)
├── summary.html            # Reflection & Takeaways
├── bai-1.html .. bai-6.html# 6 Detailed Assignment Pages (5-part framework)
├── assets/
│   ├── style.css           # Single source of truth for Apple Pink Glass Bento UI
│   ├── main.js             # Synchronous theme sync (?theme + localStorage) + Lightbox + Reveal
│   ├── images/             # Real evidence screenshots + hus-logo.png
│   └── files/              # ASCII-named original .pdf / .docx attachments
└── .agents/skills/         # Modular SKILL.md playbooks
```

**Topology Rules:**
- All downloadable attachments MUST live in `assets/files/` with **lowercase ASCII filenames** (no spaces, no Vietnamese accents) so GitHub Pages / Vercel URLs never break.
- All shared styling MUST live in `assets/style.css`; avoid duplicating `<style>` blocks inside HTML pages.

---

## 3. Layer 2 - Automated Verification (Hard Gate)

Before finishing any edit or deploying, run the static verification command from `.agents/skills/portfolio-verify/SKILL.md`:

- **0 broken local `href`/`src` links** (images, CSS, JS, PDF/DOCX attachments).
- **0 em-dashes (`—`)** — always use standard hyphens (`-`).
- **0 `defer` attributes on `assets/main.js`** — `main.js` MUST load synchronously in `<head>` to prevent Light/Dark theme flash (FOWT) on `file://` and web.
- **Consistent Navbar & Apple Glass Footer** across all 9 HTML pages.

---

## 4. Layer 3 - Durable Repository Rules

### Design System (Apple Pink Glass Bento)
- **Theme:** Light-first **Apple Pink** (`#fff8fa` blush background, frosted glass cards, `#e11d74` → `#fb7185` rose accents) with Rose-Obsidian Dark mode (`#140d12`).
- **Typography:** `Be Vietnam Pro` (native Vietnamese diacritics) + `JetBrains Mono` (labels, code). Never use fonts with broken Vietnamese diacritics.
- **Layout:** Fluid container `--max-w: min(92vw, 1520px)`. Do not lock `.prose` text width to narrow `ch` inside wide full-width cards.
- **Icons:** Use crisp inline SVG icons only. **Never use emojis as UI icons.**
- **Navbar:** Floating Apple Glass Pill (`Giới thiệu`, `Dự án`, `Tổng kết` + Light/Dark toggle). Do not add PDF export buttons to the navbar.
- **Footer:** 3-column Apple Glass Footer (`Sitemap`, `Details`, `Connect`) + HUS logo bottom bar. Keep `Connect` strictly to contact methods (`26000285@hus.edu.vn`, `tueanh96207@gmail.com`, `0339466340`).

### Academic & Content Integrity
- **Student Identity:** Phan Tuệ Anh · MSSV `26000285` · Lớp `K71A5 Khoa học dữ liệu` · Trường ĐH Khoa học Tự nhiên (HUS - ĐHQGHN).
- **Mandatory Elements per Assignment (`bai-1.html` → `bai-6.html`):**
  - Quick Jump Nav (`#sec-1` .. `#sec-5`), 5-part structure, real evidence, original file attachment link, `AI Disclosure`, and `APA 7` references.
- **Required Bonus Elements:** Embedded YouTube video (`bai-5.html`), HTML/CSS Traffic Light Infographic (`bai-6.html`), and working PDF/DOCX attachments (`assets/files/`).

---

## 5. Layer 4 - Skills Playbooks (`.agents/skills/`)

| Skill | Purpose | When to Invoke |
|-------|---------|----------------|
| `portfolio-verify` | Static check for links, assets, em-dashes, theme sync, and footer consistency | Before every commit/deploy or after multi-page edits |
| `ui-ux-pro-max` | UI/UX audit, accessibility, typography, and layout intelligence | When redesigning UI components or auditing UX readability |
