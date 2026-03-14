/* falling hearts */

for (let i = 0; i < 40; i++) {
  let e = document.createElement("div")
  e.className = "heart"
  e.innerHTML = Math.random() > .5 ? "❤" : "🌹"
  e.style.left = Math.random() * 100 + "%"
  e.style.fontSize = (18 + Math.random() * 20) + "px"
  e.style.animationDuration = (5 + Math.random() * 5) + "s"
  document.body.appendChild(e)
}

/* intro transition */

setTimeout(() => {
  intro.style.opacity = 0
  setTimeout(() => {
    intro.style.display = "none"
    game.style.display = "flex"
  }, 1000)
}, 5000)

/* teasing messages */

let msgs = [
  "Sach me dekhna hai Badak?",
  "Think again Tanaya",
  "Bgh br ka",
  "Bgh aata tuzi marji",
  "Nit vach pn Badak"
]

let step = 0

surpriseBtn.onclick = function() {
  
  if (step < msgs.length) {
    this.innerText = msgs[step]
    this.style.transform = `translate(${Math.random()*200-100}px)`
    step++
  } else {
    
    game.style.display = "none"
    planeScene.style.display = "flex"
    
    setTimeout(() => {
      planeScene.style.display = "none"
      envelopeScene.style.display = "flex"
    }, 2000)
    
  }
  
}

/* envelope opening */

env.onclick = function() {
  
  env.classList.add("open")
  
  setTimeout(() => {
    envelopeScene.style.display = "none"
    letterScene.style.display = "flex"
    
    setTimeout(() => {
      letter.style.opacity = 1
      letter.style.transform = "scale(1)"
    }, 500)
    
  }, 1200)
  
  setTimeout(() => {
    letterScene.style.opacity = 0
    setTimeout(() => {
      letterScene.style.display = "none"
      final.style.display = "flex"
    }, 1000)
  }, 20000)
  
}