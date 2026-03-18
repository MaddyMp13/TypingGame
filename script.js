let score = 0;
let timeLeft = 10;
let CurrentLetter = "";
let input;
let scoreBoard = [];
let startBtn = document.getElementById("butn");

function getRandomLetter() {
    const letters = "abcdefghijklmnopqrstuvwxyz";
    const letter = Math.floor(Math.random() * letters.length);
    return letters[letter];
}

function showNewLetter() {
    CurrentLetter = getRandomLetter();
    document.getElementById("displayLetter").innerText = CurrentLetter.toUpperCase();
}

function updateScore() {
    score++;
    document.getElementById("score").innerText = score;
}

function startTimer() {
    // currentId++;
    const timeInterval = setInterval(() => {
        if (timeLeft !== 0) {
            timeLeft--
        } else {
            timeLeft = 10;
        }
        document.getElementById("timer").innerText = timeLeft;
        if (timeLeft === 0) {
            clearInterval(timeInterval);
            gameOver();
            startBtn.disabled = false;
            startBtn.style.backgroundColor = "green";
        }
    }, 1000)
}

function gameOver() {
    document.getElementById("gameOver").innerText = "Game Over";
    document.removeEventListener("keydown", keyHandler);
    input = document.getElementById("input").value;
    scoreBoard.push({
        name: input,
        score: score,
    })
    document.getElementById("input").value = "";

    const listItem = document.getElementById("listItems");
    scoreBoard.forEach(item => {
        listItem.innerHTML += `<div style="display: flex;justify-content: space-between;width: 300px;background-color:#b54b4b;                     color: #fff;padding: 10px; margin-bottom: 10px;"> <li> ${item.name} </li> <span>${item.score}</span> </div>`
    })
    listItem.innerHTML += "</ul>"

}

function ready() {
    let count = 4;
    input = document.getElementById("input").value;

    if (input.length !== 0) {
        startBtn.disabled = true;
        startBtn.style.backgroundColor = "grey"

        const myInterval = setInterval(() => {
            if (count > 0) {
                count--;
                document.getElementById("getReady").style.display = "block";
                document.getElementById("getReady").style.transition = "ease 0.5s";
                document.getElementById("count").innerText = count;
                document.getElementById("gameOver").style.display = "none"
            }
            else if (count == 0) {
                clearInterval(myInterval);
                document.getElementById("getReady").style.display = "none";
                document.getElementById("gameOver").style.display = "block"
                document.getElementById("displayLetter").style.display = "block";

                start();
            }
        }, 1000)
    }

    else {
        alert("Please fill your Name First")
    }

}


function start() {
    score = 0;
    startTimer();
    showNewLetter();
    document.getElementById("score").innerText = score;
    document.addEventListener("keydown", keyHandler);
}

function keyHandler(e) {
    if (e.key.toLowerCase() === CurrentLetter) {
        updateScore();
        showNewLetter();
    }
}




