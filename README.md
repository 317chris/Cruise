# Star Princess Eastern Caribbean

Static GitHub Pages site for **Star Princess — 7-Night Eastern Caribbean**, a round trip from Fort Lauderdale, March 20–27, 2027.

The site is plain HTML, CSS, and a small amount of vanilla JavaScript. There is no build step. All internal links and asset paths are relative, so the same files work at `/` and at `/Cruise/`.

## Site structure

```
index.html                 Home: hero, itinerary, embarkation, port cards
ship.html                  Star Princess ship guide
ports/grand-turk.html      Day 3 — Grand Turk Cruise Center
ports/amber-cove.html      Day 4 — Amber Cove Cruise Center
ports/celebration-key.html Day 6 — Celebration Key
ports/bimini.html          Day 7 — North Bimini Cruise Pier
assets/css/styles.css      Shared stylesheet
assets/js/main.js          Mobile navigation and embarkation countdown
assets/img/favicon.svg     Site icon
.nojekyll                  Serve files as-is on GitHub Pages
```

## GitHub Pages setup

1. Push this repository to GitHub (`317chris/Cruise`).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the branch that should publish (typically `main`) and the folder **/ (root)**.
5. Save. GitHub Pages will publish:
   - User/organization site: `https://<user>.github.io/`
   - Project site: `https://<user>.github.io/Cruise/`

Because every path is relative (`assets/css/styles.css`, `ports/grand-turk.html`, `../index.html`), both URLs work without a base-path rewrite.

## Local preview

From the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. To mimic the project-site path, you can also serve the parent directory and open `http://localhost:8000/Cruise/`.

## Updating the site

Whenever any page on the site is updated, refresh the `<!-- LAST_UPDATED_START -->` block in `index.html`. Set the `<time>` stamp to the current US Eastern date and time, and rewrite the brief summary so visitors can see what changed.

## Notes

This is an independent planning guide. Confirm schedules, berths, and onboard details with Princess Cruises and your boarding documents.
