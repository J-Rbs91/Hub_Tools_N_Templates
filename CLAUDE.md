# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Static internal-tools hub for optical stores (distributable to any shop), served via GitHub Pages
under the repository's own Pages URL. Pure HTML/CSS/JS — **no build step, no package
manager, no backend, no database**. The UI and all user-facing text are in **French**.

Store-specific identity (shop name, address, phone, e-mail, default cash float) is **not hardcoded**:
each shop fills it once via the hub's "Mon magasin" modal, and it is kept in a shared
`localStorage` profile (see "Shared store profile" below) that every tool reads.

Hard privacy constraint: **no user data ever leaves the browser**. No cookies, no network calls
carrying user input (sole, owner-approved exception: the hub's Contact form, below), and **no
external resource other than the visit counter below** — no remote
webfont, no CDN, no third-party image. The one font, Instrument Sans (OFL), is a local file
(`assets/fonts/`), screen only, with the system stack as fallback; never add a `<link>` to a font
service or a remote host to a page's CSP.
Exports (PDF, clipboard) are generated entirely client-side. Preserve this
when adding or editing tools.

**The one external resource, the visit counter**: `index.html` and every `outils/*/index.html`
load GoatCounter (`https://gc.zgo.at/count.js`, counting into
`https://j-rbs-hub.goatcounter.com/count`). It sends the page's own path and nothing else:
cookieless, no `localStorage`, no user input, no photo. Everything typed into a tool stays local
exactly as before. Each counting page therefore allows `gc.zgo.at` in `script-src` and the
counting host in `img-src`/`connect-src`, and ships the `<script data-goatcounter…>` right before
`</body>`. Public-facing disclosure is centralized in `cgu/index.html`: do not add visible counter notices to the hub or tool screens.
**The `docs/*/index.html` pages and the maintainer-only pages (`tests/`,
`docs/formes-types/scanner.html`) do not carry the counter** and their CSPs stay closed. All
counting pages share one GoatCounter site, so each path is its own row in a single dashboard;
if the site code ever changes, update the two hosts and the `data-goatcounter` URL together on
every counting page.

**The one exception carrying user input, the Contact form** (decided by the owner on 2026-10-31,
to match the contact form of the owner's interactive CV): the hub's "Contact" modal in
`index.html` POSTs name, e-mail, chosen tool, message, shop name/phone and a coarse device label to
the EmailJS REST API (`https://api.emailjs.com/api/v1.0/email/send`), which delivers it by e-mail.
It calls the REST endpoint with `fetch` (no EmailJS script, no CDN), so only `connect-src` of
`index.html` lists `https://api.emailjs.com`. The EmailJS public key is public by design and
allow-listed in `.gitleaks.toml`. The e-mail field becomes the `Reply-To` of the delivered mail.
Disclosure lives in `cgu/index.html` (section 04). No tool page sends anything to EmailJS;
never extend this exception to patient or tool data.

## Direction visuelle UXER en vigueur (2026-12-30) : neumorphisme minimal

- Référence : `.uxer/identity.md` ; valeurs et composants : `docs/uxer/design-system.md`. Remplace « Répertoire professionnel ».
- Grammaire : **relief = s'actionne ; creux = se remplit, se mesure ou est engagé ; plat = se lit**. Lumière en haut à gauche. Une seule figure dessine les volumes, la **paire de traits** : un trait d'ombre `--arete` (3:1) et un trait de lumière. Tout contrôle de saisie ou d'action la porte : l'ombre floue seule ne suffit jamais. La navigation (retour, râtelier, ancres, aide) reste à plat et se signale par l'encre : `--ink-2` en graisse 600 avec une flèche, une icône, un signe ou un soulignement ; le gris en graisse 400 est réservé à ce qui ne s'actionne pas. Un état engagé ajoute une forme (creux, coche, bille) à la couleur.
- **Minimalisme (seconde passe de direction artistique, 2026-12-30)** : la profondeur se dépense par rang, de L0 à L5 (tableau dans `.uxer/identity.md`). Un module n'est pas une carte : ni fond, ni rayon, ni ombre, seulement un titre, de l'espace et une gravure (`--gravure-haut`). Champs, choix, onglets et actions d'appoint portent la paire sans ombre portée ; une seule touche colorée et un seul creux profond (`--creux-profond`, la fenêtre de lecture) par écran ou par module, et le résultat métier y est la plus grande valeur. Pas de voyant lumineux, pas de dégradé d'objet, pas d'avis en aplat de couleur (liseré de 3 px, coloré seulement pour un avertissement ou un blocage). Un intertitre n'est jamais plus grand que le titre de son module. Avant d'ajouter un volume, nommer son rang ; constats dans `docs/audits/ux/minimalisme-2026-12-30.md`.
- `assets/css/neumorphisme.css` est la feuille commune : jetons et composants, **entièrement dans `@media screen`**, chargée **après** le CSS inline de chaque page. À spécificité égale elle gagne : dans un outil, préfixer par `main` ou un identifiant pour s'en écarter. Un outil n'écrit que sa disposition, dans un bloc « Neumorphisme » limité à l'écran.
- L'accueil charge ensuite `assets/css/hub.css`. Les outils n'importent pas cette feuille.
- Le CSS d'origine de chaque outil pilote l'impression et ne se supprime pas ; les restes d'anciennes palettes y servent la feuille imprimée.
- Râtelier (`<nav class="rack">`) : passage direct entre les quatre outils ouverts, à tenir identique dans chacun, `aria-current="page"` sur le sien, masqué à l'impression. Campagne e-mail n'y figure pas.
- Préserver les couleurs des états métier, les scripts, les champs, les neuf formes et leur orientation OD/OG, le moteur de calcul et les sorties Gmail et A4.
- Titre et fonction courte par outil, pas de détails expansibles ni d'animation sur l'accueil (`hub.css` n'en déclare aucune, gardé par test) ; aucun texte de confidentialité dans les cartes.
- Un `display` posé sur un élément que le script masque par `hidden` doit s'accompagner de sa règle `[hidden]` : `#frame-options` l'a rappelé.
- 14 px minimum pour lire, 16 px dans les champs, cibles de 44 px, jetons `--dur-1/--dur-2/--ease-out`. Contrats gardés par `tests/neumorphisme.test.mjs` et `tests/finition-uxer.test.mjs`.
- **Marque 2026-12-30 :** la mire d'un frontofocomètre manuel vue dans l'oculaire, verre torique en place (disque d'encre, couronne de points vert pâle floutés le long de l'axe à 30 degrés et nets en travers : le trait n'est jamais dessiné, c'est le flou qui le fait), en trois dessins : grand avec degrés et fil d'axe (`assets/logo.svg`), moyen en ligne dans la barre du hub, petit (`assets/favicon.svg` et `assets/favicon.ico`) ; icône d'écran d'accueil en relief `assets/apple-touch-icon.png`, rendue depuis `assets/app-icon.svg`. Marque fixe, à plat dans la barre, sans animation ; son flou est le dessin, pas un volume, et aucun autre élément ne le reprend. La paire de lunettes et le monogramme HUB sont abandonnés et ne reviennent pas. Règles, couleurs et limites : `.uxer/identity.md`, section 10 ; `tests/identite-marque.test.mjs` garde les fichiers, leurs liens, le nombre de points et la direction du flou.
- **Seconde passe et qualification 2026-12 :** le résultat métier reste à l'écran pendant la saisie (épaisseur : panneau épinglé à partir de 1121 x 520, vue 3D et tableau côte à côte sous 760 px de haut, lecture en direct ailleurs ; `--panneau-h`, `--panneau-reste` et `--derniere-h` sont mesurées par script, affichage seul). En échelle 1:1 la vue garde 420 px de haut : la perspective de ce mode est calée sur cette hauteur. Les deux colonnes imprimées de l'épaisseur ne valent que pour une feuille large (`@media print and (min-width:861px)`) ; toute règle d'impression se compare à `main`, pas à la branche. Une suppression se rattrape sur place (ligne supprimée et « Rétablir »). La saisie de caisse en cours vit dans `sessionStorage` (`cloture-saisie-v1`) et survit au changement de date, qui est annoncé. Tout élément fixe ou collant réserve sa place par `scroll-padding` ; les liens du bandeau collant en sont exemptés par `scroll-margin`. Constats et limites : `docs/audits/ux/seconde-passe-ux-2026-12-29.md` et `docs/audits/ux/qualification-pr129-2026-12-29.md`.

## Architecture

- `index.html` (root) — the hub landing page. Each tool is one `<li class="tool-card">`
  inside `<ul id="tools-grid">`: a trial lens (`.tool-card__icon > .verre`) holding the icon, then
  title and one-line pitch. The whole card is a single stretched link
  (`.tool-card__link::after { inset: 0 }`), no JS click relay.
- `assets/css/neumorphisme.css` — shared design tokens and components for every page (see above).
- `assets/css/hub.css` — layout of the hub page **only**, on top of the shared tokens. **No animation at
  all** (transitions only: the lens lifts 2 px on hover/focus).
- `outils/<tool-name>/index.html` — each tool is a **self-contained file**: inline
  `<style>` and inline `<script>`, no shared JS, no third-party libraries. The only shared import is
  `neumorphisme.css` (`lentilles-souples` adds its own `interface.css`).

Client-side patterns used by existing tools (reuse these instead of pulling in dependencies):
- **PDF export** = `window.print()` plus an `@media print` stylesheet (no jsPDF/CDN).
- **Gmail copy** = `navigator.clipboard.write([new ClipboardItem(...)])` with a `text/html`
  blob, falling back gracefully on unsupported browsers (see `demande-ordonnance`).
- **Persistence** = `localStorage` with a per-tool key (see `LS_CAISSE` in `cloture-caisse`).
- **Image analysis** = plain canvas 2D + `getImageData` (no OpenCV, no WASM). `epaisseur-verres`
  reads a lens outline off a photo this way: `createImageBitmap(file)` (FileReader/data-URL
  fallback), analysis on an off-screen grid, `pointerdown/move/up` for the on-canvas handles.
  The photo stays in memory and is never stored — only the resulting 72-point contour is.

### Shared store profile

Store identity is held in **one shared `localStorage` key**, `profil-magasin-v1`, written only by
the hub's "Mon magasin" modal (`index.html`) and **read** by every tool. Shape (all optional):

```json
{ "nom": "Optique du Centre", "adresse": "…", "tel": "04…", "mail": "…@votremagasin.fr", "fond": 53.80 }
```

Because all pages share the same GitHub Pages origin, they share this key. Conventions:
- `nom` is the **full** shop name as the user typed it (e.g. `"Optique du Centre"`). Never
  hardcode any brand name; display `nom` as-is, falling back to a neutral label
  (`"Mon magasin"` in tools, `"Outils internes"` on the hub) when unset.
- Tools must **read** the profile and degrade gracefully when unset (never hardcode a shop's name,
  phone, e-mail, or cash float). Reader pattern: a small `profil()`/`loadProfil()` helper that
  `JSON.parse`s the key inside a try/catch. See `storeName()`/`storeMeta()` in `demande-ordonnance`
  and `fondDefaut()`/`storeSubtitle()` in `cloture-caisse`.
- `localStorage` is per browser/device, so profiles never leak between shops — and do not sync
  between two machines of the same shop unless the optional Drive sync below is configured.

**Frame-shape templates** — the `SHAPES` gabarits of `epaisseur-verres` are relevés, not drawings:
first traced off catalogue front photos, then replaced one family at a time by scans of real edged
lenses. The shooting protocol, the browser-side scanner and the checklist to run before swapping a
gabarit live in `docs/formes-types/` (see its `README.md`).

**Optional Drive sync** (still no project backend): the hub can mirror the profile to the shop's own
Google Drive via a user-deployed **Apps Script web app**. The shop pastes the script's `…/exec` URL
(stored under `sync-url-v1`); the hub reads/writes the profile through it using **JSONP**
(a `<script>` tag with `?action=load|save&data=…&callback=…`) to sidestep Apps Script CORS limits.
Setup procedure + the script live in `docs/sync-drive/`. Only the store profile is synced — never
patient data.

All links and asset paths must be **relative** — the site lives under the repository's GitHub Pages
subpath (e.g. `/<repo-name>/`). Every tool includes a `← Outils` link pointing to `../../`, top-left of its header.
`.nojekyll` disables Jekyll processing so the raw static files are served as-is.

## Adding a new tool

1. Create `outils/<tool-name>/index.html` (self-contained HTML + inline CSS + inline JS).
2. Add a matching `<li class="tool-card">` to `<ul id="tools-grid">` in the root `index.html`:
   a lens icon, an `<h2>` holding the `.tool-card__link`, and a short `.tool-card__pitch`. The grid
   is laid out for four lenses: check it at 1440, 900 and 390 px.
3. Link `assets/css/neumorphisme.css` after the inline `<style>` and reuse its tokens and components.
   Copy the three icon links from an existing tool into `<head>` (`favicon.ico` with
   `sizes="32x32"`, `favicon.svg`, `apple-touch-icon.png`, all relative to `../../assets/`),
   and add the page to the list in `tests/identite-marque.test.mjs`.
4. Add the `← Outils` link (`class="back-link"`) to `../../` at the top left, and the `.rack` nav; add the
   new tool to the rack of **every** other tool, and to the list in `tests/neumorphisme.test.mjs`.
5. Keep all data client-side (see privacy constraint above).
6. **Make it responsive** — tools must be usable on smartphones (the staff use them on
   mobile). Include `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
   and `@media (max-width: 640px)` rules so layouts stack/shrink on small screens.
7. **iOS floating back button** — iPhone/iPad (especially in "add to Home Screen" / standalone
   mode) have no browser back button. Each tool ships a fixed floating `← Retour` link
   (`.ios-back`, hidden by default) revealed only on iOS via a `body.is-ios` class. Detect with:
   `if (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' &&
   navigator.maxTouchPoints > 1)) document.body.classList.add('is-ios');`
   On iOS, hide the in-header `← Retour` to avoid duplication (`body.is-ios .back-link{display:none}`).
   Use `env(safe-area-inset-*)` for notch/home-bar spacing, and place it where it won't clash
   with the tool's own fixed bars (see `cloture-caisse` = bottom-left, `demande-ordonnance` = top-right).
8. **Android back button** — any layer the tool opens (modal, popup, sheet, wizard) must close on
   the system back gesture instead of leaving the page. Copy the `Couches` block verbatim from
   `index.html`, call `Couches.ouvrir('<name>', <the function that actually closes>)` when opening,
   and route every close path (button, Escape, backdrop click) through `Couches.fermer()` — never
   the close function directly, or the two back gestures diverge. Wizard steps push one entry each;
   "Précédent" pops. Full contract, rationale and the six manual checks: `docs/navigation-retour.md`.
   `tests/navigation-retour.test.mjs` guards the structure in CI.
9. **Visit counter** — copy the three pieces from an existing tool: the two GoatCounter hosts in
   the CSP and the `<script data-goatcounter…>` before `</body>`. Do not reintroduce a visible
   tracking notice on tool screens; usage information lives exclusively in `cgu/index.html`.
   Without the script the tool is invisible in the visit dashboard.

## Local checks (mirror CI — there are no app tests)

CI runs on every push to `main` and every PR; reproduce locally before pushing:

```sh
# HTML validation (rules in .htmlvalidate.json) — version pinned to match CI
npx --yes html-validate@11.5.6 "**/*.html"

# File hygiene — all must produce no output:
git grep -nIP ' +$' -- ':!*.md'   # no trailing whitespace (Markdown exempt)
git grep -lIP '\r$' -- .          # no CRLF (LF only)
# plus: every non-binary file must end with a final newline
```

Other CI jobs: `actionlint` (workflow linting), `lychee` (link checking), CodeQL (embedded JS),
and `gitleaks` (secret detection). `.editorconfig` enforces UTF-8, LF, 2-space indent, trimmed
trailing whitespace (except `.md`), and a final newline.

## Close the gap rather than relabel

When a claim turns out to be stronger than what was established, two moves make it honest:
lower the claim to what was actually done, or go and do what was missing and keep it. Both
produce an exact record; only the second produces a fact, and a fact is never re-acquired.
In a diff the two look identical, so the expected one is stated here.

A check that fires names a gap; it never says to make the claim smaller. Concretely, in this
repository:

- A `html-validate` error is fixed in the HTML. Never add a rule to `.htmlvalidate.json`, an
  inline `<!-- [html-validate-disable ...] -->`, or an exclusion to the glob to get a green
  run. Same for `lychee`: a dead link is repaired or replaced, not added to an ignore list.
- A failing check in `tests/` (`navigation-retour.test.mjs`) is a bug in the tool, not in the
  test. Repair the `Couches` wiring; never weaken or delete the assertion.
- Before adding any third-party asset (icon, font, frame outline, snippet), read its licence
  and record it in `THIRD-PARTY-NOTICES.md`. "It is probably permissive" is itself an
  unverified claim; an asset whose licence was not read does not enter the repository.
- A tool that fails on a real phone is fixed on the phone. Narrowing what the tool claims to
  do is exact and answers nothing.

Lower a claim only after a real attempt, and say what was attempted, where, and how it
failed, in the commit or the pull request: without that record the same attempt is repaid by
whoever picks the file up next. A motivated downgrade is the exact report of a real limit; it
is simply not finished work. The test before accepting the move: did I answer the question,
or make it smaller?

## Conventions

- **Commits**: prefix `HF-XXX — <short description in French>` (e.g.
  `HF-003 — outil Demande/Ordonnance : structure et styles`). `HF` = "Hub Facilities",
  a brand-neutral tag (no registered trademark in the repo).
- **Deploy**: pushing to `main` triggers `.github/workflows/deploy.yml`, which publishes to
  GitHub Pages. Do not hand-build or push to a `gh-pages` branch.
- Dependabot updates GitHub Action versions weekly.
- **No em-dash in user-visible text**: the em-dash character (—) must never appear in any
  text a shop employee can read; use a comma, period, colon, or `-` instead. This covers
  `index.html`, `outils/**/index.html`, **and the `docs/*/index.html` pages** (RGPD reminder,
  Drive sync, file backup, e-mail campaign) — those are linked as cards from the hub home
  page and from the tools, so they are part of the app, not internal documentation. It also
  covers `<title>` tags and any code sample displayed for the shop to copy. Only genuine
  code comments, `README.md`, and the maintainer-only material (`docs/formes-types/`,
  `docs/navigation-retour.md`, `tests/`) are exempt.
  Check with: `git grep -nP '\xe2\x80\x94' -- '*.html' | grep -v '^tests/'` then discard
  comment hits.
