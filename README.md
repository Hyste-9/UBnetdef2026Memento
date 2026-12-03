# UBNetDef Archives

A mobile-first digital archive for the UBNetDef Fall 2026 TA miniature CD keychains. Each NFC tag opens a personalized record using a fixed, randomly assigned six-character code.

## Local setup

Use Node.js 22.12 or newer. The deployment workflow uses Node.js 22.

```bash
npm ci
npm run dev
```

Open the local address Vite prints. To test a member record, replace `MEMBER-CODE` with the six-character key for that entry in `src/data/members.js`.

```text
http://localhost:5173/UBnetdef2026Memento/?member=MEMBER-CODE
```

Member codes are case-insensitive. A URL without `member` shows the homepage. An unknown or empty code shows the record-not-found page.

## Edit member details

Edit `src/data/members.js` to update each member's `name`, `role`, active `period`, and single `message` beneath the CD. Keep the six-character key fixed so that the member's NFC URL continues to work.

The generated site files contain the member details and messages. Review them for information you’re comfortable publishing before pushing to GitHub.

## Edit the history timeline

The separate `/UBnetdef2026Memento/history/` page is linked from the homepage and member records. Update the timeline and contributor notes in `src/data/history.js`.

## Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. Vite is configured for the repository path `/UBnetdef2026Memento/`.

## Deploy to GitHub Pages

1. Create an empty public GitHub repository named `UBnetdef2026Memento` and push this project to `main`. Include `.github/workflows/deploy.yml`.
2. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the source under **Build and deployment**.
3. In **Actions**, run **Deploy to GitHub Pages** for the first deployment. Future pushes to `main` deploy automatically.

For the first push from this folder, replace `YOUR-GITHUB-USERNAME` in the commands below.

```bash
git init -b main
git add .
git commit -m "Build UBNetDef Archives"
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/UBnetdef2026Memento.git
git push -u origin main
```

The deployed homepage will be:

```text
https://YOUR-GITHUB-USERNAME.github.io/UBnetdef2026Memento/
```

## NFC URLs

Program each NFC tag with its full HTTPS URL, replacing `MEMBER-CODE` with the recipient's six-character key.

```text
https://YOUR-GITHUB-USERNAME.github.io/UBnetdef2026Memento/?member=MEMBER-CODE
```

Each valid NFC link opens the terminal loading screen first, then reveals the personal archive. Use the complete `https://` URL and lock tags only after testing each one on both iPhone and Android. The site does not access NFC hardware; the tag simply opens its assigned URL.

## Logo assets

The interface imports the original transparent PNG from `logo/`. The provided PNG and JPG remain unmodified.
