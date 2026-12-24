<p align="center">
  <img src="https://user-images.githubusercontent.com/98681/84929378-99291700-b084-11ea-89db-8b5ad75d9258.png" width="300" height="175" alt="Bootstrap npm logo">
</p>

<h3 align="center">Bootstrap npm starter template</h3>

<p align="center">Create new Bootstrap-powered npm projects in no time.</p>

## About

`bootstrap-npm-starter` is the upstream GitHub template repository for creating new Bootstrap-powered npm projects, maintained by Bootstrap co-author @mdo. This repository (`JovaniPink/bootstrap-sandbox`) is a personal Bootstrap v5 prototyping sandbox derived from it and built with current Node.js tooling.

## Repo template

Setup as a starter template, you can easily generate a new GitHub repository. From the repository homepage, click the `Use this template` button.

## What's included

- Single HTML page (`index.html`) to demonstrate how to include Bootstrap.
- Includes Bootstrap 5 source files via npm.
- npm scripts (see `package.json`) for compiling and autoprefixing Sass, watching for changes, and starting a basic local server.
- Example stylesheet (`scss/starter.scss`) highlighting two ways to include and customize Bootstrap.
- Loads Bootstrap's JavaScript bundle directly from the installed package.

## Usage

Requires [Node.js](https://nodejs.org/) `>=22.12.0` (verified on Node.js 22 and 24 in `.github/workflows/ci.yml`).

```shell
# Clone the repo
git clone https://github.com/JovaniPink/bootstrap-sandbox.git
cd bootstrap-sandbox

# Install locked dependencies without running install scripts
npm ci --ignore-scripts

# Build and verify CSS
npm test
npm run build
npm run css-purge

# Watch Sass for changes (uses nodemon)
npm run watch

# Start local server (uses serve)
npm run server
```

For the most straightforward development, open two Terminal tabs to execute `npm run server` and `npm run watch` at the same time.

Open <http://localhost:3000> to see the page in action.

## Scripts

The following npm scripts are available in `package.json`. With the exception of `npm test`, run each script from the command line with `npm run <scriptName>`.

| Script | Description |
| --- | --- |
| `build` | Runs `npm run css` to compile and autoprefix `scss/starter.scss` |
| `test` | Runs `npm run css` as the repository build/test gate |
| `server` | Starts a local server (<http://localhost:3000>) for development |
| `watch` | Automatically recompiles CSS as it watches the `scss` directory for changes |
| `css` | Runs `css-compile` and `css-prefix` |
| `css-compile` | Compiles source Sass into CSS |
| `css-prefix` | Runs Autoprefixer on the compiled CSS |
| `css-purge` | Runs PurgeCSS to remove CSS that is unused by `index.html` |

## Advanced usage

Take this starter repository to another level with some built-in addons that you can enable and customize.

### Optimizing CSS

Before you start to use tools that remove Bootstrap styling like [PurgeCSS](#purgecss), you can make some broad optimizations by only including the stylesheets you think you'll need.

Look to the `scss/starter.scss` file for your two options of including all of Bootstrap, or a subset of our styles and components. By default we've only imported the stylesheets that Bootstrap requires plus those of the components we're planning to use.

Uncomment specific lines as needed, then recompile to use them.

### Optimizing JS

Bootstrap 5 has no jQuery dependency and its JavaScript bundle includes Popper. This starter loads `bootstrap.bundle.min.js` directly from `node_modules`, so all JavaScript plugins and their data attributes are available.

### PurgeCSS

[PurgeCSS](https://purgecss.com/) is a [PostCSS](https://postcss.org) plugin that removes unused CSS based on your site's HTML. It finds rulesets that are unused by your HTML and removes them, ensuring only what's needed is sent to your site's visitors while improving file size and performance.

We've included a single npm script that runs PurgeCSS against our single `index.html` file to remove unused styles from `assets/css/starter.css`.

To purge your CSS, run `npm run css-purge` from the command line. This executes the following:

```shell
purgecss --css assets/css/starter.css --content index.html --output assets/css/
```

PurgeCSS is a PostCSS plugin and [can be configured](https://purgecss.com/configuration.html) to your exact needs with a little extra effort, including additional [command line options](https://purgecss.com/CLI.html).

## Verification and CI

`.github/workflows/ci.yml` defines the repository verification matrix on Node.js `22` and `24`:

```shell
npm ci --ignore-scripts
npm test
npm run build
npm run css-purge
npm audit --omit=dev
npm audit
```

Under the workspace local-first verification policy, running this exact sequence locally on Node.js 22 and 24 in a clean checkout is the canonical verification gate when hosted GitHub Actions runs are intentionally unspent.

## Install-script and dependency security policy

- Lifecycle scripts are disabled by default via `.npmrc` (`ignore-scripts=true`), explicitly denied in `package.json` (`allowScripts`), and enforced in CI with `npm ci --ignore-scripts`.
- Reviewed lockfile entries declaring install scripts: `@parcel/watcher@2.6.0` (optional native watcher via `sass`) and `fsevents@2.3.3` (optional macOS watcher via `nodemon`/`chokidar`). Both ship prebuilt binaries and do not need lifecycle scripts to run; `unrs-resolver` is absent from the lockfile.
- `package.json` pins a version-scoped override (`nodemon@3.1.14` -> `minimatch@11.0.22`) so full-tree `npm audit` clears moderate advisories `GHSA-g3hv-75wg-m249` and `GHSA-c859-jr93-m5j4` until upstream `nodemon` updates its `minimatch` dependency.

## Copyright

&copy; @mdo 2020 and licensed MIT.

Repository: [JovaniPink/bootstrap-sandbox](https://github.com/JovaniPink/bootstrap-sandbox). Local checkout: `bootstrap-sandbox`.
This checkout is a personal Bootstrap sandbox derived from the upstream starter; upstream project names and attribution remain unchanged.
