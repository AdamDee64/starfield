const BACKGROUND = "#111111"
const FOREGROUND = "#EEEEEE"

starfield.width = window.innerWidth
starfield.height = window.innerHeight

let resizeTimeout
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
        starfield.width = window.innerWidth
        starfield.height = window.innerHeight
    }, 250)
})

const ctx = starfield.getContext("2d")

function clear() {
    ctx.fillStyle = BACKGROUND
    ctx.fillRect(0, 0, starfield.width, starfield.height)
}

function point({x, y}){
    const s = 3
    ctx.fillStyle = FOREGROUND
    ctx.fillRect(x - s/2, y - s/2, s, s)
}

function screen(p){
    return {
        x : (p.x + 1)/2*starfield.width,
        y : (1 - (p.y + 1)/2)*starfield.height
    }
}

function project({x, y, z}){
    return{
        x: x/z,
        y: y/z
    }
}

function generate_point(){
    return {
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        z: Math.random() * 10,
    }
}

points = []
len = 40 // how many stars on screen at any given time

for (let i = 0; i < len; i++) {
    points.push(generate_point())
}

const FPS = 60
const dt = 1/FPS

function frame(){

    clear()

    for (let i = 0; i < len; i++){
        points[i].z -= dt
        if (points[i].z < 0.1) {
            points[i] = generate_point()
        }
        point(screen(project(points[i])))
    }

    setTimeout(frame, 1000/FPS)
}

setTimeout(frame, 1000/FPS)