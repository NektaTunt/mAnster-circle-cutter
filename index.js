const MAX_CUTS = 4

function draw(button, size) {
  const cuts = Number(button.dataset.count)
  const c = size / 2
  const r = c - 2
  const slices = cuts * 2

  let shapes = ""

  if (cuts === 0) {
    shapes = `<circle class="slice" cx="${c}" cy="${c}" r="${r}"/>`
  } else {
    for (let i = 0; i < slices; i++) {
      const start = (Math.PI * 2 / slices) * i - Math.PI / 2
      const end = (Math.PI * 2 / slices) * (i + 1) - Math.PI / 2

      const x1 = c + Math.cos(start) * r
      const y1 = c + Math.sin(start) * r
      const x2 = c + Math.cos(end) * r
      const y2 = c + Math.sin(end) * r

      shapes += `
        <path class="slice"
          d="M ${c} ${c}
             L ${x1} ${y1}
             A ${r} ${r} 0 0 1 ${x2} ${y2}
             Z"/>
      `
    }
  }

  button.innerHTML = `
    <svg width="${size}" height="${size}">
      ${shapes}
    </svg>
  `

  button.querySelectorAll(".slice").forEach(slice => {
    slice.onclick = () => {
      slice.classList.toggle("filled")
    }
  })
}

function makeCircle(parent, size, name) {
  const item = document.createElement("div")
  item.className = "item"

  const wrapper = document.createElement("div")
  wrapper.className = "circle-wrapper"

  const button = document.createElement("div")
  button.className = "circle"
  button.dataset.count = 0

  const settings = document.createElement("button")
  settings.className = "settings"
  settings.textContent = "⚙"

  const controls = document.createElement("div")
  controls.className = "controls"

  settings.onclick = () => {
    controls.classList.toggle("open")
  }

  for (let i = 0; i <= MAX_CUTS; i++) {
    const cutButton = document.createElement("button")

    cutButton.textContent = i
    cutButton.className = "cut-button"

    if (i === 0) {
      cutButton.classList.add("active")
    }

    cutButton.onclick = () => {
      if (Number(button.dataset.count) !== i) {
        button.dataset.count = i
        draw(button, size)
      }

      controls.querySelectorAll("button").forEach(btn => {
        btn.classList.remove("active")
      })

      cutButton.classList.add("active")
      controls.classList.remove("open")
    }

    controls.appendChild(cutButton)
  }

  const label = document.createElement("span")
  label.textContent = name

  wrapper.append(button, settings, controls)
  item.append(wrapper, label)
  parent.appendChild(item)

  draw(button, size)
}

const groups = [
  {
    name: "body",
    subs: ["fight", "stealth", "shoot", "handle"]
  },
  {
    name: "mind",
    subs: ["knowledge", "investigation", "perception", "politics"]
  },
  {
    name: "heart",
    subs: ["manipulate", "intimidate", "insight", "streetsmarts"]
  }
]

groups.forEach(({ name, subs }) => {
  const group = document.createElement("div")
  group.className = "group"
  document.getElementById("app").appendChild(group)

  const big = document.createElement("div")
  big.className = "big"
  group.appendChild(big)

  makeCircle(big, 250, name)

  const grid = document.createElement("div")
  grid.className = "small-grid"
  group.appendChild(grid)

  subs.forEach(sub => makeCircle(grid, 120, sub))
})

const skutendo = document.createElement("div")
skutendo.className = "big skutendo"
document.getElementById("app").appendChild(skutendo)
makeCircle(skutendo, 160, "skutendo")

