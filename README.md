# Harshal Kala · Portfolio

[Portfolio](https://portfolio-harshalkala.vercel.app/) · [GitHub](https://github.com/KalaHarshal)

A responsive React and TypeScript portfolio with a draggable canvas cube, filterable project gallery, keyboard-accessible project dialogs and saved light or dark preferences.

## Development

Use Node.js 22 or 24. Run `npm ci` and `npm run dev`. Run `npm test` and `npm run build` before publishing. Vercel serves the resulting `dist` directory.

## Updating the site

- Edit `src/studio/projects.ts` to change the project list. The repo field is the repository name under KalaHarshal.
- For a deployed project, add its HTTPS demo and a preview named `public/work/<lowercase-repo>.webp`. Omit the demo for source-only work.
- Update experience and contact details in `src/pages/Index.tsx`. Replace `public/resume.pdf` when the résumé changes.
- The homepage and the older /classic URL share one layout. The previous desktop components remain in the repository, outside the active app bundle.
