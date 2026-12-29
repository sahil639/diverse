# diverse

Design prototypes for Equal AI (Equal AI × Tibba). Static pages, no build step.

- `index.html`: the index, linking every design.
- `wrapped.html`: Equal Wrapped, the yearly recap. `?pic=1` to `?pic=9` shows only that card's 9:16 picture; the saved ones are in `assets/wrapped/share/`.
- `recaps.html`: the yearly recap in 13 styles, opened from the logo in the top bar (`recap-entry.js`). `#dots-3` opens a style at a card; `?pic=dots` shows only its 9:16 picture; the saved ones are in `assets/recaps/`. Styles 1 to 4 are in `recaps-a.js`, 5 to 8 in `recaps-b.js`, 9 in `recaps-c.js`, 10 in `recaps-d.js`, 11 in `recaps-e.js`, 12 in `recaps-f.js`, 13 in `recaps-g.js`.
- `call-card.html`: the unified Call Card (Glow), iOS Live Activity and Android card.
- `flows.html`: the incoming call, outgoing AI call and messages flows from Figma, clickable on an iPhone. A dropdown switches between them.
- `outbound-guided.html`: Outbound · Guided, the Android "Introduce Equal to Mom" experiment, on the Pixel mockup.
- `live-activity.html`: the seven Live Activity design options (Ledge, Live caption, Lime base, Glow, Aura, Pulse, Halftone).
- `android-flow.html`: the Android call flow.

## Run locally

```bash
python3 -m http.server 5173
```

## Deploy

Static hosting with no build step. On Vercel, import the repo with framework preset "Other" and leave the build command empty.
