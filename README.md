# FENG Portfolio

Static website: no build step needed.

## Run
Open the folder in VS Code, install the **Live Server** extension, right-click `index.html` → **Open with Live Server**.
(Or just double-click `index.html`.)

## Pages
- `index.html` — Philosophy (CE2T), Workflow, then the 3 work categories
- `category.html?c=archi` — all projects in one category
- `project.html?c=archi&p=strata-shoal` — one project

## Edit content
All text lives in `js/data.js`:
- `PHILOSOPHY`, `WORKFLOW` — top of the home page
- `CATEGORIES` — Architecture, Product Design, Observation & Research, each with its `projects`
- Add images to `images/` and set `cover: "images/your-file.jpg"`

Styles: `css/style.css`. Layout logic: `js/main.js`.
