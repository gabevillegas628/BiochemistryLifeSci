# Chapter editor

A writing page for the chapters in this repository: what you see is the chapter, and
there are two steps out: Save commits it to `working`, and Publish copies it to `master`,
which is what Pulse shows students.

Address, once GitHub Pages is on: https://gabevillegas628.github.io/BiochemistryLifeSci/editor/

`index.html` is the whole editor in one file. It also works opened straight from disk.

## Turning it on

1. Repository Settings > Pages > Deploy from a branch > `working`, `/ (root)` > Save.
2. In the editor, More > Connect GitHub, once per device. It walks through making an access
   token limited to this repository (Contents: read and write).

## How it saves

- **Every pause in typing** saves a draft on the device.
- **Every 15 seconds or so, and when you leave the page,** the draft is copied to the
  `editor-drafts` branch, so another device can pick it up. Pulse never reads that branch.
- **Save** (Ctrl+S) makes one commit to `working`. Students see nothing.
- **Publish** shows the changes word by word against what students have now, then commits that
  one chapter to `master` and merges `master` back into `working`. Other files on `working`,
  such as reports and problem sets, stay there: Pulse lists every top-level `.md` on `master`
  as a chapter, so the editor only publishes chapters, answer keys and files already there.
- If the same chapter changed elsewhere (another device, VS Code), the two are combined by
  paragraph. You are asked only when both changed the same paragraph.

Text you did not touch is written back byte for byte. Equations, figures and images open in a
small box when clicked. The Markdown button edits the source of the block the cursor is in,
which covers anything the toolbar does not, such as adding a table row.

## Figures

The Figure button takes an image from the device, the clipboard, a drop, or a web address. A
linked image is copied into the repository, because Pulse only shows images served from here;
some sites forbid the copy, and then the file has to be downloaded first. Files go to
`Assets/ChNN/`, named with a hash of their content. Photos are re-encoded, which drops the
location data phones embed, and anything over 2000 pixels is scaled down.

Save puts new images on `working` before the chapter, and Publish does the same for `master`.
Clicking a figure opens the same form. A figure written by hand in some other shape opens as
source instead, so nothing in it is lost.

The editor does not create chapters or delete unused images. Do those with git.

## Changing the editor

```
cd editor
npm install
npm test        # checks figures, opens and saves every chapter, and makes one edit in every block
npm run build   # rewrites index.html, which must be committed
```

`src/math.js` draws equations with the same MathJax version and packages as Pulse, so an
equation Pulse would reject shows red here, and Publish warns about it. If Pulse's MathJax
options change, change them here too.

`src/markdown.js` holds the byte-for-byte rule. It parses with the same remark plugins as
Pulse's `textbook.routes.ts`; keep the two in step. The `.nojekyll` file at the repository root
stops GitHub Pages from running the chapters' LaTeX through its template engine.
