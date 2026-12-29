# ML @ Columbia

Static website deployed through Vercel. No build step.

- `index.html`: campus-photo homepage, About and values, club carousel, projects/research, member destinations and joining.
- `projects.html` and `assets/`: existing project index.
- `brand/`: approved crown-beside and stacked ML@CU logos.
- `home-sections.js`: accessible work tabs and automatic photo carousel.
- `projects-data.js`: homepage project content, based on `assets/data.js`.
- `images/companies/`: member destination logos.

Run locally: `python3 -m http.server 8765`. Vercel uses `vercel.json` for clean URLs.
