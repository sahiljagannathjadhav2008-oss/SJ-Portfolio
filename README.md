# Agentic Portfolio
Plain HTML/CSS/JS: no npm, no build step.
1. Put these files (including .github) at the repo root and push to `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. To re-run: Actions → Deploy → Run workflow. On failure, open the red step to read the error.

Edit text and links in `content.js`; timings in `STOPS` and `data-b` values in `app.js`; colours in `style.css` / `COL`; cursor count in `agents`. Replace `images/portrait.svg` with your photo (or change the src in app.js).

Portrait: add your transparent PNG as `images/portrait.png`. Browser test: `python tests/e2e.py` (needs Python Playwright).
