let score = {
wins: 0,
losses: 0,
ties: 0,
};




document.querySelector('#rockButton').addEventListener("click", () => {
computerMove = pickComputerMove();
playGame('Rock');
});

document.querySelector('#paperButton').addEventListener("click", function() {
computerMove = pickComputerMove();
playGame('Paper');
});

document.querySelector('#scissorsButton').addEventListener("click", function() {
computerMove = pickComputerMove();
playGame('Scissors');
});


document.addEventListener("keydown", function handleKeyMoves(event) {
if (event.key === "r") {
    playGame('Rock');
} else if (event.key === "p") {
    playGame('Paper');
} else if (event.key === "s") {
    playGame('Scissors');
} else if (event.key === "Backspace") {
    score = {
    wins: 0,
    losses: 0,
    ties: 0,
};

document.querySelector('.score').innerHTML =
`Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;;

document.querySelector('.result').innerHTML = ``;

document.querySelector('.moves').innerHTML = ``;
}
})

function pickComputerMove() {
let randomNumber = Math.random();
let computerMove = "";

if (randomNumber > 0 && randomNumber <= 1 / 3) {
    computerMove = "Rock";
} else if (randomNumber > 1 / 3 && randomNumber <= 2 / 3) {
    computerMove = "Paper";
} else if (randomNumber > 2 / 3 && randomNumber <= 1) {
    computerMove = "Scissors";
}
return computerMove;
}

function playGame(myMove) {
let computerMove = pickComputerMove();
let result = "";

if (myMove === "Rock") {
    if (computerMove === "Rock") {
    result = "Tie!";
    } else if (computerMove === "Paper") {
    result = "You lose!";
    } else if (computerMove === "Scissors") {
    result = "You win!";
    }
} else if (myMove === "Paper") {
    if (computerMove === "Rock") {
    result = "You win!";
    } else if (computerMove === "Paper") {
    result = "Tie!";
    } else if (computerMove === "Scissors") {
    result = "You lose!";
    }
} else if (myMove === "Scissors") {
    if (computerMove === "Rock") {
    result = "You lose!";
    } else if (computerMove === "Paper") {
    result = "You win!";
    } else if (computerMove === "Scissors") {
    result = "Tie!";
    }
}

if (result === "You win!") {
    score.wins += 1;
} else if (result === "You lose!") {
    score.losses += 1;
} else if (result === "Tie!") {
    score.ties += 1;
}

document.querySelector(".result").innerHTML = `${result}`;

document.querySelector(".moves").innerHTML =
`You <img class="image-moves" src = 'images/${myMove}-emoji.png'> <img class="image-moves" src = 'images/${computerMove}-emoji.png'> Computer`;

document.querySelector(".score").innerHTML =
`Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}