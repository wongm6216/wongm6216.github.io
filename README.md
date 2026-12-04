# Matthew Wong’s Website

Personal website built with Next.js and published through GitHub Pages.

**Website address:** https://wongm6216.github.io

## Making changes

Use `wongm6216.github.io` for future website updates.

| What to change | Where to edit |
| --- | --- |
| Pages, navigation, and layout | `app/` |
| Writing and blog posts | `content/posts/` |
| Pottery entries | `content/pottery/` |
| Pottery images | `public/pottery/` |

Follow the format of an existing entry when adding writing or pottery.
Keep image filenames and the paths referenced in entries consistent.

## Local development

Use Node.js 22, install dependencies, and start the development server:

```bash
npm ci
npm run dev
```

To check the production build:

```bash
npm run build
```

The production build generates the static website in `out/`. Search data and
pottery pages are generated at build time, so no running application server is
required. The interactive search, mobile menu, and photo gallery run in the browser.

## Deployment

Push changes to `main` to trigger the GitHub Actions deployment.
Check the repository’s **Actions** tab for build and deployment results.
You can also run **Build and deploy website** manually from that tab.

In **Settings → Pages**, set the deployment source to **GitHub Actions**.
The published site uses the root address `https://wongm6216.github.io`.

## Previous website

The original `matthewwong-dev` repository remains available as a backup.
The previous GitHub Pages starter is preserved on the branch
`archive/before-personal-site-migration` in this repository.
Porkbun domain registration and renewal are separate from this deployment.
