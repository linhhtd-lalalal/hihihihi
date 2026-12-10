# Portfolio Project Assets

To add real screenshots or visuals for your projects:
1. Place images inside `public/assets/projects/<project-slug>/` (e.g. `cover.png`, `screen-1.png`).
2. Update `src/data/projects.ts` with `thumbnail` and `images` paths such as `'/assets/projects/<project-slug>/cover.png'`.
3. Add new project objects to the `projects` array in `src/data/projects.ts` — the gallery grid, category filters, and modal will automatically render them.
