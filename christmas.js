(() => {
// Each line follows the same order as the English script. / marks a verse break.
const scripts = {
  en: `English|Language|Skip to greeting|Follow the star|Pause|Continue|Experience again|Share this greeting|Link copied|Close|Music|Mary and Joseph watching over the newborn Jesus|Glory to God in the highest, and on earth peace. — Luke 2:14
Bethlehem|Shepherds kept watch over their flocks by night.|Luke 2:8
Merry Christmas|Glory to God in the highest,/and on earth peace.|Luke 2:14`,
  es: `Español|Idioma|Ir al saludo|Sigue la estrella|Pausar|Continuar|Volver a empezar|Compartir este saludo|Enlace copiado|Cerrar|Música|María y José contemplan a Jesús recién nacido|Gloria a Dios en las alturas y paz en la tierra. — Lucas 2:14
Belén|De noche, unos pastores cuidaban sus rebaños.|Lucas 2:8
Feliz Navidad|Gloria a Dios en las alturas/y paz en la tierra.|Lucas 2:14`,
  pt: `Português|Idioma|Ir à mensagem|Siga a estrela|Pausar|Continuar|Ver novamente|Compartilhar mensagem|Link copiado|Fechar|Música|Maria e José contemplam Jesus recém-nascido|Glória a Deus nas alturas e paz na terra. — Lucas 2:14
Belém|À noite, alguns pastores vigiavam seus rebanhos.|Lucas 2:8
Feliz Natal|Glória a Deus nas alturas/e paz na terra.|Lucas 2:14`,
  fr: `Français|Langue|Voir les vœux|Suivez l’étoile|Pause|Continuer|Revoir|Partager ces vœux|Lien copié|Fermer|Musique|Marie et Joseph contemplent Jésus nouveau-né|Gloire à Dieu au plus haut des cieux et paix sur la terre. — Luc 2, 14
Bethléem|Des bergers veillaient la nuit sur leurs troupeaux.|Luc 2, 8
Joyeux Noël|Gloire à Dieu au plus haut des cieux/et paix sur la terre.|Luc 2, 14`,
  it: `Italiano|Lingua|Vai agli auguri|Segui la stella|Pausa|Continua|Rivedi|Condividi gli auguri|Link copiato|Chiudi|Musica|Maria e Giuseppe contemplano Gesù appena nato|Gloria a Dio nell’alto dei cieli e pace sulla terra. — Luca 2,14
Betlemme|Di notte alcuni pastori vegliavano sulle loro greggi.|Luca 2,8
Buon Natale|Gloria a Dio nell’alto dei cieli/e pace sulla terra.|Luca 2,14`,
  de: `Deutsch|Sprache|Zum Gruß|Folge dem Stern|Pause|Weiter|Noch einmal|Gruß teilen|Link kopiert|Schließen|Musik|Maria und Josef betrachten das neugeborene Jesuskind|Ehre sei Gott in der Höhe und Friede auf Erden. — Lukas 2,14
Bethlehem|Hirten wachten in der Nacht bei ihren Herden.|Lukas 2,8
Frohe Weihnachten|Ehre sei Gott in der Höhe/und Friede auf Erden.|Lukas 2,14`,
  qu: `Runasimi|Simi|Napayman riy|Quyllurta qatiy|Sayachiy|Qatiy|Yapamanta qaway|Napayta rakiy|T’inkina iskaychasqa|Wichq’ay|Takiy|Maríawan Joséwan musuq paqarisqa Jesusta qhawanku|Hanaq pachapi Dios yupaychasqa kachun, kay pachapitaq hawka kay kachun. — Lucas 2:14
Belén|Tutapi michiqkuna ovejankuta qhawaqku.|Lucas 2:8
Kusisqa Navidad|Hanaq pachapi Dios yupaychasqa kachun,/kay pachapitaq hawka kay kachun.|Lucas 2:14`,
}
const messages = Object.fromEntries(
  Object.entries(scripts).map(([code, script]) => {
    const [ui, intro, card] = script
      .split('\n')
      .map((line) => line.split('|'))
    return [
      code,
      {
        ui,
        intro,
        card,
      },
    ]
  }),
)
const verse =
  'For unto you is born this day/in the city of David a Saviour,/which is Christ the Lord.'

const letters = {
  en: [
    'The Light of Bethlehem — A Christmas message for you',
    'A letter for you',
    "The shepherds went to Bethlehem and found Mary and Joseph, and the child lying in the manger. They returned praising God for all they had seen and heard.",
    "This Christmas, may the peace of Christ guide our words and our actions.",
    'Luke 2:11 — KJV',
    verse,
  ],
  es: [
    'La luz de Belén — Un mensaje de Navidad para ti',
    'Una carta para ti',
    "Los pastores fueron a Belén y encontraron a María, a José y al niño acostado en el pesebre. Volvieron alabando a Dios por lo que habían visto y oído.",
    "Que esta Navidad la paz de Cristo guíe nuestras palabras y nuestras acciones.",
    'Lucas 2:11',
    'Hoy, en la ciudad de David,/les ha nacido un Salvador,/que es Cristo el Señor.',
  ],
  pt: [
    'A luz de Belém — Uma mensagem de Natal para você',
    'Uma carta para você',
    "Os pastores foram a Belém e encontraram Maria, José e o menino deitado na manjedoura. Voltaram louvando a Deus por tudo o que tinham visto e ouvido.",
    "Que neste Natal a paz de Cristo guie nossas palavras e ações.",
    'Lucas 2:11',
    'Hoje, na cidade de Davi,/nasceu para vocês um Salvador,/que é Cristo, o Senhor.',
  ],
  fr: [
    'La lumière de Bethléem — Un message de Noël pour vous',
    'Une lettre pour vous',
    "Les bergers sont allés à Bethléem. Ils ont trouvé Marie, Joseph et l’enfant couché dans la mangeoire. Ils sont repartis en louant Dieu pour tout ce qu’ils avaient vu et entendu.",
    "En ce jour de Noël, que la paix du Christ guide nos paroles et nos actes.",
    'Luc 2, 11',
    'Aujourd’hui, dans la ville de David,/un Sauveur vous est né./C’est le Christ, le Seigneur.',
  ],
  it: [
    'La luce di Betlemme — Un messaggio di Natale per te',
    'Una lettera per te',
    "I pastori andarono a Betlemme e trovarono Maria, Giuseppe e il bambino adagiato nella mangiatoia. Tornarono lodando Dio per tutto ciò che avevano visto e udito.",
    "In questo Natale, la pace di Cristo guidi le nostre parole e le nostre azioni.",
    'Luca 2,11',
    'Oggi, nella città di Davide,/è nato per voi un Salvatore,/che è Cristo, il Signore.',
  ],
  de: [
    'Das Licht von Bethlehem — Ein Weihnachtsgruß für dich',
    'Ein Brief für dich',
    "Die Hirten gingen nach Bethlehem. Dort fanden sie Maria und Josef und das Kind in der Krippe. Sie kehrten zurück und lobten Gott für alles, was sie gesehen und gehört hatten.",
    "Möge der Friede Christi zu Weihnachten unsere Worte und unser Handeln leiten.",
    'Lukas 2,11',
    'Heute ist euch in der Stadt Davids/der Retter geboren./Er ist Christus, der Herr.',
  ],
  qu: [
    'Belenpa k’anchaynin — Qanpaq Navidad willay',
    'Qanpaq huk qillqa',
    "Michiqkunaqa Belén llaqtaman rispanku Maríata, Joseta, hinallataq uywakunaq mikhunanpi sirisqa wawata tarirqanku. Rikusqankumanta uyarisqankumantawan Diosta yupaychaspa kutirqanku.",
    "Kay Navidadpi Cristoq hawka kaynin rimasqanchikta ruwasqanchiktawan pusachun.",
    'Lucas 2:11',
    'Kunanmi Davidpa llaqtanpi/qankunapaq huk Qispichiq paqarimun./Paymi Cristo Señor.',
  ],
}

const clamp = (x) => Math.min(1, Math.max(0, x))
function sky(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  let width,
    height,
    points,
    edges,
    count,
    limit,
    last = 0,
    slow = 0
  const rand = Math.random
  function resize() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    const dpr = Math.min(devicePixelRatio, 1.6)
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)
    count = navigator.hardwareConcurrency <= 4 ? 320 : width < 800 ? 760 : 1850
    limit = count
    points = new Float32Array(count * 6)
    for (let i = 0; i < count; i++) {
      const z = 0.8 + rand() * 1.8,
        x = rand() - 0.5,
        y = i % 4 ? rand() - 0.5 : (rand() - 0.5) * 0.36 - x * 0.55
      points.set([x * z, y * z, z, rand(), 0, 0], 6 * i)
    }
    // Sparse clusters in world space, at most three neighbours per star.
    edges = []
    const degree = new Uint8Array(115)
    for (let i = 0; i < 115; i++) {
      const near = []
      for (let j = i + 1; j < 115; j++) {
        const d = Math.hypot(
          ...[0, 1, 2].map(
            (k) =>
              (points[i * 6 + k] - points[j * 6 + k]) * (k === 2 ? 0.24 : 1),
          ),
        )
        if (d < 0.225) near.push([j, d])
      }
      for (const [j, d] of near.sort((a, b) => a[1] - b[1]).slice(0, 2)) {
        if (degree[i] >= 3 || degree[j] >= 3) continue
        degree[i]++
        degree[j]++
        edges.push([6 * i, 6 * j, 1 - d / 0.25, rand() * .95])
      }
    }
  }
  new ResizeObserver(resize).observe(canvas)
  resize()
  return (now, scene, elapsed, reduced) => {
    if (now - last < (reduced ? 150 : scene >= 3 ? 32 : 15)) return
    if (
      now - last > 38 &&
      now - last < 120 &&
      !reduced &&
      scene < 3 &&
      ++slow > 35
    ) {
      limit = Math.max(220, Math.floor(limit * 0.7))
      slow = 0
    }
    last = now
    const t = reduced ? 0 : now / 1000,
      p = points
    ctx.clearRect(0, 0, width, height)
    const zoom =
      scene === 1 && !reduced ? 0.24 * (1 - Math.exp(-elapsed / 3)) : 0
    const gather =
      scene === 1 && !reduced ? clamp((elapsed - 2.4) / 1.3) ** 2 : 0
    for (let i = 0; i < (scene >= 3 ? 85 : limit) * 6; i += 6) {
      const z = p[i + 2],
        s = p[i + 3],
        dust = scene >= 3
      const pull = i % 18 === 0 && i < 690 ? gather : 0
      const x = (p[i + 4] =
        width *
        (0.5 +
          ((p[i] + 0.012 * Math.sin(t * 0.19 + z)) / (z - zoom)) * (1 - pull)))
      const y = (p[i + 5] = dust
        ? height * ((s + 1 - (((t * 0.008) / z) % 1)) % 1)
        : height *
          (0.5 +
            ((p[i + 1] + 0.008 * Math.cos(t * 0.14 + s)) / (z - zoom)) *
              (1 - pull) -
            0.28 * pull))
      const r = dust ? 0.5 + s * 1.25 : (0.45 + s ** 4 * 1.7) / Math.sqrt(z)
      ctx.fillStyle =
        dust || i < 690 ? '#ffe1a1' : s > 0.55 ? '#d9edff' : '#fff1ce'
      ctx.globalAlpha =
        (0.45 + 0.25 * Math.sin(t * z + i)) *
        (scene === 2 ? clamp(1.8 - (y / height) * 3) : dust ? 0.62 : 0.96)
      ctx.fillRect(x, y, r, r)
    }
    if (scene !== 1) return
    ctx.strokeStyle = '#ffda91'
    ctx.lineWidth = 0.85
    for (const [a, b, weight, delay] of edges) {
      const phase = elapsed - delay,
        progress = clamp(phase / 1.8)
      if (!progress) continue
      const x = p[a + 4],
        y = p[a + 5],
        dx = p[b + 4] - x,
        dy = p[b + 5] - y
      ctx.globalAlpha = weight * 0.68 * clamp((3.8 - elapsed) / 2)
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + dx * progress, y + dy * progress)
      ctx.stroke()
      const u = (phase % 4) / 1.8
      if (!reduced && u < 1) {
        ctx.globalAlpha *= 1.6
        ctx.fillRect(x + dx * u, y + dy * u, 2, 2)
      }
    }
  }
}

function prepareAudio(button) {
  if (!button.dataset.src) return () => {}
  const player = new Audio()
  let wanted = false,
    frame
  try {
    wanted = sessionStorage.music === 'yes'
  } catch {}
  player.oncanplay = () => {
    button.hidden = false
  }
  player.onerror = () => {
    button.hidden = true
  }
  player.src = button.dataset.src
  player.loop = true
  player.volume = 0
  function sync(paused) {
    cancelAnimationFrame(frame)
    button.setAttribute('aria-pressed', String(wanted))
    document.querySelector('#mute').style.display = wanted ? 'none' : ''
    if (document.hidden) {
      player.pause()
      return
    }
    const target = wanted && !paused ? 0.32 : 0
    if (target)
      player.play().catch(() => {
        wanted = false
        sync(true)
      })
    const start = performance.now(),
      v = player.volume
    function fade() {
      const u = Math.min(1, (performance.now() - start) / 850)
      player.volume = v + (target - v) * u
      if (u < 1) frame = requestAnimationFrame(fade)
      else if (!target) player.pause()
    }
    fade()
  }
  button.onclick = () => {
    wanted = !wanted
    try {
      sessionStorage.music = wanted ? 'yes' : 'no'
    } catch {}
    sync(false)
  }
  return sync
}
async function share(ui) {
  const url = location.href
  if (navigator.share) {
    try {
      return await navigator.share({ title: document.title, text: ui[12], url })
    } catch (e) {
      if (e.name === 'AbortError') return
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    const notice = document.querySelector('#notice')
    notice.textContent = ui[8]
    setTimeout(() => (notice.textContent = ''), 2500)
  } catch {
    window.prompt(ui[7], url)
  }
}





const $ = (selector) => document.querySelector(selector)
const family = new Image()
family.id = 'family'
$('.portrait').append(family)
const main = $('main'),
  dialog = $('dialog'),
  language = $('#lang')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const draw = sky($('canvas')),
  sound = prepareAudio($('#music'))
let scene=0, clock=0, last=0, raf, locked=0, started=false
const copy = () => messages[language.value]
for (const [key, { ui }] of Object.entries(messages))
  language.add(new Option(ui[0], key))
const lines = (s) =>
  s.replaceAll('/', '<br>').replace(/\*(.*?)\*/g, '<em>$1</em>')
function label(selector, text) {
  $(selector).setAttribute('aria-label', text)
}
function render() {
  const { ui, intro, card } = copy()
  const opening = scene === 0,
    final = scene === 5
  main.dataset.scene = scene
  if (!opening && !family.src) family.src = './assets/images/nativity.webp'

  document.documentElement.lang = language.value
  $('#code').textContent = language.value.toUpperCase()
  label('#lang', ui[1])
  $('#follow span').textContent = ui[3]
  const [title, heading, first, second, reference, quote] =
    letters[language.value]
  document.title = card[0] + ' 2026 — Marco Mayta'
  main.setAttribute('aria-label', title)
  label('#star', opening ? ui[3] : reference)
  label('#letter', heading + ' · Marco Mayta')
  $('#letter').title = heading
  $('#dear').textContent = heading
  $('#note p').textContent = first
  $('#note p:last-of-type').textContent = second
  $('#note em').textContent = card[2].replace(/14$/, '16–20')
  $('cite').textContent = reference
  $('#again span').textContent = ui[6]
  $('#share span').textContent = ui[7]
  label('#close', ui[9])
  label('#music', ui[10])
  $('#family').alt = ui[11]
  $('.portrait').setAttribute('aria-hidden', String(scene < 3))
  $('#intro h1').textContent = intro[0]
  $('#intro p').textContent = intro[1]
  $('#intro em').textContent = intro[2]
  $('#card h2').textContent = card[0]
  $('#card p').innerHTML = lines(card[1])
  $('#card em').textContent = card[2]
  $('#verse').innerHTML = lines(quote)
  $('#intro').hidden = $('#follow').hidden = !opening
  $('#card').hidden = !final
  $('#star').disabled=false
  main.dataset.state=opening?'ready':'completed'
}
function go(next){
  scene=next
  main.scrollTop=0
  render()
  if(scene && !started){started=true;sound(false)}
}
function step(dir=1){if(dir>0 && !scene)go(5);else if(dir<0 && scene)go(0)}
function freeze(stop) {
  for (const anim of main.getAnimations({ subtree: true })) {
    if (stop) anim.pause()
    else if (anim.playState === 'paused') anim.play()
  }
}
function action(fn) {
  const now = performance.now()
  if (now < locked) return
  locked = now + 430
  fn()
}
main.addEventListener('click', (event) => {
  const target = event.target
  if (target.closest('dialog,label')) return
  if (target.closest('#music')) {
    started = true
    return
  }
  if (target.closest('#share')) return share(copy().ui)
  if (scene === 5 && target.closest('#star,#letter')) {
    const note = !!target.closest('#letter')
    if (note && !$('#portrait').src)
      $('#portrait').src = './assets/images/marco.webp'
    $('#note').hidden = !note
    $('#verse').hidden = $('cite').hidden = note
    dialog.setAttribute('aria-labelledby', note ? 'dear' : 'verse')
    dialog.showModal()
    dialog.scrollTop = 0
    return
  }
  action(() => {
    if (target.closest('#again')) go(0)
    else if (scene !== 5) step()
  })
})
dialog.onclick = (e) => {
  if (!e.target.closest('#note')) dialog.close()
}
language.onchange = render
document.addEventListener('keydown', (e) => {
  if (
    dialog.open ||
    e.target.matches('select') ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey
  )
    return
  if (['Enter', ' '].includes(e.key) && e.target.closest('button')) return
  if (!['ArrowLeft', 'ArrowRight', 'Enter', ' '].includes(e.key)) return
  e.preventDefault()
  if (!e.repeat)
    action(() =>
      step(e.key === 'ArrowLeft' ? -1 : 1),
    )
})
let idle
function wake() {
  $('header').classList.remove('idle')
  clearTimeout(idle)
  idle = setTimeout(() => $('header').classList.add('idle'), 3500)
}
for (const event of ['pointermove', 'pointerdown', 'keydown'])
  document.addEventListener(event, wake)
function tick(now) {
  const dt = last ? Math.min(150, now - last) : 0
  last = now
  clock+=dt
  draw(clock,scene,clock/1000,motion.matches)
  raf = requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange', () => {
  cancelAnimationFrame(raf)
  if (started) sound(false)
  freeze(document.hidden)
  if (!document.hidden) {
    last = 0
    raf = requestAnimationFrame(tick)
  }
})
$('header').hidden = $('footer').hidden = false
$('#letter').disabled = false
$('#letter svg').removeAttribute('hidden')
if(location.protocol==='file:') $('#share').hidden=true
render()
wake()
raf = requestAnimationFrame(tick)

})()
