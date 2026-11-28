# Saleem Akhtar Mohammed

Public profile and Agile job-openings dashboard for Saleem Akhtar Mohammed, IT Program Manager in Frisco / Dallas, Texas.

The site has two pages:

- `/` — profile, career timeline, experience, skills, certifications, and education
- `/jobs` — searchable dashboard driven by one data file

Contact on the site is the LinkedIn profile only: [linkedin.com/in/saleemakhtar-it](https://www.linkedin.com/in/saleemakhtar-it/). The downloadable resume does not include a phone number, email address, or street address.

## Run it locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:41773

```bash
npm run build
npm run preview
```

## Refresh the job openings

All openings live in `data/jobs.json`. Replacing that file is the only data change required. The dev server and the production build both serve it as `/jobs.json`.

1. Put the snapshot somewhere on disk. Two shapes work:
   - Plain CSV with two sections, `Product Owner` and `Other Agile Roles`, each followed by a header row.
   - The spreadsheet export used here: a text file whose JSON `ranges` include a `sheet` name and a CSV `content` string.
2. Convert it:

```bash
npm run import:jobs -- path/to/jobs_snapshot.txt
```

That rewrites `data/jobs.json` and keeps every column, including `Priority`, `Work Type`, and `Direct link`.

3. Reload the dev server page. For a static host, run `npm run build` again. `dist-site/` is a copy of that build for a host that serves the folder as the site root.

The default order is Portland, OR roles first (the `Priority` value `Portland OR`), then remote, hybrid, and on-site, grouped by location. The dashboard has a Portland KPI and a Priority filter. On-site is its own segment on the category chart.

`updatedAt` uses the snapshot's `Generated` time when that line is present, in Central Time. Otherwise it is the import time. A role counts as new today when its posted text says today or a number of minutes or hours ago, or when its calendar date matches `updatedAt`. Portland priority covers Portland, Beaverton, Hillsboro, and Vancouver, WA.

## Resume

```bash
npm run resume
```

writes `public/Saleem-Akhtar-Mohammed-Resume.pdf`. `npm run build` regenerates it. The PDF lists the LinkedIn URL and Frisco / Dallas–Fort Worth. It does not include a phone number, email, or street address.

## Portrait and banner

`public/portrait.jpg` is the hero photo. `public/banner.png` is the hero background. Replace either file and rebuild.

## GitHub Pages

The published site is a project site at `https://saleemakthar-star.github.io/linkedin/`. `vite.config.ts` sets `base` to `/linkedin/`, and the router basename uses that path. `.github/workflows/pages.yml` builds `dist` on every push to `main` and deploys it with GitHub Actions. The build copies `index.html` to `404.html` and to `jobs/index.html`, so `/jobs` loads directly and returns 200. Pages source is GitHub Actions.

`dist-site/` is the earlier root-hosted snapshot that shipped with the source. The live site is the Actions build, not that folder.

## Checks

```bash
npm test
npm run lint
npm run build
```
