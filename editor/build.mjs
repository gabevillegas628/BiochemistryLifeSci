// Bundles the editor into one self-contained page, editor/index.html.
import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const here = import.meta.dirname
const woff2Only = {
  name: 'woff2-only',
  setup(b) {
    b.onLoad({ filter: /katex\.min\.css$/ }, a => ({
      contents: fs.readFileSync(a.path, 'utf8').replace(/,url\([^)]*\.(woff|ttf)\) format\("[^"]*"\)/g, ''),
      loader: 'css',
      resolveDir: path.dirname(a.path),
    }))
  },
}
const options = { bundle: true, minify: true, write: false, charset: 'utf8', loader: { '.woff2': 'dataurl' }, plugins: [woff2Only], logLevel: 'warning' }
const text = async entry => (await build({ ...options, entryPoints: [path.join(here, 'src', entry)], format: 'esm', target: ['chrome110', 'firefox115', 'safari16.4'] })).outputFiles[0].text

const js = `(async()=>{${await text('app.js')}})()`.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--')
const parts = { JS: js, CSS: await text('style.css'), HASH: createHash('sha256').update(js).digest('base64') }
const html = fs.readFileSync(path.join(here, 'src/template.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => parts[k])
fs.writeFileSync(path.join(here, 'index.html'), html)
console.log(`editor/index.html ${(html.length / 1024).toFixed(0)} KB`)
