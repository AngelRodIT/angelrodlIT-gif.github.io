# Angel Gabriel Rodríguez López

Personal portfolio for a junior remote role in software, cloud (AWS), or data. The site is static HTML, CSS, and JavaScript. GitHub Pages serves it from the `main` branch, folder `/` (root).

Live site: <https://angelrodit.com/>

## Pages source

In the repository: **Settings → Pages → Build and deployment**.

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/ (root)**

Leave it on “Deploy from a branch”. This repo does not use a GitHub Actions build. A file named `.nojekyll` is in the root so GitHub Pages will not run the site through Jekyll.

## Edit the site

The site is a single page (`index.html`) in English with a Spanish toggle (EN/ES button, remembered in the browser; `?lang=es` links straight to Spanish). It tells the story in chapters with an “at a glance” column, has a dark/light theme, and uses a palette and type direction inspired by joshwcomeau.com. Fonts: Outfit (self-hosted) and Sriracha (Google Fonts). Page styles are inline in `index.html`.

| What | Where |
| --- | --- |
| All copy, EN and ES | `assets/js/content.js` |
| Language, theme, lazy project media, demo height, lightbox | `assets/js/common.js` |
| Shared styles (language button, lightbox) | `assets/css/common.css` |
| Résumé download (EN) | `assets/Angel-Rodriguez-Resume.pdf` |
| CV download (ES) | `assets/Angel-Rodriguez-CV-ES.pdf` |
| Social share image / touch icon | `assets/og.png`, `assets/icons/apple-touch.png` |
| Gym screenshots | `assets/projects/gym/` |
| Gym case page (notebook, demo, before/after AI) | `work/gym/index.html`; copy in `gymCase` in `content.js` |
| Gym interactive demo | `demo/gym/` (`index.html`, `sim.css`, `sim.js`) |
| IQTP process diagram | `work/iqtp-workflow/index.html` |

### Gym interactive demo

`demo/gym/` is a browser simulation of the gym desktop app, embedded in the gym case page (`work/gym/`). It reproduces the WPF screens (Home, Members, Payments, Memberships, Visits, Access control) with in-memory sample data, and ports the real rules from the C# code: `VigenciaCalculador` (renewals keep remaining days), the payment transaction with `UPDLOCK, ROWLOCK` (shown in the "Under the hood" SQL panel), automatic status updates, and 1:N fingerprint matching (simulated with a button). It is labeled as a simulation on every screen. Embedded with `?embed=1`, the demo reports its height to the page so the iframe never shows its own scrollbar. `?lang=es` switches it to Spanish. Reloading resets the data.

The notebook photos in the case page (`before-cash.webp`, `before-members.webp`) have the members' names covered. Never commit the originals: this repository is public.

To change a sentence, edit it in both `en` and `es` in `content.js`.

Preview locally from this folder:

```bash
python3 -m http.server 8765
```

Then open <http://127.0.0.1:8765/>.

### IQTP process diagram

`work/iqtp-workflow/` is a standalone page with the appeals-for-review workflow gathered with the attorneys before the IQTP system was built (BPMN-style SVG drawn by inline JS, with deadlines, statuses, and the open questions from the survey). It follows the site's theme and language (`?lang=es`, `?theme=dark`); the Spanish labels are the original, English is a translation. It contains no case data. The IQTP experience card links to it (`diagram` in `assets/js/content.js`).

## Custom domain

The site is served at <https://angelrodit.com/>. The `CNAME` file in the repository root holds the domain; do not remove it. HTTPS is enforced in **Settings → Pages**.

DNS is managed in Cloudflare, with the records set to **DNS only**:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| CNAME | `www` | `angelrodit.github.io` (replaces the old `angelrodlit-gif.github.io`) |

## Fonts

Outfit is self-hosted in `assets/fonts/` under the SIL Open Font License (see `Outfit-OFL.txt`). Sriracha is loaded from Google Fonts.
