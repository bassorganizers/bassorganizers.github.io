# BASS 2026 website

Static site for the Boston Accounting Students Symposium 2026. Plain HTML/CSS/JS —
no build step, no framework. Design concept: **"Boston at close of books"** — real
Boston-at-night photography + the visual language of accounting (ledger paper,
dotted leaders, double "total" rules, tabular numerals, folio numbers, a ticker tape).

## Files
| File | Purpose |
|---|---|
| `index.html` | Main page — hero, ticker, about + ledger card, details, format, register + key-dates statement, FAQ |
| `past.html` | Past editions archive (2023–2025 programs + organizers) |
| `styles.css` | All styling for both pages |
| `main.js` | Animations & interactions (respects `prefers-reduced-motion`) |
| `assets/` | Photos (Unsplash, free license — see credits below) |

## Signature elements
- **Hero:** night photo of the Back Bay skyline across the Charles — the Prudential
  tower is lit with "26" (a lucky find for the 2026 edition). Slow Ken Burns zoom,
  scroll parallax, ambient falling-leaves canvas, per-letter title reveal, and a live
  **countdown** to Oct 3, 2026 ("until the books open").
- **Accounting motifs:** ledger-paper ruling with a red margin line (light sections),
  graph-paper grid (dark sections), the **ledger card** (BASS at a glance, with a
  double-rule "Balance: students only ✓" total), the **key-dates statement card**
  (dotted leaders, FY 2026), folio-numbered section eyebrows (01–05), film grain.
- **Ticker tape** under the hero cycling the conference facts.

## Preview locally
`python3 -m http.server 8000` from this folder → http://localhost:8000
(Plain `open index.html` also works, minus proper font/photo caching behavior.)

## Registration link
The register button points at the live 2026 Google Form:
`https://docs.google.com/forms/d/e/1FAIpQLSccCPY5nthuLg3SXbyYjJYr8stQjKbs3OBMoXv1apS1TSYdYg/viewform`
(public *viewform* URL, added 2026-07-08 — see `docs/outputs/registration-form.md` in the
main repo for the form's edit link and structure).

The public **contact email** in the footer is `bassorganizers@gmail.com` — the standing
BASS inbox, which the 2026 committee controls (confirmed 2026-07-08). Nothing left to
fill in; the site is deploy-ready.

## Deploy to GitHub Pages
1. Create a new repo (e.g. `bass-2026`) and push the **contents of this folder** to its root.
2. Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `root`**.
3. Site publishes at `https://<user>.github.io/bass-2026/`. Add a custom domain later under the same Pages settings if desired.

## Photo credits (Unsplash license — free to use, attribution appreciated)
- `assets/hero-boston-night.jpg` / `-sm` — Boston Back Bay at night, unsplash.com/photos/`1767455997149-754048965176`
- `assets/harbor-night.jpg` — Boston Harborwalk at night, unsplash.com/photos/`1611839234650-997b22bd1ea6`

## Updating for future years
Text content lives directly in the two HTML files. Palette and type are CSS variables
at the top of `styles.css` (`--brick`, `--amber`, `--ink`, fonts). The countdown target
is `data-deadline` on the `.countdown` element; ticker text is in the `.ticker__seq`
span (it's duplicated automatically by `main.js`).
