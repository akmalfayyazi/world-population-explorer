// Runs inside the test page only. No remote driver, external requests or telemetry.
const frame = document.querySelector('iframe')
const log = (t) => {
  const p = document.createElement('p')
  p.textContent = t
  document.querySelector('#log').append(p)
}
const wait = (ms = 150) => new Promise((r) => setTimeout(r, ms))
const check = (ok, t) => log((ok ? 'PASS ' : 'FAIL ') + t)
async function run() {
  const w = frame.contentWindow,
    d = frame.contentDocument
  const q = (s) => d.querySelector(s),
    all = (s) => [...d.querySelectorAll(s)],
    txt = (s) => q(s).textContent
  const click = async (s) => {
    q(s).dispatchEvent(new w.MouseEvent('click', { bubbles: true }))
    await wait()
  }
  const change = async (label, y) => {
    let el = q('select[aria-label="' + label + '"]')
    el.value = y
    el.dispatchEvent(new w.Event('change', { bubbles: true }))
    await wait()
  }
  const type = async (el, value) => {
    Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value')
      .set.call(el, value)
    el.dispatchEvent(new w.Event('input', { bubbles: true }))
    await wait()
  }
  const key = async (el, value) => {
    el.dispatchEvent(new w.KeyboardEvent('keydown', { key: value, bubbles: true }))
    await wait()
  }
  try {
    for (let i = 0; i < 50 && !q('.scatterlayer .trace'); i++) await wait()
    check(
      txt('.cards').includes('8,091,734,933') &&
        txt('.cards').includes('281,190,068'),
      'CSV and KPIs',
    )
    check(
      all('.land').length === 173 &&
        all('.legend span').length === 8 &&
        all('.bars:not(.regional) button.bar').length === 10 &&
        all('.regional .bar').length === 6 &&
        all('.scatterlayer .trace').length === 2,
      'Map, key, ranking, continents and Plotly lines',
    )
    const lum = (rgb) =>
      rgb
        .slice(0, 3)
        .reduce(
          (acc, c, i) =>
            acc +
            [0.2126, 0.7152, 0.0722][i] *
              (c <= 10 ? c / 3294.6 : ((c / 255 + 0.055) / 1.055) ** 2.4),
          0,
        )
    const rgb = (color) => color.match(/[.0-9]+/g).map(Number)
    const ratios = []
    for (const el of all('body *')) {
      if (
        !el.getClientRects().length ||
        el.closest('svg,.sr') ||
        !Array.from(el.childNodes).some(
          (n) => n.nodeType === 3 && n.textContent.trim(),
        )
      )
        continue
      let bg = el
      while (bg && rgb(w.getComputedStyle(bg).backgroundColor)[3] === 0)
        bg = bg.parentElement
      if (!bg) continue
      const a = lum(rgb(w.getComputedStyle(el).color)),
        b = lum(rgb(w.getComputedStyle(bg).backgroundColor))
      ratios.push({
        r: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
        el: el.tagName,
      })
    }
    const min = ratios.sort((a, b) => a.r - b.r)[0]
    check(
      min.r >= 4.5,
      'Text contrast ' +
        ratios.length +
        ' elements, minimum ' +
        min.r.toFixed(2) +
        ' on ' +
        min.el,
    )
    const shape = q('[data-country="China"]')
    shape.dispatchEvent(
      new w.PointerEvent('pointermove', {
        bubbles: true,
        clientX: 150,
        clientY: 100,
      }),
    )
    await wait()
    check(q('.tip')?.textContent.includes('1,422,584,930'), 'Map tooltip')
    await click('[data-country="China"]')
    check(
      txt('.cards').includes('China population') &&
        txt('.focused').includes('China') &&
        txt('.series').includes('China'),
      'Map links cards, bars and trend',
    )
    await click('button.bar')
    check(
      txt('.cards').includes('India population') && txt('button.bar strong').includes('1,438,069,597'),
      'Bar selection and exact count',
    )
    await click('.regional button.bar')
    check(txt('.regional button.bar strong').includes('4,776,659,631'), 'Continent exact count')
    await click('.primary')
    const search = q('.search input')
    search.focus()
    await type(search, 'Japan')
    await key(search, 'ArrowDown')
    check(d.activeElement === q('.options button'), 'Arrow key focuses country match')
    await key(search, 'Enter')
    check(
      txt('.cards').includes('Japan population') && !q('.options'),
      'Keyboard country search',
    )
    await click('[aria-label="View table for Japan · 2023"]')
    check(txt('dialog[open]').includes('124,370,947'), 'Focused country exact count')
    await click('[aria-label="Close table"]')
    for (const country of ['Indonesia', 'India', 'Japan']) {
      await click('[aria-label="Remove ' + country + '"]')
    }
    check(!q('.chip') && txt('.trend').includes('Search for a country'), 'Remove the last country')
    await type(q('[name="year"]'), '10,000 BCE')
    await click('.year-entry button')
    search.focus()
    await type(search, 'Fiji')
    await key(search, 'Enter')
    check(txt('.cards').includes('Fiji population') && txt('.cards').includes('N/A'), 'Fiji has no observation in 10,000 BCE')
    await click('.primary')
    check(
      txt('.trend-comparison').includes('Indonesia') && txt('.trend-comparison').includes('India'),
      'India and Indonesia endpoint comparison',
    )
    await click('button:has(+ .range-dialog)')
    check(q('.range-dialog').open, 'Trend range opens a modal')
    await type(q('[name="start"]'), '10,000 BCE')
    await click('.range-dialog button[type="submit"]')
    check(
      !q('.range-dialog').open &&
        d.activeElement === q('.trend h2') &&
        txt('.trend-comparison caption').includes('10,000 BCE'),
      'Apply typed BCE range and focus trend',
    )
    await click('.primary')
    let before = txt('.regional .bar')
    await change('Selected year', 2000)
    check(
      txt('.cards').includes('216,077,789') &&
        txt('button.bar').includes('China') &&
        txt('.map em') === '2000' &&
        before !== txt('.regional .bar') &&
        q('.js-plotly-plot').layout.shapes[0].x0 === 2000,
      'Year and coordinated views',
    )
    await click('[aria-label="Zoom in"]')
    await click('[aria-label="Pan left"]')
    check(
      q('.canvas>svg').viewBox.baseVal.width === 500 &&
        q('.canvas>svg').viewBox.baseVal.x < 250,
      'Map zoom and pan',
    )
    await click('[aria-label="Reset map"]')
    check(q('.canvas>svg').viewBox.baseVal.width === 1000, 'Map reset')
    const plot = q('.js-plotly-plot')
    w.Plotly.Fx.hover(plot, [{ curveNumber: 0, pointNumber: 50 }])
    await wait()
    check(!!q('.hovertext'), 'Plotly tooltip')
    plot.emit('plotly_click', { points: [{ data: plot.data[0], x: 2000 }] })
    await wait()
    check(txt('.trend [role="status"]').includes('216,077,789'), 'Trend point exact count')
    await w.Plotly.relayout(plot, {
      'xaxis.range[0]': 1990,
      'xaxis.range[1]': 2010,
    })
    check(
      plot.layout.xaxis.tickvals[0] === 1990 &&
        plot.layout.xaxis.tickvals.at(-1) === 2010,
      'Zoom ticks',
    )
    await click('.controls .row button')
    check(q('.js-plotly-plot').layout.xaxis.range[0] === 1950, 'Trend reset')
    await change('Population scale', 'log')
    await click('.switch button:last-child')
    check(
      q('.js-plotly-plot').layout.yaxis.type === 'log' &&
        all('.scatterlayer .trace').length === 1,
      'World log trend',
    )
    await change('Selected year', -10000)
    check(txt('.cards').includes('10,000 BCE'), 'BCE')
    await change('Ranking size', 20)
    await click('.primary')
    check(
      all('.bars:not(.regional) button.bar').length === 10 &&
        txt('.map em') === '2023' &&
        all('.scatterlayer .trace').length === 2,
      'Global reset',
    )
    for (const b of all('.quiet')) {
      b.focus()
      b.click()
      await wait()
      check(
        q('dialog[open] tbody')?.rows.length > 0 &&
          !!q('dialog[open] th[scope=col]') &&
          !!q('dialog[open] th[scope=row]'),
        b.getAttribute('aria-label'),
      )
      q('dialog[open] button').click()
      await wait()
      check(d.activeElement === b, 'Focus return')
    }
    check(
      all('h1').length === 1 &&
        !!q('main') &&
        all('input,select,button').every(
          (el) => el.getAttribute('aria-label') || el.textContent.trim(),
        ),
      'Heading, landmark and control names',
    )
    const motionRule = Array.from(d.styleSheets)
      .flatMap((sheet) => Array.from(sheet.cssRules))
      .find((r) => r.conditionText?.includes('prefers-reduced-motion'))
    if (motionRule) {
      const forced = d.createElement('style')
      forced.textContent = Array.from(motionRule.cssRules)
        .map((r) => r.cssText)
        .join(' ')
      d.head.append(forced)
      check(
        all('button,.land,.track,.trend').every((el) => {
          const cs = w.getComputedStyle(el)
          return (
            cs.animationName === 'none' &&
            cs.transitionDuration === '0s' &&
            cs.scrollBehavior === 'auto'
          )
        }),
        'Reduced motion rules applied in isolation',
      )
      forced.remove()
    } else check(false, 'Reduced motion media rule')
    const sameTracks = () =>
      all('.barlist').every((group) => {
        const bars = Array.from(group.querySelectorAll('.track')).map((el) =>
          el.getBoundingClientRect(),
        )
        return bars.every(
          (b) =>
            b.width > 0 &&
            Math.abs(b.width - bars[0].width) < 0.5 &&
            Math.abs(b.left - bars[0].left) < 0.5,
        )
      })
    check(
      all('.ytick text').some((el) => el.textContent.includes('B')),
      'Billions use B',
    )
    for (const width of [1920, 1280, 768, 390, 320]) {
      frame.width = width
      await wait(550)
      check(sameTracks(), 'Aligned bar scales ' + width)
      check(
        d.documentElement.scrollWidth <= width,
        'Reflow ' + width + ' px, content ' + d.documentElement.scrollWidth,
      )
    }
    frame.width = 1280
    await wait(400)
    const style = d.createElement('style')
    style.textContent =
      'body,body *:not(svg *):not(.js-plotly-plot *) {font-size:var(--double)!important}'
    for (const el of all('body,body *:not(svg *):not(.js-plotly-plot *)'))
      el.style.setProperty(
        '--double',
        2 * parseFloat(w.getComputedStyle(el).fontSize) + 'px',
      )
    d.head.append(style)
    await wait(400)
    if (d.documentElement.scrollWidth > 1280)
      log(
        'Overflow ' +
          all('body *')
            .filter((el) => el.getBoundingClientRect().right > 1280)
            .slice(0, 10)
            .map((el) => el.tagName + '.' + el.className)
            .join(' '),
      )
    check(
      d.documentElement.scrollWidth <= 1280,
      'Simulated double text, page width ' + d.documentElement.scrollWidth,
    )
    style.remove()
  } catch (e) {
    log('ERROR ' + e.message)
  }
  log('Captured errors ' + JSON.stringify(w.errors).slice(0, 300))
  log('Finished')
}
frame.width = 1280
frame.onload = run
frame.srcdoc = source
