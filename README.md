# diverse

Animated prototypes of Equal AI's call Live Activity (Equal AI × Tibba).

A single static page (`index.html`, `styles.css`, `app.js`) with no build step. Each prototype plays inside an iPhone mockup on the Lock Screen, with the matching Dynamic Island state underneath:

1. **Ledge**: a colour strip under the card shows the call's state.
2. **Live caption**: glowing edge, live caption text, a single mic button.
3. **Lime base**: lime brand base, and the Island expands to alert you.
4. **Island presentations**: compact, minimal, expanded and limited-width (28 pt) views.

Cards follow Apple's Live Activity sizes (371 × 84–160 pt on a 393 × 852 pt iPhone).

## Run locally

```bash
python3 -m http.server 5173
```

## Deploy

Static hosting with no build step. On Vercel, import the repo with framework preset "Other" and leave the build command empty.
