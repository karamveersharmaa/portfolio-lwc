# Portfolio — built with LWC Open Source

A personal portfolio built entirely with [LWC Open Source](https://lwc.dev) —
real Lightning Web Components (`.js` / `.html` / `.css`), no Salesforce org
required to run or host it. Compiled with webpack, deployable as a static
site on GitHub Pages.

## Project structure

```
portfolio-lwc/
├── lwc.config.json          # tells the LWC compiler where components live
├── webpack.config.js
├── package.json
└── src/
    ├── index.html            # HTML shell, defines navy/gold theme variables
    ├── index.js              # bootstraps <portfolio-app>
    └── modules/
        └── portfolio/
            ├── app/            # root component, composes everything
            ├── header/         # sticky nav bar
            ├── hero/           # landing section
            ├── about/
            ├── skills/
            ├── certifications/
            ├── projects/
            ├── contact/
            └── footer/
```

Each component follows standard LWC conventions — `@track`/`@api`, template
directives (`for:each`, `for:item`), CustomEvents for child→parent
communication (e.g. the header dispatches a `navigate` event that the app
component catches to scroll to a section).

## 1. Install dependencies

You'll need Node.js 18+ installed. From the project root:

```bash
npm install
```

## 2. Run locally

```bash
npm start
```

This opens `http://localhost:3000` with a dev server. Edit any component
under `src/modules/portfolio/` and it'll hot-reload.

## 3. Personalize the content

Before deploying, update the placeholder data:

- `src/modules/portfolio/contact/contact.js` → set your real `emailAddress`
- `src/modules/portfolio/projects/projects.js` → replace the two placeholder
  project entries with your real projects and links
- `src/index.html` → update the `<title>` and meta description if needed

Your LinkedIn URL (`linkedin.com/in/sfdckaramveersharma`) and certifications
(Platform Developer I, OmniStudio Developer, Salesforce AI Associate,
Salesforce Associate) are already wired in.

## 4. Build for production

```bash
npm run build
```

This outputs a static, self-contained bundle to `dist/` — an `index.html`
plus a hashed `main.[hash].js` file. That's all GitHub Pages needs to serve.

## 5. Deploy to GitHub Pages

You have two options:

### Option A — `gh-pages` package (recommended, separate branch)

```bash
npm run deploy
```

This runs the build, then pushes the contents of `dist/` to a `gh-pages`
branch automatically (via the `gh-pages` npm package already in
`devDependencies`). Then in your repo settings → **Pages**, set the source
to the `gh-pages` branch, root folder.

### Option B — commit build output into `main` (matches your current site's workflow)

Since your existing GitHub Pages site already redeploys automatically on
every push to `main`, you can instead:

```bash
npm run build
```

Then copy everything from `dist/` into a `docs/` folder in your repo, commit,
and push to `main`. In repo settings → **Pages**, set the source to the
`main` branch, `/docs` folder.

> **Note on case sensitivity**: GitHub Pages' server is case-sensitive
> (unlike Windows/macOS file systems), same as the naming issue you ran into
> before. Keep filenames exactly as webpack outputs them — don't rename
> `index.html` or the hashed JS bundle after building.

## Notes

- `output.publicPath: './'` in `webpack.config.js` makes the built asset
  paths relative, so this works whether you host it at the root of a custom
  domain, or under `username.github.io/repo-name/`.
- No Salesforce org, sfdx, or Salesforce CLI is involved anywhere in this
  build — it's the open-source LWC engine (`@lwc/engine-dom`) running as a
  plain web app.
