// Bundles the editor into one self-contained page, editor/index.html.
import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const here = import.meta.dirname
// MathJax otherwise finds its own version with eval, which the page's security policy forbids.
const version = JSON.parse(fs.readFileSync(path.join(here, 'node_modules/mathjax-full/package.json'), 'utf8')).version
const options = { bundle: true, minify: true, write: false, charset: 'utf8', logLevel: 'warning', define: { PACKAGE_VERSION: JSON.stringify(version) } }
const text = async entry => (await build({ ...options, entryPoints: [path.join(here, 'src', entry)], format: 'esm', target: ['chrome110', 'firefox115', 'safari16.4'] })).outputFiles[0].text

const js = `(async()=>{${await text('app.js')}})()`.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--')
const parts = { JS: js, CSS: await text('style.css'), HASH: createHash('sha256').update(js).digest('base64') }
const html = fs.readFileSync(path.join(here, 'src/template.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => parts[k])
fs.writeFileSync(path.join(here, 'index.html'), html)
console.log(`editor/index.html ${(html.length / 1024).toFixed(0)} KB`)
