# Sarita Schneider Portfolio

Static GitHub Pages-ready industrial design portfolio site.

## Structure

- `index.html`: Homepage with intro, selected work, about, and contact.
- `project.html`: Reusable case-study template rendered by URL query (`?project=slug`).
- `js/portfolio-data.js`: Single source of truth for project metadata and page ranges.
- `assets/pages/`: Portfolio pages exported as web images from the PDF.
- `scripts/extract_pdf_pages.sh`: Helper script for future PDF refreshes.

## Run locally

Open `index.html` directly, or use any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. In the repository settings, go to **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select your default branch (`main` or `master`) and root (`/`).
5. Save and wait for the Pages URL.

## Add or update projects

1. Export the latest portfolio PDF pages:

```bash
./scripts/extract_pdf_pages.sh "JMU IDSA - Sarita Schneider Portfolio - Nov2025.pdf"
```

2. Open `js/portfolio-data.js` and add a new object to `PORTFOLIO.projects`.
3. Set:
   - `slug`: URL-safe id (example: `new-project`)
   - `coverPage`: page number used on homepage card
   - `pageRange`: `[startPage, endPage]` for the case-study gallery
4. Commit and push. The new project appears automatically on `index.html` and `project.html`.

## Add profile photo

1. Put your image in `assets/profile/` (example: `assets/profile/profile.jpg`).
2. Update the image path in `index.html` inside `.profile-frame`.
3. Recommended portrait ratio: `4:5`.

## Notes

- All project pages currently come directly from your portfolio PDF export.
- If you later want fully custom HTML case studies per project, keep this data model and replace the `gallery` rendering in `js/project.js`.
