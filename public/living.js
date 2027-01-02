const MARK = (a) =>
  `<path class="${a ? 'lf' : ''}" fill="#0d8466" d="M100 122C40 127 16 88 20 32C76 29 108 66 100 122Z"/><path class="${a ? 'lf lr' : ''}" fill="#2bd3a3" d="M100 122C160 127 184 88 180 32C124 29 92 66 100 122Z"/><path stroke="#17b58a" stroke-width="20" stroke-linecap="round" d="M100 92V184"/>`
function burst(X, Y, n) {
  for (let i = 0; i < n; i++) {
    const e = document.createElement('i'),
      a = Math.random() * 6.28,
      d = 28 + Math.random() * 95
    e.className = 'pq-bit'
    e.style.cssText = `left:${X}px;top:${Y}px;background:${['#17b58a', '#2bd3a3', '#0d8466'][i % 3]}`
    document.body.append(e)
    e.animate(
      [
        { transform: 'none', opacity: 1 },
        {
          transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 90}px) rotate(${d * 4}deg)`,
          opacity: 0,
        },
      ],
      { duration: 900 + Math.random() * 600, easing: 'cubic-bezier(.1,.7,.4,1)' },
    ).onfinish = () => e.remove()
  }
}
const $ = (selector) => document.querySelector(selector)
const area = $('.art'),
  canvas = $('.art canvas'),
  brand = $('.brand')
const service = $('#services'),
  cue = $('.art .controls span')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (x) => Math.min(1, Math.max(0, x))
const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x))
const mix = (a, b, t) => a + (b - a) * t
// The folded P is shared with the favicon. The sprout belongs to the interactive hero.
const mark = '<img class="pq-mark" src="/mark.svg" alt="" width="312" height="368">'
// Share the letter shapes and theme colours across all wordmarks.
const glyphs = [
  ['M0 115V20H39C85 20 85 85 39 85H21V103ZM21 39V67H38C56 67 56 39 38 39Z',0],
  ['M67 77H21Q26 96 50 83L63 94C45 116 0 108 0 73C0 28 71 24 67 77ZM21 64H47C44 50 24 50 21 64Z',79],
  ['M2 104V41H22V51Q29 38 44 40V60Q23 58 23 78V104Z',149],
  ['M68 41V138L47 126V98C29 115 0 103 0 73C0 44 28 30 48 47V41ZM20 73C20 94 48 94 48 73C48 51 20 51 20 73Z',199],
  ['M2 104V41H22V48Q39 30 55 49C70 31 98 37 98 64V104H78V68C78 52 60 53 60 69V104H40V68C40 52 22 53 22 69V104Z',273],
  ['M2 104V42H23V104ZM12 3Q15 17 29 20Q15 23 12 37Q9 23 -5 20Q9 17 12 3Z',377],
  ['M2 104V41H22V48C37 31 66 38 66 66V104H45V69C45 52 23 53 23 70V104Z',408],
  ['M10 41V24L31 12V41H54L45 58H31V78Q31 91 51 85V102Q10 114 10 82V58H0V41Z',479],
]
const outlines = glyphs.map(([d,x],i) =>
  `<g transform="translate(${x})"><g><path class="letter ${i<4?'perq':'mint'}" d="${d}"/></g></g>`
).join('')
const word = '<svg aria-hidden="true" class="pq-word signature" viewBox="-10 -6 560 150">'+outlines+'</svg>'
brand.setAttribute('aria-label', 'Perqmint home')
brand.classList.add('pq-brand')
brand.innerHTML = mark + word
const footer = document.querySelector('footer')
document.body.insertAdjacentHTML(
  'beforeend',
  '<svg aria-hidden="true" class="pq-leaf" viewBox="0 0 200 200">' +
    MARK(true) +
    '</svg>' +
    '<a class="pq-dock" href="#top" aria-label="Perqmint, back to top" inert>' +
    mark +
    word +
    '</a>',
)
const leaf = $('.pq-leaf'),
  dock = $('.pq-dock')
const show = (x, y, size, angle) => {
  leaf.style.transform =
    'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + angle + 'deg) scale(' + size / 100 + ')'
}
let intro, frame, grip, call, pin, stage
let startTime
function request() {
  if (!frame) frame = requestAnimationFrame(update)
}
function attach() {
  stage = 'attached'
  area.dataset.sprout = ''
  cue.textContent = 'Drag to rotate'
  request()
}
canvas.addEventListener('finpoint', (event) => {
  pin = event.detail
  if (!reduced.matches && !intro && !call && stage === 'attached' && scrollY < 45) draw(perch())
})
function perch() {
  const r = canvas.getBoundingClientRect()
  const p = area.classList.contains('rendered') && pin ? pin : { x: 0.46, y: 0.166 }
  const x = r.left + p.x * r.width,
    y = r.top + p.y * r.height
  return {
    x,
    y,
    size: Math.min(96, r.width * 0.19),
    angle: Math.max(-46, Math.min(46, (p.x - 0.43) * 95)),
  }
}
function draw(p) {
  show(p.x, p.y, p.size, p.angle)
}
function endIntro() {
  document.documentElement.classList.remove('pq-opening')
  delete area.dataset.painting
  intro?.panel.remove()
  intro = null
  startLoop()
  if (reduced.matches) {
    leaf.style.display = 'none'
    return
  }
  leaf.style.display = ''
  attach()
}
function begin() {
  if (reduced.matches || intro) return
  window.scrollTo({ top: 0, behavior: 'instant' })
  grip = call = null
  dock.classList.remove('ready')
  dock.inert = true
  leaf.style.display = 'none'
  attach()
  area.dataset.painting = ''
  const panel = document.createElement('div')
  panel.className = 'pq-intro'
  panel.setAttribute('aria-label', 'Perqmint')
  panel.innerHTML = word
  document.documentElement.classList.add('pq-opening')
  document.body.append(panel)
  const logo = panel.querySelector('svg')
  // Reveal the actual vector outlines through staggered groups of square cells.
  // One mask per intro, with no canvas, bitmap or extra network request.
  const bands = Array(24).fill('')
  for (let row = 0; row < 14; row++) {
    for (let col = 0; col < 54; col++) {
      const jitter = (col * 17 + row * 31 + row * col * 7) % 11
      const band = Math.floor(col / 4) + jitter
      bands[band] += `M${col*10} ${row*10}h10.5v10.5h-10.5Z`
    }
  }
  logo.innerHTML = `<defs><mask id="pq-grid" maskUnits="userSpaceOnUse" x="-10" y="-6" width="560" height="150">
    ${bands.map(d => `<path fill="white" stroke="none" opacity="0" d="${d}"/>`).join('')}
    </mask></defs>
    <g class="assembly" mask="url(#pq-grid)">${outlines}</g>
    <g class="pixels" fill="#00ce92" stroke="none">
    ${Array.from({length:36},(_,i)=>`<rect width="${4+i%6}" height="${4+i%6}" rx="1" opacity="0"/>`).join('')}
    </g>`
  intro = { panel, logo, cells: logo.querySelectorAll('mask path'),
    pixels: logo.querySelectorAll('.pixels rect'), assembly: logo.querySelector('.assembly') }
  startTime = 0
  request()
}
function paintIntro(now) {
  if (!startTime) startTime = now
  const t = (now - startTime) / 1000
  const { panel, logo, cells, pixels, assembly } = intro
  if (!intro.built) {
    cells.forEach((cell,i) => cell.setAttribute('opacity', ease((t - i*.026)/.14)))
    pixels.forEach((pixel,i) => {
      const x = 12 + (i * 89) % 510
      const p = clamp((t - x/1200 - (i%4)*.025)/.24)
      const y = 44 + (i*23)%52
      pixel.setAttribute('transform', `translate(${x+46*(1-p)} ${y+(i%2?1:-1)*(90+i%60)*(1-ease(p))})`)
      pixel.setAttribute('opacity', Math.sin(Math.PI*p))
    })
    if (t >= .76) {
      assembly.removeAttribute('mask')
      intro.built = true
    }
  }
  if (t < .8) return
  if (!intro.origin) {
    intro.origin = logo.getBoundingClientRect()
    intro.end = brand.querySelector('.pq-word').getBoundingClientRect()
  }
  const src = intro.origin, end = intro.end
  const u = ease((t - .8) / .55)
  logo.style.transform = `translate(${(end.x-src.x)*u}px,${(end.y-src.y)*u}px) scale(${mix(1,end.width/src.width,u)})`
  panel.style.opacity = 1 - ease((t - .92) / .43)
  if (t >= 1.35) endIntro()
}

function landing() {
  const r = service.querySelector('.kicker').getBoundingClientRect()
  return { x: r.right - 35, y: r.bottom + 2, size: 53, angle: 10 }
}
function follow(now) {
  const top = service.getBoundingClientRect().top
  const at = landing()
  // Leave the footer actions unobstructed, including on short screens.
  if (footer.getBoundingClientRect().top < innerHeight * .72) {
    dock.classList.remove('ready')
    dock.inert = true
    leaf.style.display = 'none'
    stage = 'footer'
    return
  }
  const docked = at.y < 25
  dock.classList.toggle('ready', docked)
  dock.inert = !docked
  if (docked) {
    leaf.style.display = 'none'

    stage = 'dock'
    return
  }
  leaf.style.display = ''
  // Dip behind the viewport edge, then peek out above the service list.
  if (at.y < 86) {
    const q = clamp((86 - at.y) / 61)
    const hide = Math.sin(q * Math.PI)
    show(at.x + hide * 72, at.y + hide * 36, 53 - 20 * q, 10 - 58 * hide)
    return
  }
  if (scrollY < 24 && stage !== 'attached') attach()
  if (stage === 'attached' && scrollY < 45) {
    draw(perch())
    return
  }
  const a = perch()
  const u = ease((scrollY - 38) / Math.max(1, scrollY + top - 92))
  const arc = Math.sin(u * Math.PI)
  show(
    mix(a.x, at.x, u) - arc * innerWidth * 0.12,
    mix(a.y + scrollY, Math.min(at.y, innerHeight * 0.84), u),
    mix(a.size, at.size, u),
    mix(a.angle, 10, u) + arc * 35,
  )
}
function update(now) {
  frame = 0
  if (reduced.matches) return
  if (intro) paintIntro(now)
  else if (call) {
    const q = clamp((now - call.start) / 1260),
      u = ease(q / 0.29) - ease((q - 0.62) / 0.38)
    const a = call.origin
    show(mix(a.x, call.x, u), mix(a.y, call.y, u) - 60 * Math.sin(Math.PI * u), a.size, 360 * ease(q))
    if (q === 1) {
      call = null
      follow(now)
    }
  } else follow(now)
  if (intro || call) request()
}

function interrupt() {
  if (intro) return
  call = grip = null
  request()
}
addEventListener('wheel', interrupt, { passive: true })
addEventListener(
  'pointerdown',
  (e) => {
    if (intro) return
    interrupt()
    if (!area.classList.contains("rendered") && e.target === canvas && e.isPrimary && e.button === 0 && !reduced.matches)
      grip = { x: e.clientX, y: e.clientY, id: e.pointerId, time: e.timeStamp, distance: 0 }
  },
  true,
)
addEventListener(
  'pointermove',
  (e) => {
    if (!grip || e.pointerId !== grip.id) return
    const d = Math.hypot(e.clientX - grip.x, e.clientY - grip.y)
    grip.distance += d
    Object.assign(grip, { x: e.clientX, y: e.clientY, time: e.timeStamp })
    if (grip.distance >= 14) {
        const poster = area.querySelector('.poster')
        poster.getAnimations().forEach((a) => a.cancel())
        poster.animate(
          [
            { rotate: (e.movementX < 0 ? -1 : 1) * Math.min(grip.distance * 0.24, 22) + 'deg' },
            { rotate: '0deg' },
          ],
          { duration: 620, easing: 'ease-out' },
        )
    }
  },
  { passive: true },
)
for (const name of ['pointerup', 'pointercancel']) addEventListener(name, () => (grip = null))
addEventListener(
  'keydown',
  (e) => {
    if (intro && e.key === 'Tab') {
      endIntro()
      brand.focus({ preventScroll: true })
      e.preventDefault()
    } else interrupt()
  },
  true,
)
addEventListener('click', (e) => {
  if (
    reduced.matches ||
    intro ||
    !['attached', 'dock'].includes(stage) ||
    e.composedPath().some((el) => el.matches?.('button,a,canvas,dialog,select,summary,input,textarea,.turnPad,.buildDeck,.art')) ||
    getSelection()?.toString()
  )
    return
  const dockBox = dock.getBoundingClientRect()
  const origin =
    stage === 'dock' ? { x: dockBox.left + 20, y: dockBox.top + 20, size: 48 } : perch()
  if (origin.y > innerHeight) return
  leaf.style.display = ''
  call = { origin, x: e.clientX, y: e.clientY, start: performance.now() }
  burst(call.x, call.y, 9)
  request()
})
addEventListener(
  'scroll',
  () => {
    if (intro) return
    call = null
    request()
  },
  { passive: true },
)
addEventListener('resize', request)
reduced.addEventListener('change', () => {
  if (intro) endIntro()
  interrupt()
  leaf.style.display = reduced.matches ? 'none' : ''
  dock.classList.remove('ready')
  dock.inert = true
  cue.textContent = 'Drag to rotate'
  if (!reduced.matches) attach()
})
brand.addEventListener('click', (e) => {
  if (!scrollY && !reduced.matches && !e.metaKey && !e.ctrlKey) {
    e.preventDefault()
    begin()
  }
})

document.addEventListener('visibilitychange', () => {
  if (document.hidden) interrupt()
})
// Animate in the wordmark's own 560-unit coordinate system. Both logo
// positions share one clock, so the scene continues as the page scrolls.
function makeCast(root) {
  const svg = root.querySelector('.pq-word')
  const letters = [...svg.children]
  const paths = letters.map((el) => el.querySelector('path'))
  const eyes = [-22, 22]
    .map(
      (x) => `<g transform="translate(${x} 0)">
    <ellipse rx="23" ry="28" fill="white" stroke="#06382f" stroke-width="5"/>
    <g class="gaze"><ellipse rx="11" ry="15" fill="#062f2d"/><circle cx="-3" cy="-6" r="4" fill="white"/></g>
    </g>`,
    )
    .join('')
  // Split the star from the stem only in the animated copies of the wordmark.
  const [stem, starPath] = glyphs[5][0].split('ZM')
  paths[5].setAttribute('d', stem + 'Z')
  paths[5].insertAdjacentHTML('afterend', `<path class="letter mint star" d="M${starPath}"/>`)
  svg.insertAdjacentHTML(
    'beforeend',
    `
    <g class="kick" stroke-width="16">
      <path class="leg"/><path class="shoe" stroke-width="24"/>
    </g>
    <g class="impact" stroke="#ffaf1d" stroke-width="9"><path d="M0 -16L-7 -34 M12 -10L25 -22 M15 4L35 9"/></g>
    <g class="eyes" stroke="none">${eyes}</g>
    <g class="repair" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path class="trace" d="M233 39V16L260 -11H358L389 20" stroke="currentColor" stroke-width="6" pathLength="1" stroke-dasharray="1 1"/>
      <path class="scan" stroke="#00cb98" stroke-width="9" d="M0 -9V46"/>
      <g class="packets" fill="currentColor" stroke="none"><circle r="9"/><circle r="9"/><circle r="9"/></g>
      <g class="bits" fill="#00d995" stroke="none">${Array.from({length:8},()=>'<rect x="-6" y="-6" width="12" height="12" rx="2"/>').join('')}</g>
      <g class="ok" stroke="none"><circle r="32" fill="#00d995"/><path d="M-16 0L-5 11L17 -12" stroke="#052a22" stroke-width="10"/></g>
    </g>`,
  )
  const part = (name) => svg.querySelector('.' + name)
  const kick = part('kick'),
    leg = part('leg'),
    shoe = part('shoe'),
    impact = part('impact')
  const face = part('eyes'),
    gaze = face.querySelectorAll('.gaze')
  const star = part('star'), repair = part('repair'), trace = part('trace')
  const scan = part('scan'), ok = part('ok')
  const packets = [...part('packets').children], bits = [...part('bits').children]
  const move = (el, x, y, angle = 0, sx = 1, sy = sx) =>
    el.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${sx} ${sy})`)
  const pulse = (t, start, duration) => Math.sin(Math.PI * clamp((t - start) / duration))
  const ramp = (t, start, duration) => ease((t - start) / duration)
  const travelling = root === dock
  let span = 0
  if (travelling) {
    const measure = () => { span = Math.max(0, document.documentElement.clientWidth - dock.offsetWidth - 24) }
    measure()
    // The intro temporarily hides the scrollbar. Remeasure the available
    // track when it returns, even if the window itself was not resized.
    const trackObserver = new ResizeObserver(measure)
    trackObserver.observe(dock)
    trackObserver.observe(document.documentElement)
    addEventListener('resize', measure)
    dock.insertAdjacentHTML('beforeend', '<span class="trail" aria-hidden="true" style="position:absolute;pointer-events:none;width:46px;height:2px;background:linear-gradient(90deg,transparent,#00d995);box-shadow:8px 6px 0 #00cb9455,14px -6px 0 #00cb9488;opacity:0"></span>')
  }
  const trail = travelling && dock.querySelector('.trail')
  function render(seconds) {
    const still = reduced.matches
    const t = still ? 0 : seconds % 12
    const round = Math.floor(seconds / 12)
    const u = (a, d) => ramp(t, a, d)
    const bump = (a, d) => pulse(t, a, d)
    // The dock sets off after the kick. The letters follow like coupled cars.
    const direction = !travelling || round % 2 ? 1 : -1
    const fromRight = direction < 0
    const kicker = fromRight ? 4 : 3
    const receiver = fromRight ? 3 : 4
    const trip = u(3.64, 2.42)
    const rolling = travelling ? u(3.48,.32) - u(5.91,.45) : 0
    if (travelling) {
      const progress = direction === 1 ? 1-trip : trip
      const distance = progress * span
      const bounce = rolling * Math.sin(trip * Math.PI * 8)
      dock.style.transform = `translate3d(${-distance}px,${rolling * 4 + bounce * 1.8}px,0) rotate(${direction * bounce * .8}deg)`
      trail.style.left = fromRight ? '100%' : '-46px'
      trail.style.transform = 'scaleX(' + direction + ')'
      trail.style.opacity = Math.sin(Math.PI * trip)
    }
    // Send the reaction through the letters on the receiving side.
    const wind = bump(1.45, 0.71),
      snap = u(1.95, 0.19) - u(2.23, 0.38)
    const surprised = u(2.14, 0.18) - u(4.56, 0.23)
    const diagnose = u(6.95,.24) - u(8.59,.21)
    letters.forEach((g, i) => {
      const origin = i === 4 ? 48 : 28
      const hop = bump(0.08 + i * 0.115, 0.56) + bump(10.38 + (7 - i) * 0.109, 0.57)
      const offset = direction * (i - receiver)
      const recoil = offset >= 0 ? bump(2.1 + offset * 0.112, 0.52) : 0
      const wobble = bump(4.97 + i * 0.09, 1.65) * Math.sin(t * 10 + i)
      const shove = i === kicker ? wind : 0
      const bounce = i === receiver ? surprised : 0
      const train = rolling * Math.sin(trip * Math.PI * 8 - direction * i * .72)
      const glitch = i === 5 ? bump(6.55,.51) * Math.sin(t*35) * 10 : 0
      const dx = glitch + direction * (recoil * 10 - shove * 9) + train * 4
      const dy = hop * -31 - recoil * 24 - bounce * 5 + wobble * 10 + train * 13
      const tilt = hop * (i % 2 ? 10 : -10) + direction * (recoil * 12 - shove * 14) + wobble * 7 + train * 6
      g.setAttribute(
        'transform',
        `translate(${glyphs[i][1] + origin + dx} ${100 + dy}) rotate(${tilt}) scale(${1 - 0.07 * hop} ${1 + 0.13 * hop + 0.14 * bounce}) translate(${-origin} -100)`,
      )
    })
    const foot = u(1.49, 0.24) - u(2.48, 0.22)
    kick.style.opacity = foot
    // Mirror the leg around the gap. Only q has a descender to retract.
    if (!fromRight && foot > 0) {
      paths[3].setAttribute('d', glyphs[3][0].replace('V138L47 126', 'V' + (138 - 37 * foot) + 'L47 ' + (126 - 27 * foot)))
    } else paths[3].setAttribute('d', glyphs[3][0])
    if (foot > 0) {
      kick.style.stroke = fromRight ? (document.documentElement.classList.contains('night') ? '#00d995' : '#006749') : ''
      kick.setAttribute('transform', fromRight ? 'translate(542 0) scale(-1 1)' : '')
      const x = 264 - 35 * wind + 25 * snap,
        y = 137 - 12 * wind - 36 * snap
      leg.setAttribute('d', `M${262 - wind * 9} 100 Q${257 + 15 * snap} ${125 + 12 * wind} ${x} ${y}`)
      shoe.setAttribute('d', `M${x} ${y}l${14 * foot} ${-6 * snap}`)
    }
    const flash = bump(2.1, 0.34)
    move(impact, 271 + direction * 20, 99, direction * 12, direction * flash, flash)
    // Look back at the kicker, glance away, double-take, then lead the trip.
    const blink = bump(2.68, 0.13) + bump(3.29, 0.13) + bump(4.44, 0.12)
    const gazeX = direction * (-9 * u(2.33, 0.12) + 18 * u(2.74, 0.14)
      - 18 * u(3.06, 0.12) + 18 * u(3.37, 0.14))
    const shock = bump(2.12, 0.52)
    const ride = rolling * Math.sin(trip * Math.PI * 8 - direction * receiver * .72)
    move(
      face,
      (fromRight ? 233 : 322) + direction * shock * 9 + ride * 4,
      -1 - 24 * shock + ride * 13,
      direction * shock * 9 + ride * 6,
      surprised * 1.05,
      surprised * (1 - 0.94 * blink),
    )
    gaze.forEach((p) => move(p, gazeX, 2 - shock * 7))

    // A fault breaks the star into pixels. Q scans it and sends a repair.
    const scatter = u(6.55,.45) - u(8.45,.64)
    const fixed = u(9.03,.19) - u(9.91,.26)
    star.style.opacity = (1 - u(6.55,.16) + u(8.95,.16)) * (1-fixed)
    repair.style.opacity = t >= 6.55 && t < 10.2 ? 1 : 0
    if (t < 6.55 || t >= 10.2) return
    move(face,233,-2,0,diagnose,.88*diagnose)
    gaze.forEach(p => move(p,9,-3))
    const progress = u(7.1,.66)
    move(scan, 233+178*progress, 0, 0, bump(7.1,.66))
    trace.setAttribute('stroke-dashoffset',1-progress)
    trace.style.opacity = .48 * (1-u(8.62,.36))
    packets.forEach((packet,i) => {
      const p = clamp((t-7.58-i*.24)/.76)
      const point = trace.getPointAtLength(p*trace.getTotalLength())
      move(packet,point.x,point.y,0,Math.sin(Math.PI*p))
    })
    bits.forEach((bit,i) => {
      const a = i*Math.PI/4 + scatter*.75
      const r = (i%2 ? 43 : 55)*scatter
      move(bit,389+r*Math.cos(a),20+r*.68*Math.sin(a),90*scatter,Math.min(1,scatter*4))
    })
    move(ok,389,12,0,fixed)
  }
  render(0)
  return render
}

const players = new Map([
  [brand, makeCast(brand)],
  [dock, makeCast(dock)],
])
let tickId,
  prevTime,
  elapsed = 0, dockTime = 0, previousTarget = null
function tick(now) {
  tickId = 0
  if (document.hidden || reduced.matches || intro || document.querySelector("dialog[open]")) {
    prevTime = 0
    return
  }
  const target = dock.classList.contains('ready') ? dock : scrollY < brand.offsetHeight + 40 ? brand : null
  if (!target) {
    prevTime = 0
    return
  }
  if (!prevTime || now - prevTime >= 31) {
    const dt = prevTime && previousTarget === target ? Math.min(150, now - prevTime) / 1000 : 0
    previousTarget = target
    if (target === dock) dockTime += dt
    else elapsed += dt
    prevTime = now
    players.get(target)(target === dock ? dockTime : elapsed)
  }
  tickId = requestAnimationFrame(tick)
}
function startLoop() {
  if (!tickId) tickId = requestAnimationFrame(tick)
}
addEventListener('scroll', startLoop, { passive: true })
document.addEventListener('visibilitychange', startLoop)
document.querySelector('dialog').addEventListener('close', startLoop)
reduced.addEventListener('change', () => {
  if (reduced.matches) players.forEach((render) => render(0))
  else startLoop()
})
startLoop()
const pending = document.documentElement.classList.contains('pq-pending')
document.documentElement.classList.remove('pq-pending')
if (pending && (!location.hash || location.hash === '#top') && !scrollY && !reduced.matches) begin()
else endIntro()


