# RepoLens

A browser extension that helps you understand GitHub repository code faster: it adds **DeepWiki** and **GitDiagram** buttons right to the repository header.

## Features

- **DeepWiki button** — opens the DeepWiki page for the current repository to explore its code structure and documentation
- **GitDiagram button** — opens the GitDiagram page to visualize code relationships
- Works with GitHub's current header design (the legacy design is supported too)
- Buttons re-appear after client-side (Turbo/React) navigation
- English and Russian interface; the extension follows your browser language by default
- Show/hide each button from the extension popup

## Installation

### From source

1. Clone this repository
2. Install dependencies: `npm install`
3. Build the extension:
   - Chrome: `npm run build`
   - Firefox: `npm run build:firefox`
4. Load it in your browser:
   - **Chrome**: open `chrome://extensions/`, enable Developer mode, click "Load unpacked" and select the `.output/chrome-mv3/` directory
   - **Firefox**: open `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on" and select the `manifest.json` file in the `.output/firefox-mv2/` directory

## Development

- Chrome: `npm run dev`
- Firefox: `npm run dev:firefox`

## Release

1. Update the version number in `package.json`
2. Commit and create a tag:
   ```bash
   git add .
   git commit -m "Prepare for release vX.Y.Z"
   git tag vX.Y.Z
   git push origin main --tags
   ```
3. GitHub Actions will automatically build Chrome and Firefox versions and create a Release

## Author

[Arpeks](https://github.com/ArpeksMenethil)