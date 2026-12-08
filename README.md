# Portfolio

## Run locally

    npm install
    npm run dev

Open http://localhost:4321.

## Edit

| What | Where |
|---|---|
| Bio, experience, skills, links | `src/data/profile.ts` |
| Projects | `src/content/projects/<name>/index.md` |
| Your photo | `src/assets/profile.jpg` |
| Resume | `public/Parthiv_Shah_Resume.pdf` |
| Colors | top of `src/styles/global.css` |

## Add a project

1. Make a folder in `src/content/projects/`. Its name becomes the URL.
2. Copy another project's `index.md` into it and edit. Keep `summary` to one short
   line; the full write-up goes below the `---`.
3. Put photos (JPG or PNG) in the same folder and list them under `cover` and `photos`.

Photos are resized and compressed at build time. The originals still go into the
repository, so scale very large ones to about 2400 px wide first, and remove
location data if the repository is public.

Delete the `placeholder-*` folders (or add `draft: true`) before sharing the site.

## Publish

1. Create a GitHub repository named `ParthivS20.github.io`.
2. In its Settings > Pages, set Source to **GitHub Actions**.
3. From this folder:

       git init -b main
       git add .
       git commit -m "Portfolio"
       git remote add origin https://github.com/ParthivS20/ParthivS20.github.io.git
       git push -u origin main

## Custom domain

1. Buy a domain.
2. In Settings > Pages > Custom domain, enter it.
3. At your registrar, add the DNS records GitHub lists:
   https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
4. Turn on **Enforce HTTPS** once it is offered.
5. Set `site` in `astro.config.mjs` to your domain.
