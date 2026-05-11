const body = document.body

body.addEventListener("mousemove", e => {
    const div = document.createElement("div")
    div.className = "heart"
    div.style.left = e.clientX + "px"
    div.style.top = e.clientY + "px"
    div.style.width = Math.random() * 100 + "px"
    body.appendChild(div)

    setTimeout(() => {
        div.remove()
    }, 3000);
})