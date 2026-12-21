# Yalda-Friends

A Persian, right-to-left interactive Yalda postcard built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Animated opening curtain and a personalized Yalda greeting.
- Offline Hafez fortune flow backed by a curated collection of ghazals.
- Persian Yalda traditions and a navigable collection of literary couplets.
- Optional Persian instrumental music with playlist controls.
- Interactive wishes, copyable fortune text, and a shareable site link.
- Responsive layout, keyboard-accessible tradition tabs, and reduced-motion support.

## Requirements

- Node.js 24 or newer.
- npm.
- The repository includes an .nvmrc file selecting Node.js 24.

## Development

Install dependencies:

    npm install

Start the local development server:

    npm run dev

Run the checks used by CI:

    npm run typecheck
    npm test
    npm run build

The development and preview servers bind to 127.0.0.1 by default.

## Configuration

Edit src/config/yaldaConfig.ts to change the greeting, sender text, audio playlist, wishes, traditions, and share URL. Hafez ghazals are stored in src/data/hafezPool.ts.

The application has no backend and does not require API keys. Hafez draws use the bundled local collection, so that feature works offline. Music is streamed from Internet Archive after the visitor explicitly starts playback. The Persian fonts are loaded from Google Fonts.

## Deployment

The main branch is type-checked, tested, built, and deployed to GitHub Pages by .github/workflows/deploy.yml using Node.js 24.

In repository settings, configure Pages to use GitHub Actions as its deployment source. The Vite production base path is configured for:

    https://mhdlabs.github.io/Yalda-Friends/

## Project structure

- src/App.tsx: application state and page composition.
- src/components/: UI components.
- src/config/yaldaConfig.ts: editable presentation and content configuration.
- src/data/hafezPool.ts: curated Hafez collection.
- src/utils/: audio, fortune selection, and tested utility logic.
- .github/workflows/deploy.yml: CI and Pages deployment.

## License

No license is currently declared. Contact the repository owner before reusing or redistributing this project.
