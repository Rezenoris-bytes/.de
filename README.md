# Laser Experts Germany Website

The source and deployable output for the German and English Laser Experts
website. The site is a static, framework-free website built with HTML, CSS,
vanilla JavaScript, and Node.js built-in modules.

- German: [`/`](./website/index.html)
- English: [`/en/`](./website/en/index.html)
- Live domain: https://laserexprts.de

## Repository Structure

```text
.de/
├── build/          Static-site build scripts
├── content/        Editable German and English page source
├── docs/           Design, engineering, and SEO documentation
├── dist/           Deployment archives and deployment instructions
└── website/        Deployable site and development tools
```

Page content is maintained in `content/de/` and `content/en/`.
Generated files in `website/` should not be edited directly.

## Prerequisites

- Node.js 18 or newer
- A modern web browser

The project does not require third-party Node.js packages.

## Build the Website

Run from the repository root:

```powershell
node build/build.mjs
```

This reads the content files, generates the static HTML and sitemap, and writes
the output to `website/`.

## Run Locally

```powershell
node website/tools/serve.mjs
```

Open http://localhost:5173.

The development server can also use a custom port:

```powershell
node website/tools/serve.mjs 3000
```

## Run Quality Checks

```powershell
node website/tools/qa.mjs
```

The QA tool checks links, images, anchors, headings, metadata, hreflang,
canonical URLs, structured data, sitemap coverage, and JavaScript syntax.
It should report no errors before a release.

## Add or Update a Page

1. Edit or create matching source files in `content/de/` and `content/en/`.
2. Add the page to navigation or footer configuration in `build/site.mjs`,
   if needed.
3. Run `node build/build.mjs`.
4. Run `node website/tools/qa.mjs`.
5. Preview the site with `node website/tools/serve.mjs`.

Do not edit generated HTML in `website/` manually.

## Deployment

Deploy the contents of `website/`, not `tools/`, source content, build scripts,
or local archives.

Production deployment instructions and generated archives are available in:

- [`dist/DEPLOY-INSTRUCTIONS.txt`](./dist/DEPLOY-INSTRUCTIONS.txt)
- [`docs/03-seo-migration-and-claims.md`](./docs/03-seo-migration-and-claims.md)
- [`website/README.md`](./website/README.md)

## Development Documentation

- [Design system](./docs/01-design-system.md)
- [Engineering guide](./docs/02-engineering.md)
- [SEO migration and claims](./docs/03-seo-migration-and-claims.md)
