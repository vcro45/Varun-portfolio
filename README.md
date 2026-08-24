# ivarun.com

My portfolio, built as a terminal you can actually use.

**Live:** [ivarun.com](https://ivarun.com)

There's a boot sequence, a command line that takes real commands (`Ctrl+K`),
experience rendered as a git log, and project demos that run instead of sitting
there as screenshots. Every project has a man page — `man iplauction` works in
the terminal, and so does the link to it.

## Why it's built this way

No framework. That was a constraint I set at the start, not a wall I ran into.

It means the matrix rain, the scroll choreography, the ambient audio engine, the
3D card tilt and every state transition are mine to understand. When something
was slow or broken there was no library to blame and nothing to upgrade my way
out of. I fixed it or it stayed broken.

The whole site is static files. No build step, no bundler, nothing to install.
Two CDN scripts for GSAP, Vercel's analytics, and that's the entire list.

## How it's put together

The content lives in one file and the page renders itself from it.

- `scripts/data/content.js` — experience, projects, tech stack, status log,
  links. Each project carries its own metrics, demo transcript and man page
  copy alongside the description.
- `scripts/terminal.js` — reads that data and builds the page out of it. Also
  the boot sequence, matrix rain, GSAP scroll animations, section tracking, the
  man page overlay and the `Ctrl+K` terminal.
- `styles/terminal.css` — all of it, tokens at the top.
- `index.html` — the shell, the meta tags, and the empty containers everything
  gets rendered into.

To change what the site says, edit `content.js`. Nothing in the markup moves.

## Running it

```bash
python3 -m http.server 8000
```

Then open `localhost:8000`. Any static server works. Deployed on Vercel, which
serves the files exactly as they are — `vercel.json` sets `framework: null`
and there's no build command.

## Notes to my future self

Things that are the way they are on purpose:

**Bump the `?v=` stamps on the CSS and JS links when you change either file.**
Browsers heuristically cache assets that haven't changed in a while, so a
three-month-old stylesheet will happily render against brand new markup and give
you a site that looks broken in ways that make no sense. This cost me an
afternoon of debugging code that was already correct.

**`[hidden] { display: none !important; }` stays.** Both overlays use
`display: flex`, which beats the `hidden` attribute. Drop that rule and they sit
invisible on top of the page swallowing every click, and the `$ man` buttons look
dead for no visible reason.

**Nothing writes `element.style.transform` on a card or a button.** Hover tilt
and magnetic buttons drive CSS variables, GSAP clears its own transforms when a
tween finishes. Three systems used to fight over that one property and cards
would stick mid-hover forever.

**`REDUCED_MOTION` gates the motion.** If `prefers-reduced-motion` is set the
rain doesn't run, nothing types itself, and every bit of content is still there
and readable.

**The ASCII portrait is tuned to one specific photo.** The crop, contrast
stretch, gamma and dithering in `renderNeofetch` encode that image. Swap the
photo and the numbers need redoing — and judge the result at 8px, not zoomed in.

## Layout

```text
index.html          shell, meta, section containers
scripts/            terminal.js + data/content.js
styles/             terminal.css
resume/             /resume — logs the view, then serves the PDF
assets/             icons, images, resume
soon/               maintenance page, off unless the flag says otherwise
docs/site-plan.md   design and architecture reference
```

## Maintenance mode

There's a flag at the top of `index.html`:

```js
var MAINTENANCE_MODE = false;
```

Flip it to `true` and everyone lands on `/soon/` instead of the site while I'm
rebuilding something. The soon page has a dev login so I can still get in and
see my own work.

---

The code is here to read. If you want to borrow a piece of it, go ahead — just
don't ship my face and my resume with it.
