# PeakCam releases site

Static marketing site for PeakCam (vanilla HTML/CSS/JS, no build step). Served by GitHub Pages at https://taipham1803.github.io/peakcam-releases/

## Pages
- `index.html` landing page
- `privacy.html` privacy policy
- `support.html` support and help

## To fill in
- App Store URL: `APPSTORE_URL` in `assets/js/site.js` (search `TODO_APPSTORE_URL`) and the fallback `href` in `index.html`
- Add `assets/video/promo.mp4`, `assets/video/landing.mp4` and `assets/video/poster.jpg`
- Add `assets/og.png` (1200x630) and point the `og:image`/`twitter:image` tags at it
- Uncomment `apple-itunes-app` meta in `index.html` and set the real app id

## Deploy
Push to GitHub, then Settings > Pages > deploy from the main branch root. `.nojekyll` is included.
