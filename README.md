# Ovie Ohwoka â€” Portfolio

A dependency-free, data-driven academic portfolio designed for GitHub Pages.
The current visual design takes inspiration from Bunmi Akinremi's journey-themed portfolio, while the content, code, and responsive behavior are tailored to Ovie's work.

## Updating the website

Routine content changes happen in one file:

```text
data/content.js
```

That file contains the biography, updates, projects, technical writing, and
experience. Each section includes comments showing how to add another entry.
Empty arrays are automatically hidden from the finished website.

For a complete walkthrough and a copy-and-paste project template, see
[`EDITING_GUIDE.md`](EDITING_GUIDE.md).

Images and documents belong in these directories:

```text
assets/images/profile/     Profile photographs
assets/images/research/    Project and research thumbnails
assets/documents/cv/       CV or rÃ©sumÃ© files
assets/documents/papers/   Papers, posters, and related files
```

## Previewing locally

The site has no build step. Open `index.html` directly, or run a local static
server from this directory:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publishing on GitHub Pages

This project is connected to:

```text
https://github.com/bugindacodeQ/My_Portfolio_Site
```

Its GitHub Pages address is:

```text
https://bugindacodeq.github.io/My_Portfolio_Site/
```

To publish future changes:

```powershell
git add .
git commit -m "Describe the portfolio update"
git push origin main
```

The repository's Pages source should be **Deploy from a branch**, using the
`main` branch and `/ (root)` directory.

Future edits committed to `main` will be published automatically.

## Structure

```text
My_Portfolio_Website/
â”œâ”€â”€ index.html
â”œâ”€â”€ css/
â”‚   â”œâ”€â”€ styles.css
â”‚   â””â”€â”€ responsive.css
â”œâ”€â”€ js/
â”‚   â””â”€â”€ main.js
â”œâ”€â”€ data/
â”‚   â””â”€â”€ content.js
â”œâ”€â”€ assets/
â”‚   â”œâ”€â”€ images/
â”‚   â”‚   â”œâ”€â”€ profile/
â”‚   â”‚   â”œâ”€â”€ research/
â”‚   â”‚   â””â”€â”€ ui/
â”‚   â””â”€â”€ documents/
â”‚       â”œâ”€â”€ cv/
â”‚       â””â”€â”€ papers/
â”œâ”€â”€ .gitignore
â”œâ”€â”€ .nojekyll
â””â”€â”€ README.md
```
