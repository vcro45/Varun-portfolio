# Site Design & Architecture Reference

> This documents the site **as built**. The original draft of this file
> described an early, abandoned concept (light/charcoal theme, Framer Motion,
> Next.js); the project shipped a different direction and this file now reflects
> reality.

## Concept

A terminal / "hacker rig" persona. The whole page is framed as a machine the
visitor boots into and explores. Copy uses shell-command framing
(`$ whoami`, `cat experience.log`, `ls ~/projects`) to carry the theme without
needing a literal interactive terminal.

## Visual Language

- **Palette**: near-black background (`#050505`) with a single phosphor-green
  accent family (`--green` `#00ff41` → `--green-bright` `#39ff14`). No second
  hue. All variables live in `:root` in `styles/terminal.css`.
- **Type**: JetBrains Mono everywhere — monospace is the whole identity.
- **Surfaces**: liquid-glass cards — translucent dark green gradients,
  `backdrop-filter: blur()`, subtle inner highlight, green border that brightens
  on hover.
- **Depth**: cards tilt in 3D on pointer move; sections reveal with GSAP on
  scroll; glow orbs parallax behind the content.
- **Dark only.** No theme toggle. `color-scheme: dark` is fixed.

## Page Flow

1. **Boot screen** — ASCII logo, fake kernel log, progress bar. Auto-completes
   in ~3s; any key or click skips it.
2. **Hero** — `$ whoami`, name, typewriter tagline, lede, resume/contact CTAs,
   stat row, and a grayscale profile image that decrypts into colour on hover.
3. **Experience** — `git log ./experience`; a commit graph with deterministic
   hashes, refs, and expandable commit bodies (newest open by default).
4. **Projects** — `./run_projects --all`; full-width alternating showcases, each
   with PERF meters, a looping typed demo terminal, a repo/live link, and a
   `$ man <project>` button opening the detail overlay.
5. **Stack** — `cat tech_stack.json`; bento grid of tiles, chips carrying real
   brand marks (monogram fallback where no mark exists), hover to trace where a
   technology shipped.
6. **About** — `cat readme.md`; neofetch panel (ASCII portrait + system info),
   prose, and a live `status.log`.
7. **Contact** — `./send-message --interactive`; flag-styled form that posts the
   message straight to my inbox, plus resume/LinkedIn/GitHub links.
8. **Footer** — year + "all systems operational".

## Interaction Inventory

- Boot sequence (skippable)
- Canvas matrix rain (rAF ~20fps, DPR-aware, pauses in background tabs)
- Generative ambient audio engine + click/hover SFX, muted by default, choice
  persisted to `localStorage` (`#sound-toggle`)
- GSAP ScrollTrigger reveals + orb parallax
- 3D pointer tilt on cards, magnetic buttons (both via CSS variables)
- Custom cursor (fine-pointer devices only)
- Scroll-progress pill that renames itself per section
  (`portfolio.exe` → `experience.log` → …), driven by the same deterministic
  tracker as the nav highlight
- Hover text-scramble ("decrypt") on project titles
- Man-page overlay per project: troff header, metrics, chips, SEE ALSO
  cross-links, `j/k/g/G` pager keys, `esc`/`q` to close, and hash deep links
  (`#man-<project>`) that survive back/forward
- Interactive terminal (`Ctrl+K`): `help`, `whoami`, `ls`, `cat`, `man`, `open`,
  `goto`, `neofetch`, `matrix`, `sound`, `sudo hire-me`, history and tab
  completion

## Architecture Notes

- **Content is data-driven.** `scripts/data/content.js` is the single source of
  truth; `scripts/terminal.js` renders every section from it into empty
  containers in `index.html`. Add/edit content there only.
- **No build.** Static files; GSAP loaded via CDN. `vercel.json` sets
  `framework: null` and rewrites the well-known root icon URLs into
  `assets/icons/`.
- **Cache-busting.** `terminal.css` and `terminal.js` are linked with `?v=`
  stamps. Bump them on every meaningful change — browsers heuristically cache
  long-untouched assets, and a stale stylesheet against new markup renders a
  site that looks broken for no traceable reason.
- **Maintenance mode.** `MAINTENANCE_MODE` at the top of `index.html` (default
  `false`). Set it to `true` and every visitor is redirected to `/soon/` unless
  they hold the dev flag in `localStorage`.
- **Contact form.** Posts to a FormSubmit AJAX endpoint that relays to my
  inbox — no mail client, no server. Failures keep the typed message in the
  form rather than dropping it.
- **`/resume`** is the resume-tracking funnel: every resume button links here
  (never directly to the PDF). The page shows a brief terminal-style
  "decrypting" interstitial, loads Vercel Analytics via a queue stub
  (`window.va`/`window.vaq`) so the `/resume` pageview and `resume_view` event
  reliably send, then redirects to `assets/resume/VCRES1.pdf`. Pageviews of `/resume`
  in the Vercel dashboard are the resume-view counter.

## Accessibility / Performance

- `prefers-reduced-motion` kills animations and hides the heaviest decorative
  layers (scanlines, grid, orbs).
- Custom cursor and tilt are gated to fine pointers.
- Matrix rain runs on a `requestAnimationFrame` loop throttled to ~20fps, so
  it pauses automatically while the tab is hidden; the column count recomputes
  on resize.

## Possible Next Steps

- Project case-study detail pages / modals.
- Keyboard navigation pass for the nav pill and skip-to-content.
