/**@type {HTMLCanvasElement} */
const can = document.getElementById('cum')
let btn = document.getElementById('btn')
const ctx = can.getContext('2d')
const charater = new Image()
charater.src = 'sas.png'
const charate = new Image()
charate.src = '2026-04-15-18-13-53.png'

const mouse = {x: 0, y: 0, click: false}
const key = {}
const player = {
    x: 200, y: 200, w: 200, h: 100, speed: 3
}

can.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY
})
can.addEventListener('mouseup', () => {
    mouse.click = false
} )
document.addEventListener('keydown', (e) => {
    key[e.key] = true
})
document.addEventListener('keyup', (e) => {
    key[e.key] = false
})

function start() {

}

function uptade() {
    if(key['w'] == true) player.y -= player.speed
    else if(key['s'] == true) player.y += player.speed

    if(key['d'] == true) player.x += player.speed
    else if(key['a'] == true) player.x -= player.speed

}
function render() {
    ctx.clearRect(0,0,can.width, can.height)
    let cx = player.x + player.w / 2
    let cy = player.y + player.h / 2

    let dx = mouse.x - cx
    let dy = mouse.y - cy
    let angle = Math.atan2(dy, dx)

    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(angle)
    ctx.drawImage(charater, -player.w / 2, -player.h /2, player.w, player.h)
    ctx.restore()
}


function main() {
    uptade()
    render()
    requestAnimationFrame(main)
}
start()
main()