# Chapter editor

A writing page for the chapters in this repository: what you see is the chapter, and
Publish commits it to `master`, which is what Pulse shows students.

Address, once GitHub Pages is on: https://gabevillegas628.github.io/BiochemistryLifeSci/editor/

`index.html` is the whole editor in one file. It also works opened straight from disk.

## Turning it on

1. Repository Settings > Pages > Deploy from a branch > `master`, `/ (root)` > Save.
2. In the editor, More > Connect GitHub, once per device. It walks through making an access
   token limited to this repository (Contents: read and write).

## How it saves

- **Every pause in typing** saves a draft on the device.
- **Every 15 seconds or so, and when you leave the page,** the draft is copied to the
  `editor-drafts` branch, so another device can pick it up. Pulse never reads that branch.
- **Publish** shows the changes word by word, then makes one commit to `master`.
- If the same chapter changed elsewhere (another device, VS Code), the two are combined by
  paragraph. You are asked only when both changed the same paragraph.

Text you did not touch is written back byte for byte. Equations, figures and images open in a
small box when clicked. The Markdown button edits the source of the block the cursor is in,
which covers anything the toolbar does not, such as adding a table row.

The editor does not upload image files or create chapters. Add those with git.

## Changing the editor

```
cd editor
npm install
npm test        # opens and saves every chapter, and makes one edit in every block
npm run build   # rewrites index.html, which must be committed
```

`src/markdown.js` holds the byte-for-byte rule. It parses with the same remark plugins as
Pulse's `textbook.routes.ts`; keep the two in step. The `.nojekyll` file at the repository root
stops GitHub Pages from running the chapters' LaTeX through its template engine.
