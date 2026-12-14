import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const css = readFileSync('src/styles.css', 'utf8')
const trend = readFileSync('src/components/Trend.jsx', 'utf8')
function luminance(hex) {
  return hex.match(/../g).reduce((sum, h, i) => {
    const n = parseInt(h, 16) / 255
    return (
      sum +
      [0.2126, 0.7152, 0.0722][i] *
        (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
    )
  }, 0)
}
function contrast(a, b) {
  const x = luminance(a),
    y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
function verify(pairs, threshold) {
  for (const [fg, bg] of pairs) {
    assert((css + trend).includes('#' + fg), fg + ' changed, re-evaluate')
    const ratio = contrast(fg, bg)
    console.log(fg, bg, ratio.toFixed(2))
    assert(ratio >= threshold)
  }
}
test('text and chart label palette', () =>
  verify(
    [
      ['132f41', 'ffffff'],
      ['506577', 'f3f6f8'],
      ['006962', 'edf7f6'],
      ['a33e10', 'ffede2'],
      ['075e5b', 'e4f4f1'],
      ['3b5263', 'ffffff'],
      ['506577', 'fff6ef'],
    ],
    4.5,
  ))
test('focus, field edges and quantitative marks', () =>
  verify(
    [
      ['1647c9', 'ffffff'],
      ['687c86', 'edf7f6'],
      ['358a91', 'eff4f6'],
      ['b94a14', 'eff4f6'],
      ['066c75', 'eff4f6'],
      ...['ac4313', '066c75', '58479c', '25629b', '794458'].map((c) => [
        c,
        'ffffff',
      ]),
    ],
    3,
  ))
test('reduced motion overrides', () => {
  const block = css
    .split('@media (prefers-reduced-motion: reduce)')[1]
    .split('}')[0]
  for (const rule of [
    'transition: none',
    'animation: none',
    'scroll-behavior: auto',
  ])
    assert(block.includes(rule))
})
