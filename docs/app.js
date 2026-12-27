const local = (en, es) => document.documentElement.lang === "es" ? es : en;
const samples = [...document.querySelectorAll('.samples button')]
const dots = [...document.querySelectorAll('.indicators button')]
const sites = [
  'https://tokenusage.gvaste.dev/',
  'https://benchmark.gvaste.dev/',
  'https://gvastethecreator.github.io/cozy-studio/'
]
const paper = document.querySelector('.paper')
const print = paper.querySelector('.print')
const gallery = document.querySelector('.gallery')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let current = 0
let feed

function select(buttons, index) {
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index))
}

function showCard(index) {
  current = (index + samples.length) % samples.length
  const sample = samples[current]
  const name = sample.getAttribute('aria-label')
  select(dots, current)
  print.src = sample.firstElementChild.src
  print.alt = sample.firstElementChild.alt
  paper.href = sites[current]
  paper.querySelector('.project').textContent = name
  if (!preview.src.startsWith('blob:')) display(sample.firstElementChild, name, current)
  document.querySelector('#status').textContent = name + ', ' + (current + 1) + local(" of ", " de ") + samples.length
  feed?.cancel()
  if (!reduced.matches) {
    feed = paper.animate([
      { translate: '0 -100%' },
      { translate: '0 -33%', offset: 0.57 },
      { translate: '0 -33%', offset: 0.65 },
      { translate: '0 0' }
    ], { duration: 690, easing: 'cubic-bezier(.25,.65,.45,1)' })
  }
}

dots.forEach((button, i) => button.onclick = () => showCard(i))
document.querySelector('.prev').onclick = () => showCard(current - 1)
document.querySelector('.next').onclick = document.querySelector('.switch').onclick = () => showCard(current + 1)
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showCard(current - 1)
  if (event.key === 'ArrowRight') showCard(current + 1)
})

const playground = document.querySelector('#playground')
const preview = document.querySelector('#preview')
const file = document.querySelector('#file')
const error = document.querySelector('#error')
const modes = document.querySelectorAll('.modes button')
const formats = [
  ['', local("1.91 \u2236 1 \u00b7 Landscape preview", "1.91 ∶ 1 · Vista apaisada")],
  ['mobile', local("16 \u2236 9 \u00b7 Small landscape preview", "16 ∶ 9 · Vista apaisada chica")],
  ['square', local("1 \u2236 1 \u00b7 Center crop", "1 ∶ 1 · Recorte central")]
]
modes.forEach((button, i) => {
  button.onclick = () => {
    select(modes, i)
    preview.parentElement.className = formats[i][0]
    document.querySelector('#format').textContent = formats[i][1]
  }
})

let selectedImage
function display(image, name, index) {
  if (preview.src.startsWith('blob:')) URL.revokeObjectURL(preview.src)
  selectedImage = image
  error.textContent = ''
  select(samples, index)
  preview.src = image.src
  preview.alt = image.alt || name
  document.querySelector('#name').textContent = name
  document.querySelector('#dimensions').textContent = image.naturalWidth + ' × ' + image.naturalHeight
}

samples.forEach((button, i) => {
  button.onclick = () => display(button.firstElementChild, button.getAttribute('aria-label'), i)
})

async function openImage(source) {
  if (!source) return
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(source.type)) {
    error.textContent = local("Choose a PNG, JPEG or WebP file.", "Elegí un archivo PNG, JPEG o WebP.")
    return
  }
  const image = new Image()
  selectedImage = image
  image.src = URL.createObjectURL(source)
  try {
    await image.decode()
    if (selectedImage === image) {
      display(image, source.name, -1)
      return
    }
  } catch {
    if (selectedImage === image) error.textContent = local("Couldn\u2019t read this image. Try another file.", "No pudimos leer la imagen. Probá con otro archivo.")
  }
  URL.revokeObjectURL(image.src)
}

document.querySelector('#choose').onclick = () => file.click()
file.onchange = () => {
  openImage(file.files[0])
  file.value = ''
}
playground.ondragover = event => {
  event.preventDefault()
  playground.classList.add('dragging')
}
playground.ondragleave = event => {
  if (!playground.contains(event.relatedTarget)) playground.classList.remove('dragging')
}
playground.ondrop = event => {
  event.preventDefault()
  playground.classList.remove('dragging')
  openImage(event.dataTransfer.files[0])
}

const dialog = document.querySelector('dialog')
const feedback = dialog.querySelector('[role=status]')
document.querySelectorAll('[data-install]').forEach(button => {
  button.onclick = () => {
    feedback.textContent = ''
    dialog.showModal()
  }
})
dialog.querySelector('.close').onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target !== dialog) return
  const rect = dialog.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
}
dialog.querySelectorAll('.copy').forEach(button => {
  button.onclick = async () => {
    const source = button.previousElementSibling
    try {
      await navigator.clipboard.writeText(source.textContent)
      feedback.textContent = source.matches('code') ? local("Install command copied.", "Comando de instalación copiado.") : local("Prompt copied.", "Pedido copiado.")
    } catch {
      window.getSelection().selectAllChildren(source)
      feedback.textContent = local("Text selected. Use your device\u2019s copy command.", "Texto seleccionado. Usá la opción Copiar de tu dispositivo.")
    }
  }
})
