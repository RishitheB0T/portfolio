# Portfolio

The source of my portfolio site, live at **[rishitheb0t.github.io/portfolio](https://rishitheb0t.github.io/portfolio/)**.

![Preview of the portfolio](public/og.png)

A single page built with React, TypeScript and Vite.

- All text, projects and figures are in `src/data/content.ts`. To change a project, edit its entry there.
- The faint yin-yang behind the content has lines of code on one half and circuit traces on the other. Its two halves
  come together as the page scrolls and join at the end. The shape is in `src/data/yinyang.json`, made by
  `scripts/yinyang.py` in the [profile repository](https://github.com/RishitheB0T/RishitheB0T).
- The plot in the RL_PID entry is one step test from [RL_PID](https://github.com/RishitheB0T/RL_PID), computed with
  that project's C code and stored in `src/data/step-test.json`.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` writes the production site to `dist/`.

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages with the *Deploy to GitHub Pages* workflow. It
needs *Settings → Pages → Source: GitHub Actions*. The build uses relative paths, so `dist/` also works on Vercel,
Netlify or any static host.

## Credits

Fonts: Newsreader and IBM Plex Sans (SIL Open Font License), via Fontsource.
