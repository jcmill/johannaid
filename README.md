# Johanna Miller Learning

A small static site built with **Vite**, **Pug**, and **SCSS**.

## Commands

| Command | What it does |
| --- | --- |
| `yarn install` | Installs dependencies and generates the Yarn PnP files after cloning. |
| `yarn start` or `yarn dev` | Starts the Vite dev server and opens the browser. Pug, SCSS, and JS changes reload automatically. |
| `yarn build` | Compiles the site into `public/`. |
| `yarn preview` | Serves the built `public/` site locally. |

## Project structure

```text
.
├── src/                             # Vite root
│   ├── index.pug                    # Home
│   ├── pug/
│   │   ├── includes/
│   │   │   ├── header.pug           # Shared site header / navigation
│   │   │   ├── footer.pug           # Shared site footer
│   │   │   └── contact.pug          # Home page contact section
│   │   ├── layouts/
│   │   │   └── base.pug             # Shared HTML document shell
│   │   └── pages/
│   │       ├── portfolio.pug        # All case studies
│   │       ├── about.pug            # About Me
│   │       └── portfolio/
│   │           ├── fix-it-before-you-flag-it.pug   # Formative Render case study
│   │           └── welcome-to-amisfera.pug         # Amisfera case study
│   ├── scripts/
│   │   └── index.js                 # Site JavaScript
│   └── styles/
│       ├── index.scss               # Style entry point
│       ├── components/              # Shared UI styles
│       │   ├── _base.scss
│       │   ├── _buttons.scss
│       │   ├── _cards.scss
│       │   ├── _contact.scss
│       │   ├── _footer.scss
│       │   ├── _hero.scss
│       │   ├── _nav.scss
│       │   ├── _sections.scss
│       │   └── _variables.scss
│       └── pages/                   # Page-specific styles
│           ├── _about.scss
│           ├── _case-studies.scss
│           ├── _home.scss
│           └── _portfolio.scss
├── static/                          # Static source assets, served from the site root
│   ├── files/                       # Resume and project PDFs
│   └── images/                      # Site and project imagery
├── public/                          # Generated site output (created by `yarn build`)
└── vite.config.js
```

## Writing pages

`src/index.pug` is the home page. Every Pug file in `src/pug/pages/` becomes an HTML page, and nested folders keep their path. For example:

- `src/index.pug` → `public/index.html`
- `src/pug/pages/portfolio.pug` → `public/portfolio.html`
- `src/pug/pages/about.pug` → `public/about.html`
- `src/pug/pages/portfolio/fix-it-before-you-flag-it.pug` → `public/portfolio/fix-it-before-you-flag-it.html`
- `src/pug/pages/portfolio/welcome-to-amisfera.pug` → `public/portfolio/welcome-to-amisfera.html`

Each page extends the shared layout and defines its own title, description, and active nav item. Pages directly under `src/pug/pages/` use `../layouts/base.pug`; case studies in `src/pug/pages/portfolio/` use `../../layouts/base.pug`.

```pug
extends ../layouts/base.pug

block variables
  - const pageTitle = 'About Me'
  - const pageDescription = 'A short description for search engines.'
  - const currentPage = 'about'

block content
  h1 About Me
```

The home page uses `./pug/layouts/base.pug` because it sits at the root of `src/`.

The `currentPage` value (`home`, `about`, or `portfolio`) controls which nav link is highlighted. The navigation, contact email, LinkedIn URL, and resume path are defined in `src/pug/layouts/base.pug`.

## Styles

`src/styles/index.scss` is the only stylesheet entry point. It loads the component partials and page partials in order:

```scss
@use 'components/base';
@use 'components/buttons';
@use 'components/nav';
@use 'components/hero';
@use 'pages/home';
@use 'components/cards';
@use 'components/sections';
@use 'pages/portfolio';
@use 'pages/case-studies';
@use 'pages/about';
@use 'components/contact';
@use 'components/footer';
```

Add shared component styles under `src/styles/components/` and page-specific styles under `src/styles/pages/`. Partial filenames start with an underscore, and each partial imports the shared variables it needs:

```scss
@use 'variables' as *;
```

Page partials import variables from the component folder:

```scss
@use '../components/variables' as *;
```

## Resume and downloadable files

The navigation Resume link and the home page download button point to:

```text
static/files/johanna-miller-resume.pdf
```

Replace that file with an updated resume to update every link. Project PDFs live in the same `static/files/` directory.

## Shared header and footer

The layout imports the partials with Pug's `include`:

```pug
include ../includes/header.pug
//- page content
include ../includes/footer.pug
```

Edit those files once and every page updates. A saved change triggers a full browser reload during development.

## Static assets

Put images and other files that should keep their filenames in `static/`. They are served from the site root during development and copied into `public/` on build:

```text
static/images/photo.jpg → /images/photo.jpg
```

The build output in `public/` is generated. If you prefer to commit the compiled site (for example, for a static host that deploys from the repository), remove `/public` from `.gitignore`.
