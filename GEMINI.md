---
description: Project workflow, versioning, and Dear Days / Anime Esports UI guardrails for Solakung/VAND (Vanguard D-Lab).
---
# Vanguard D-Lab (`Solakung/VAND`) Workspace Rules

## 1. Git Workflow (Always Commit & Push)
- Every time code or asset changes are completed and verified, **automatically commit and push to `origin main`** without waiting to ask for confirmation.
- Use the repository's versioned commit message style: `v<N>: <concise summary of changes>`.

## 2. Versioning & Pre-Push Verification
- When modifying `index.html`, bump `APP_VER` (`"v<N>"`) in `index.html` and `CACHE_NAME` (`"vand-core-v<N>"`) in `sw.js` in sync so PWA clients auto-update cleanly.
- Before committing changes to `index.html`, validate the inline `<script>` syntax (e.g., via `node --check`).
- For visual or layout changes, verify in a live browser across desktop (`1280x800`) and mobile (`390x844`) viewports with zero JS console errors before pushing.

## 3. UI Aesthetic & Layout Invariants
- **Visual Direction**: Keep the **Dear Days / Anime Esports** aesthetic — Deep Navy (`#040814`–`#0d1a34`), Imperial Gold (`#f5c542`), crisp chamfered esports panels, rotating magic circles, and dynamic Nation colors (`--me-nc`, `--opp-nc`, `--lb-c`).
- **Card-Back Preservation**: Never override `background` on `.dd-back` slots (`.ar-slot-tl`, `.ar-slot-deck`, `.ar-slot-drop`); scope dark slot fills to `:not(.dd-back)` so Vanguard card backs and custom sleeves remain visible.
- **Zero-Overlap Guardrails**:
  - Keep Lobby `.lb-rail` cleanly below `.lb-hud-top` with breathing room above `.lb-dock`.
  - Keep Arena `.ar-dzone` (`ORD`/`BIND`/`Energy`) positioned clear of the printed playmat logo and preserve v141 mobile zero-overlap breakpoints.
