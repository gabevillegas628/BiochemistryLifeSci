// The figure block, as the handoff document defines it: raw HTML, one <img>, one
// <figcaption>, no blank lines. A figure is offered as a form only when the form can write
// it back exactly; anything hand-written beyond that stays as source.

const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const unescape = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
const oneLine = s => s.replace(/\s+/g, ' ').trim()
const attr = s => escape(oneLine(s)).replace(/"/g, '&quot;')

/** Captions are typed with light markdown, because markdown is not parsed inside a figure. */
export const captionToHtml = text => escape(oneLine(text))
  .replace(/&lt;(\/?su[bp])&gt;/g, '<$1>')
  .replace(/\[([^\]]+)\]\((https?:\/\/(?:[^\s()]|\([^\s()]*\))+)\)/g, (_, t, href) => `<a href="${href.replace(/"/g, '%22')}">${t}</a>`)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*\s](?:[^*]*[^*\s])?)\*/g, '<em>$1</em>')

const captionToText = html => unescape(html
  .replace(/<a href="([^"]*)">([^<]*)<\/a>/g, '[$2]($1)')
  .replace(/<\/?strong>/g, '**')
  .replace(/<\/?em>/g, '*'))

/** fig: { src, alt, label, caption, place: '' | 'fig-left' | 'fig-right', width: '' | number } */
export function buildFigure({ src, alt, label, caption, place, width }) {
  const words = [label.trim() && `<strong>${escape(oneLine(label))}</strong>`, captionToHtml(caption)].filter(Boolean).join(' ')
  return [
    `<figure${place ? ` class="${place}"` : ''}>`,
    `<img src="${attr(src)}" alt="${attr(alt)}"${width ? ` width="${width}"` : ''}>`,
    ...(words ? [`<figcaption>${words}</figcaption>`] : []),
    '</figure>',
  ].join('\n')
}

export function parseFigure(source) {
  const m = /^<figure(?: class="(fig-left|fig-right)")?>\n<img src="([^"]*)" alt="([^"]*)"(?: width="(\d+)")?>\n(?:<figcaption>(?:<strong>([^<]*)<\/strong> ?)?(.*)<\/figcaption>\n)?<\/figure>$/.exec(source.trim())
  if (!m) return null
  const fig = { place: m[1] ?? '', src: unescape(m[2]), alt: unescape(m[3]), width: m[4] ?? '', label: unescape(m[5] ?? ''), caption: captionToText(m[6] ?? '') }
  return buildFigure(fig) === source.trim() ? fig : null
}

const IMAGE = /^!\[([^\]]*)\]\((\S+?)\)$/
export const buildImage = ({ src, alt }) => `![${oneLine(alt).replace(/[[\]]/g, '')}](${src})`
export function parseImage(source) {
  const m = IMAGE.exec(source)
  return m && { src: m[2], alt: m[1] }
}

/** Every image a chapter takes from this repository, as repository paths. */
export function imagePaths(markdown) {
  const found = [...markdown.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g), ...markdown.matchAll(/!\[[^\]]*\]\(([^\s)]+)/g)]
  return [...new Set(found.map(m => unescape(m[1])).filter(s => !/^([a-z]+:|\/)/i.test(s)))]
}

/** "Assets/Ch01" for chapter 1, following the folders already there. */
export function assetFolder(chapterPath) {
  const n = /^(\d+)-/.exec(chapterPath)
  return n ? `Assets/Ch${n[1].padStart(2, '0')}` : /^answer-key/.test(chapterPath) ? 'Assets/AnswerKeys' : 'Assets/Other'
}

export function nextLabel(chapterPath, sources) {
  const n = /^(\d+)-/.exec(chapterPath)
  if (!n) return ''
  const used = sources.flatMap(s => [...s.matchAll(/Figure (\d+)\.(\d+)/g)]).filter(m => +m[1] === +n[1]).map(m => +m[2])
  return `Figure ${+n[1]}.${Math.max(0, ...used) + 1}.`
}
