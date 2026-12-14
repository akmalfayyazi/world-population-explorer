// Package the production assets as a local, single-file Safari demo and a separate test page.
import { readFileSync as read, writeFileSync as write } from 'node:fs'
const text = (p) => read('dist/' + p, 'utf8')
const html = text('index.html')
const script = (s) =>
  '<script>' + s.replace(/<\/script/gi, '<\\/script') + '</script>'
const data = ['population.csv', 'countries.geojson']
  .map(
    (n) =>
      '<script type="application/octet-stream" id="' +
      n +
      '">' +
      read('dist/data/' + n).toString('base64') +
      '</script>',
  )
  .join('')
const demo = html
  .replace(/<script src="\.\/vendor.*?<\/script>/, () =>
    script(text('vendor/plotly.min.js')),
  )
  .replace(/<script type="module".*?<\/script>/, '')
  .replace(
    /<link rel="stylesheet".*?>/,
    () =>
      '<style>' +
      text(html.match(/href="\.\/(assets\/[^"]+css)"/)[1]) +
      '</style>',
  )
  .replace(
    '</body>',
    () =>
      data +
      script(text(html.match(/src="\.\/(assets\/[^"]+js)"/)[1])) +
      '</body>',
  )
write('Explorer.html', demo)
const capture = `window.errors=[];window.addEventListener('error',e=>errors.push(e.message));window.addEventListener('unhandledrejection',e=>errors.push(String(e.reason)));const original=console.error;console.error=(...a)=>{errors.push(a.join(' '));original(...a)}`
const src = demo.replace('<head>', () => '<head>' + script(capture))
write(
  'Safari-check.html',
  '<!doctype html><html lang="en"><meta charset="utf-8"><title>Safari dashboard checks</title><style>body{font:15px system-ui}p{margin:4px}iframe{height:900px;border:0}</style><h1>Safari dashboard checks</h1><div id="log"></div><iframe title="Dashboard"></iframe>' +
    script(
      'const source=' +
        JSON.stringify(src) +
        ';\n' +
        read('tests/safari.js', 'utf8'),
    ) +
    '</html>',
)
