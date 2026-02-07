const input    = document.querySelector('.input')
const button   = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameBox  = document.querySelector('.game__box')



let score = 0
let time  = 0
let interval = 0;

button.addEventListener('click', () => {
    if(input.value > 4) {
        time = input.value
        input.value = ''
        gameBox.innerHTML = ''
        score = 0
        startGame()
    }else {
        alert('Для старта минимум 5 секунд')
    }
})

gameBox.addEventListener('click', (event) => {
    if(event.target.classList.contains('ball')) {
        score++
        event.target.remove()
        createBall()
    }
})

function startGame() {
    button.disabled = true
    gameTime.innerHTML = time
    interval =  setInterval(() => decreaseTime(), 1000);
    createBall()
}


function decreaseTime() {
    if(time == 1) {
        gameTime.innerHTML = 0
        endGame()
    }else {
        gameTime.innerHTML = --time
    }
}

function endGame() {
    gameBox.innerHTML = `<h2 class="result">Вы набрали ${score}</h2>`
    button.disabled = false
    clearInterval(interval)
}

function createBall() {
    let ball = document.createElement('div')
    ball.classList.add('ball')
    
    let size = random(20, 100)
    
    ball.style.width = size + 'px'
    ball.style.height = size + 'px'

    let colors = ['red','pink','yellow','purple','green']
    ball.style.background = colors[random(0, colors.length - 1)]

    let shapes = [
    'circle(50%)',
    'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
    'polygon(50% 0%, 0% 100%, 100% 100%)'
]
    ball.style.clipPath = shapes[random(0, shapes.length - 1)]
    
    let params = gameBox.getBoundingClientRect()
    
    let topValue = random(0,params.height - size)
    let leftValue = random(0,params.width - size)
    
    ball.style.top = topValue + 'px'
    ball.style.left = leftValue + 'px'
    
    gameBox.append(ball)
}

function random(min,max) {
    return Math.floor(Math.random() * (max + 1 - min ) + min)
}