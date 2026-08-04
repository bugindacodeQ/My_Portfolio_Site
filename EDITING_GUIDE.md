# How to add projects to the portfolio

You do not need to edit the HTML, CSS, or JavaScript when adding a project.
Projects are generated automatically from `data/content.js`.

## 1. Add the project image

Choose one clear landscape image, such as a screenshot, result plot, diagram,
or project banner. PNG, JPG, and WebP files are supported.

Copy it into:

```text
assets/images/research/
```

Give it a short lowercase filename without spaces. For example:

```text
assets/images/research/my-new-project.png
```

## 2. Open the content file

Open `data/content.js` and find this line:

```javascript
projects: [
```

Each `{ ... }` block inside that list represents one project. Add the following
template after the final project, but before the closing `],`.

```javascript
{
  title: "Your project title",
  image: "assets/images/research/my-new-project.png",
  imageAlt: "A short description of what the project image shows",
  authors: ["Ovie Ohwoka"],
  type: "Research Project",
  year: "2026",
  highlight: "", // Optional award or status; leave blank if unused
  technologies: ["Python", "PyTorch", "Your third tool"],
  summary:
    "Explain the problem, what you built, how it works, and why it matters in two or three sentences.",
  links: [
    {
      label: "Code",
      url: "https://github.com/bugindacodeQ/repository-name",
    },
    {
      label: "Live Demo",
      url: "", // Delete this link object if there is no demo
    },
  ],
},
```

Important details:

- There must be a comma after every project object.
- Keep all text inside quotation marks.
- The image path must exactly match the image filename, including its case.
- You can add or remove link objects as needed.
- A blank `highlight` is allowed.

## 3. Optionally add an update

Find the `updates: [` list in `data/content.js` and add:

```javascript
{
  date: "08 / 2026",
  description: "Published my new project and shared its first results.",
  links: [
    {
      label: "View Project",
      url: "https://github.com/bugindacodeQ/repository-name",
    },
  ],
},
```

## 4. Test the website locally

From PowerShell, run:

```powershell
cd "C:\Users\Hp\Desktop\My_Portfolio_Website"
python -m http.server 8000
```

Open `http://localhost:8000` and check the project image, text, and links. Press
`Ctrl+C` in the terminal when you are finished.

You can also check the content file for JavaScript syntax errors:

```powershell
node --check data/content.js
```

No output means the syntax is valid.

## 5. Publish the change to GitHub Pages

After checking the site, run:

```powershell
git add data/content.js assets/images/research/my-new-project.png
git commit -m "Add my new project to the portfolio"
git push origin main
```

GitHub Pages will rebuild the website automatically after the push.

## Editing through GitHub's website

If the image is already uploaded, you can edit the project information without
using a terminal:

1. Open the portfolio repository on GitHub.
2. Open `data/content.js`.
3. Click the pencil icon labeled **Edit this file**.
4. Add or change the project object.
5. Click **Commit changes**.

For a new image, open `assets/images/research/` on GitHub and choose
**Add file → Upload files** before editing `data/content.js`.
