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
const L = [
  ['M10 42V138M10 56C25 36 58 40 58 70S25 104 10 86', 0],
  ['M12 70H56C56 32 8 32 10 70C10 103 42 108 56 90', 76],
  ['M12 100V42M12 62C18 44 32 38 46 44', 152],
  ['M56 42V138M56 56C41 36 8 40 8 70S41 104 56 86', 206],
  ['M8 100V42M8 58C18 36 42 36 42 60V100M42 58C52 36 76 36 76 60V100', 284],
  ['M12 42V100M12 17V19', 378],
  ['M10 100V42M10 60C22 36 54 36 54 62V100', 412],
  ['M18 18V82C18 98 30 104 44 96M4 44H40', 486],
]
const C1 = ['#ff5a5f', '#ff9f1c', '#8b5cf6', '#2f7bff', '#ff4fa3', '#f4b400', '#00a8c6', '#e8590c'],
  C2 = [...C1.slice(3), ...C1.slice(0, 3)]
function dance(els, n) {
  els.forEach((e, i) =>
    e.animate(
      [
        { transform: 'none' },
        { transform: 'translateY(-28px) rotate(-14deg) scale(.9,1.15)' },
        { transform: 'translateY(0) scale(1.18,.8)' },
        { transform: 'translateY(-14px) rotate(12deg)' },
        { transform: 'none' },
      ],
      { duration: 800, delay: i * 90, iterations: n, easing: 'ease-in-out' },
    ),
  )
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
const mark = '<svg class="pq-mark" viewBox="0 0 200 200">' + MARK(false) + '</svg>'
const word =
  '<svg class="pq-word" viewBox="-10 0 560 160">' +
  L.map(
    ([d, x]) => '<g transform="translate(' + x + ')"><g><path d="' + d + '" pathLength="1"/></g></g>',
  ).join('') +
  '</svg>'
brand.setAttribute('aria-label', 'Perqmint home')
brand.classList.add('pq-brand')
brand.innerHTML = mark + word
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
let intro, frame, flight, grip, call, pin, stage
let startTime, last, position, peek
function request() {
  if (!frame) frame = requestAnimationFrame(update)
}
function attach() {
  stage = 'attached'
  area.dataset.sprout = ''
  cue.textContent = 'Drag to release the sprout'
  request()
}
canvas.addEventListener('finpoint', (event) => {
  pin = event.detail
  if (!intro && !flight && !call && stage === 'attached' && scrollY < 45) draw(perch())
})
function perch() {
  const r = canvas.getBoundingClientRect()
  const p = area.classList.contains('rendered') && pin ? pin : { x: 0.46, y: 0.166 }
  const x = r.left + p.x * r.width,
    y = r.top + p.y * r.height
  return (position = {
    x,
    y,
    size: Math.min(96, r.width * 0.19),
    angle: Math.max(-46, Math.min(46, (p.x - 0.43) * 95)),
  })
}
function draw(p) {
  show(p.x, p.y, p.size, p.angle)
}
function endIntro() {
  delete area.dataset.painting
  intro?.panel.remove()
  intro = null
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
  flight = grip = call = peek = null
  dock.classList.remove('ready')
  dock.inert = true
  leaf.style.display = ''
  attach()
  area.dataset.painting = ''
  const panel = document.createElement('div')
  panel.className = 'pq-intro'
  panel.setAttribute('aria-label', 'Perqmint')
  panel.innerHTML = '<button class="pq-skip">Skip intro</button>' + word
  document.body.append(panel)
  const logo = panel.querySelector('svg')
  const paths = [...logo.querySelectorAll('path')]
  paths.forEach((p, i) => {
    p.style.stroke = C1[i]
    p.style.strokeDasharray = '1 3'
    p.style.strokeDashoffset = 1
    p.style.opacity = 0
  })
  logo.insertAdjacentHTML(
    'afterbegin',
    '<filter id="pq-brush" x="-15%" y="-30%" width="130%" height="160%"><feTurbulence baseFrequency=".03 .25" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="8"/></filter>',
  )
  logo.style.filter = 'url(#pq-brush)'
  const skip = panel.querySelector('button')
  skip.onclick = endIntro
  skip.focus({ preventScroll: true })
  intro = { panel, logo, paths }
  startTime = 0
  request()
}
function paintIntro(now) {
  if (!startTime) startTime = now
  const t = (now - startTime) / 1000
  const { panel, logo, paths } = intro
  const W = innerWidth,
    H = innerHeight,
    size = Math.min(140, W * 0.31, H * 0.23)
  const y = H * 0.47,
    cx = W / 2,
    brush = Math.min(82, W * 0.16)
  if (t < 0.69) {
    show(cx, mix(-10, y, (t / 0.69) ** 2), 38, 18 * Math.sin(t * 6))
    return
  }
  if (!intro.sprouted) {
    intro.sprouted = true
    burst(cx, y, 20)
  }
  const rect = logo.getBoundingClientRect()
  if (t < 1.52) {
    const u = (t - 0.69) / 0.83,
      a = ease(u)
    show(
      mix(cx, rect.left + rect.width * 0.036, a) + Math.sin(u * Math.PI) * rect.width * 0.31,
      mix(y, rect.top + rect.height * 0.26, a) - Math.sin(u * Math.PI) * size * 0.87,
      mix(38, brush, a) + size * 0.55 * Math.sin(u * Math.PI),
      Math.sin(u * 6) * 22 + u * 22,
    )
    return
  }
  const n = (t - 1.52) / 0.275
  paths.forEach((p, j) => {
    const q = clamp(n - j)
    p.style.strokeDashoffset = 1 - q
    p.style.opacity = q > 0 ? 1 : 0
  })
  if (n < paths.length) {
    const p = paths[Math.floor(n)]
    const tip = p.getPointAtLength((n % 1) * p.getTotalLength()).matrixTransform(p.getScreenCTM())
    show(tip.x, tip.y, brush, 22)
    intro.tip = tip
    return
  }
  if (!intro.danced) {
    intro.danced = true
    logo.style.filter = ''
    dance(
      paths.map((p) => p.parentNode),
      1,
    )
    paths.forEach((p, i) => (p.style.stroke = C2[i]))
  }
  if (t > 4.09 && !intro.mint) {
    intro.mint = true
    paths.forEach((p, i) => {
      p.style.transitionDelay = i * 34 + 'ms'
      p.style.stroke = '#17b58a'
    })
    burst(cx, H * 0.41, 24)
  }
  if (t > 4.68) delete area.dataset.painting
  if (!intro.origin) intro.origin = rect
  const src = intro.origin,
    end = brand.querySelector('.pq-word').getBoundingClientRect()
  const u = ease((t - 4.83) / 0.84)
  logo.style.transform =
    'translate(' +
    (end.x - src.x) * u +
    'px,' +
    (end.y - src.y) * u +
    'px) scale(' +
    mix(1, end.width / src.width, u) +
    ')'
  panel.style.opacity = 1 - ease((t - 4.95) / 0.73)
  const v = ease((t - 3.72) / 0.64),
    w = ease((t - 4.72) / 1.04)
  const to = perch()
  show(
    mix(mix(intro.tip?.x ?? cx, cx, v), to.x, w) + Math.sin(w * Math.PI) * W * 0.1,
    mix(mix(intro.tip?.y ?? y, src.top - 6, v), to.y, w) - Math.sin(w * Math.PI) * H * 0.09,
    mix(mix(brush, size, v), to.size, w),
    22 * (1 - v) + 360 * ease((t - 4.04) / 0.74) + to.angle * w,
  )
  if (t >= 5.76) endIntro()
}

function drop(speed) {
  if (stage !== 'attached' || intro || reduced.matches) return
  const origin = position || perch()
  flight = { origin, progress: 0, from: scrollY, boost: speed }
  stage = 'dropping'
  delete area.dataset.sprout
  cue.textContent = 'Drag to rotate'
  last = performance.now()
  burst(origin.x, origin.y, 9)
  request()
}
function landing() {
  const r = service.querySelector('.kicker').getBoundingClientRect()
  return { x: r.right - 35, y: r.bottom + 2, size: 53, angle: 10 }
}
function fall(now) {
  const f = flight
  const dt = Math.max(0, Math.min(1000, now - last))
  last = now
  f.progress = clamp(f.progress + (dt + f.boost * 470 * (1 - Math.exp(-dt / 470))) / 4500)
  f.boost *= Math.exp(-dt / 470)
  const q = f.progress,
    u = ease((q - 0.19) / 0.81)
  const target = service.getBoundingClientRect().top + scrollY - 54
  if (target > f.from) window.scrollTo({ top: mix(f.from, target, u), behavior: 'instant' })
  const a = f.origin,
    b = landing(),
    side = a.x > innerWidth / 2 ? -1 : 1
  const sweep = Math.sin(Math.PI * q)
  const x = mix(a.x, b.x, ease(q)) + side * sweep * innerWidth * (0.14 + 0.055 * Math.sin(q * 12))
  const y = mix(a.y, Math.min(innerHeight * 0.81, a.y + 110), ease(q / 0.36))
  show(
    x,
    mix(y, Math.min(innerHeight * 0.82, b.y), ease((q - 0.32) / 0.68)),
    mix(a.size, b.size, ease(q)),
    mix(a.angle, b.angle, q) + sweep * (45 * Math.sin(q * 11) + 20),
  )
  if (q === 1) {
    flight = null
    stage = 'landed'
    burst(b.x, b.y, 10)
    peek = now
  }
}
function follow(now) {
  const top = service.getBoundingClientRect().top
  const at = landing()
  if (peek) {
    const t = (now - peek) / 1000
    if (t < 2.5 && Math.abs(top - 54) < 4) {
      // A quick peek around the edge once the first service is in view.
      const out = ease((t - 0.45) / 0.58) - ease((t - 1.65) / 0.85)
      const lean = Math.sin(Math.PI * clamp((t - 1.07) / 0.56))
      show(mix(at.x, innerWidth + 42, out) - lean * 36, at.y + 12 * out, 53, 10 - out * 45 - lean * 20)
      request()
      return
    }
    peek = 0
  }
  const docked = at.y < 25
  dock.classList.toggle('ready', docked)
  dock.inert = !docked
  if (docked) {
    leaf.style.display = 'none'
    if (stage !== 'dock') dance([...dock.querySelectorAll('g g')], 1)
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
  else if (flight) fall(now)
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
  if (intro || flight || call) request()
}

// Only intentional movement starts the journey. A new gesture returns control.
function interrupt() {
  if (intro) endIntro()
  if (flight) {
    flight = null
    stage = 'landed'
  }
  call = grip = peek = null
  request()
}
addEventListener('wheel', interrupt, { passive: true })
addEventListener(
  'pointerdown',
  (e) => {
    if (intro && e.target.closest('.pq-skip')) return
    if (e.target !== canvas || !flight) interrupt()
    if (e.target === canvas && e.isPrimary && e.button === 0 && !reduced.matches)
      grip = { x: e.clientX, y: e.clientY, id: e.pointerId, time: e.timeStamp, distance: 0 }
  },
  true,
)
addEventListener(
  'pointermove',
  (e) => {
    if (!grip || e.pointerId !== grip.id) return
    const d = Math.hypot(e.clientX - grip.x, e.clientY - grip.y)
    const velocity = clamp(d / Math.max(10, e.timeStamp - grip.time) / 1.5) * 3.6
    grip.distance += d
    Object.assign(grip, { x: e.clientX, y: e.clientY, time: e.timeStamp })
    if (grip.distance >= 14) {
      if (!area.classList.contains('rendered')) {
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
      if (flight) flight.boost = velocity
      else drop(velocity)
    }
  },
  { passive: true },
)
for (const name of ['pointerup', 'pointercancel']) addEventListener(name, () => (grip = null))
addEventListener(
  'keydown',
  (e) => {
    if (e.target === canvas && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      if (flight) flight.boost = 2
      else drop(1)
    } else if (intro && e.key === 'Tab') {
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
    flight ||
    !['attached', 'landed', 'dock'].includes(stage) ||
    e.composedPath().some(el => el.matches?.('button,a,canvas,dialog,select,summary,input,textarea')) ||
    getSelection()?.toString()
  )
    return
  const origin =
    stage === 'dock' ? { x: innerWidth - 116, y: 38, size: 48 } : stage === 'landed' ? landing() : perch()
  if (origin.y > innerHeight) return
  leaf.style.display = ''
  call = { origin, x: e.clientX, y: e.clientY, start: performance.now() }
  burst(call.x, call.y, 9)
  request()
})
addEventListener(
  'scroll',
  () => {
    if (intro && scrollY > 5) endIntro()
    if (!flight) call = null
    request()
  },
  { passive: true },
)
addEventListener('resize', request)
reduced.addEventListener('change', () => {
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
$('#replant').hidden = false
$('#replant').onclick = begin
document.addEventListener('visibilitychange', () => {
  if (document.hidden) interrupt()
})
let seen = false
try {
  seen = sessionStorage.getItem('pq-seed') === '1'
  sessionStorage.setItem('pq-seed', '1')
} catch {}
if (!location.hash && !scrollY && !seen && !reduced.matches) begin()
else endIntro()
