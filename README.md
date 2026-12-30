# Harshal Kala · Portfolio

[Portfolio](https://portfolio-harshalkala.vercel.app/) · [GitHub](https://github.com/KalaHarshal)

A responsive React and TypeScript portfolio with an interactive 3D curve explorer, filterable project gallery, keyboard-accessible project dialogs and saved light or dark preferences.

## Development

Use Node.js 22 or 24. Run `npm ci` and `npm run dev`. Run `npm test` and `npm run build` before publishing. Vercel serves the resulting `dist` directory.

## Updating the site

- Edit `src/studio/projects.ts` to change the project list. The repo field is the repository name under KalaHarshal.
- For a deployed project, add its HTTPS demo and a preview named `public/work/<lowercase-repo>.webp`. Omit the demo for source-only work.
- Update experience in `src/studio/Background.tsx` and contact details in `src/pages/Index.tsx`. Replace `public/resume.pdf` when the résumé changes.
- The homepage and the older /classic URL share one layout. The previous desktop components remain in the repository, outside the active app bundle.

## Interactive demos

- **Business health** illustrates nearest-neighbor classification with 16 hand-authored fictional points. The linked LightGBM notebook is a separate implementation. No survey records or model outputs are bundled.
- **Card fraud** compares recorded fraud-class metrics from the [classification notebook](https://github.com/KalaHarshal/Credit-Card-Fraud-Detection---Classification). These are historical test results, not transaction scores.
- **CiTY** demonstrates a sample workflow in memory. **Speech to Text** uses browser speech recognition with explicit microphone activation. Speech may be processed by the browser provider.
