# ML @ Columbia

Static website deployed through Vercel. No build step.

- `index.html`: campus-photo homepage, About and values, club carousel, projects/research, member destinations and joining.
- `projects.html` and `assets/`: existing project index.
- `brand/`: approved crown-beside and stacked ML@CU logos.
- `home-sections.js`: accessible work tabs and automatic photo carousel.
- `projects-data.js`: homepage project content, based on `assets/data.js`.
- `images/companies/`: member destination logos.

Run locally: `python3 -m http.server 8765`. Vercel uses `vercel.json` for clean URLs.

## Page-view analytics

Home, Projects, and Research load Vercel Web Analytics once per page using Vercel’s HTML integration. In the Vercel project, open Analytics and enable Web Analytics, then deploy this change. View visitors and page views in that Analytics tab. The analytics endpoint is supplied by Vercel and is not available on the local Python preview server. Existing historical traffic is not backfilled.
