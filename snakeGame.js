const gameBoard = document.querySelector("#gameBoard");
const ctx = gameBoard.getContext("2d");
const gameHeight = gameBoard.height;
const gameWidth = gameBoard.width;
const scoreText = document.querySelector("#scoreText");
const rstBtn = document.querySelector("#resetBtn");
const startBtn = document.querySelector("#startBtn");
const backgroundColor = "#b3c6a1";
const snakeColor = "#659157";
const snakeBorder = "black";
const foodColor = "#D7263D";

const highScoreText = document.querySelector("#highScoreText");
let highScore2 = Number(localStorage.getItem("highScore2")) || 0;
highScoreText.textContent = highScore2;


let xFood = 0;
let yFood = 0;
let unitsize = 25;
let xVelocity = unitsize ;
let yVelocity = 0;
let score = 0;
let running = false;
let snake = [
    {x:unitsize * 3, y:0},
    {x:unitsize * 2, y:0},
    {x:unitsize * 1, y:0},
    {x:0, y:0}
];

window.addEventListener("keydown", directionChange);
rstBtn.addEventListener("click", resetGame);
startBtn.addEventListener("click", resetGame);

function gameStart() {
    running = true;
    scoreText.textContent = score;
    createFood();
    drawFood();
    nextClick();
}

function nextClick() {
    if(running) {
        setTimeout(() => {
            clearBoard();
            drawFood();
            moveSnake();
            drawSnake();
            checkGameOver();
            nextClick();
        }, 75);
    }
    else {
        displayGameOver();
    }
}

function createFood() {
    function random(min,max) {
        const randNum = Math.round((Math.random() * (max - min) + min) / unitsize) * unitsize;
        return randNum;
    }
    xFood = random(0, gameWidth - unitsize);
    yFood = random(0, gameHeight - unitsize);
}

function drawFood() {
    ctx.fillStyle = foodColor;
    ctx.fillRect(xFood, yFood, unitsize, unitsize);
}

function clearBoard() {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0 , gameWidth, gameHeight);
}

function moveSnake() {
    let head = {x: snake[0].x + xVelocity, y: snake[0].y + yVelocity};
    snake.unshift(head);

    // if the snake has eaten the food

    if (snake[0].x == xFood && snake[0].y == yFood){
        score++;
        scoreText.textContent = score;
        createFood();
    }
    else {
        snake.pop();
    }
}

function drawSnake() {
    ctx.fillStyle = snakeColor;
    ctx.strokeStyle = snakeBorder;
    snake.forEach((snakePart) => {
        ctx.fillRect(snakePart.x, snakePart.y, unitsize, unitsize);
        ctx.strokeRect(snakePart.x, snakePart.y, unitsize, unitsize);
    })
}

function directionChange(event) {
    const keyPressed = event.keyCode;
    console.log(keyPressed);

    const Up = 38;
    const Down = 40;
    const Left = 37;
    const Right = 39;

    const goingUp = (yVelocity == -unitsize);
    const goingDown = (yVelocity == unitsize);
    const goingLeft = (xVelocity == -unitsize);
    const goingRight = (xVelocity == unitsize);

    switch(true) {
        // snake must not go in opp directions
        case ((keyPressed == Up || keyPressed == 87) && !goingDown):
            xVelocity = 0 ;
            yVelocity = -unitsize;
            break;
        case ((keyPressed == Down || keyPressed == 83) && !goingUp):
            xVelocity = 0 ;
            yVelocity = unitsize;
            break;
        case ((keyPressed == Left|| keyPressed == 65) && !goingRight):
            xVelocity = -unitsize ;
            yVelocity = 0;
            break;
        case ((keyPressed == Right|| keyPressed == 68) && !goingLeft):
            xVelocity = unitsize ;
            yVelocity = 0;
            break;
    }
}

function checkGameOver() {
    switch(true){
        case (snake[0].x < 0):
            running = false;
            break;
        case (snake[0].x >= gameWidth):
            running = false;
            break;
        case (snake[0].y < 0):
            running = false;
            break;
        case (snake[0].y >= gameHeight):
            running = false;
            break;
    }

    for (let i = 1 ; i < snake.length; i++) {
        if(snake[i].x == snake[0].x && snake[i].y == snake[0].y) {
            running = false;
        }
    }
}

function displayGameOver() {
    
    if (score > highScore2) {
        highScore2 = score; // update variable too
        localStorage.setItem("highScore2", highScore2);
        highScoreText.textContent = highScore2;
    }

    ctx.font = "50px solid black";
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.fillText("GAME-OVER", gameWidth/2, gameHeight/2);
    running = false;
}

function resetGame() {
    score = 0;
    xVelocity = unitsize;
    yVelocity = 0;
    snake = [
        {x:unitsize * 3, y:0},
        {x:unitsize * 2, y:0},
        {x:unitsize * 1, y:0},
        {x:0, y:0}
    ];
    gameStart();
}