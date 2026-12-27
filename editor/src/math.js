// Equations, drawn by the same MathJax version and with the same packages as Pulse
// (`rehypeMathjax` in backend/src/routes/textbook.routes.ts). What fails there must fail
// here, so do not add a package or macro unless Pulse has it.
import { mathjax } from 'mathjax-full/js/mathjax.js'
import { TeX } from 'mathjax-full/js/input/tex.js'
import { SVG } from 'mathjax-full/js/output/svg.js'
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js'
import 'mathjax-full/js/input/tex/ams/AmsConfiguration.js'
import 'mathjax-full/js/input/tex/cancel/CancelConfiguration.js'
import 'mathjax-full/js/input/tex/configmacros/ConfigMacrosConfiguration.js'
import 'mathjax-full/js/input/tex/mathtools/MathtoolsConfiguration.js'

// The `tex` options from Pulse, unchanged. MathJax 3 cannot stretch the double harpoon, so
// the macro builds it from two arrows that do stretch.
const TEX = {
  packages: { '[+]': ['cancel', 'ams', 'mathtools', 'configmacros'] },
  macros: { xrightleftharpoons: ['\\mathrel{\\rlap{\\raise 0.22em{\\xrightharpoonup[\\phantom{#1}]{#2}}}{\\xleftharpoondown[#1]{\\phantom{#2}}}}', 2, ''] },
}

let adaptor, page

/** The browser passes its DOM adaptor; tests pass one that needs no browser. */
export function startMath(domAdaptor) {
  adaptor = domAdaptor
  RegisterHTMLHandler(adaptor)
  const output = new SVG()
  page = mathjax.document('', { InputJax: new TeX(TEX), OutputJax: output })
  return output.styleSheet(page)
}

/** Pulse draws $$x$$ on one line in text style, and only a multi-line $$ block in display style. */
export function drawMath(tex, display) {
  const node = page.convert(tex.replace(/\\cr\b/g, '\\\\'), { display })
  const error = /data-mjx-error="([^"]*)"/.exec(adaptor.outerHTML(node))
  return { node, error: error ? error[1].replace(/&amp;/g, '&') : null }
}

export function explain(error) {
  const command = /^Undefined control sequence (\S+)/.exec(error)?.[1]
  return command ? `Pulse does not know ${command}. Students would see an error here.` : `Pulse cannot show this: ${error}.`
}
