console.log("Welcome to Tic Tac Toe")
let audioTurn = new Audio("ting.mp3")
let gameover = new Audio("gameover.mp3")
let draw = new Audio("draw.mp3")
let turn = "X"
let isgameover = false;
let scoreX = 0;
let scoreO = 0;
let drawScore = 0;

// Function to change the turn
const changeTurn = ()=>{
    return turn === "X"? "O": "X"
}

// Function to check for a win
const checkWin = ()=>{
    let boxtext = document.getElementsByClassName('boxtext');
    let wins = [
        [0, 1, 2, 30, 100, 0],
        [3, 4, 5, 30, 260, 0],
        [6, 7, 8, 30, 420, 0],
        [0, 3, 6, 100, 30, 90],
        [1, 4, 7, 260, 30, 90],
        [2, 5, 8, 420, 30, 90],
        [0, 4, 8, 55, 55, 45],
        [2, 4, 6, 450, 55, 135]
    ]
    wins.forEach(e =>{
        if((boxtext[e[0]].innerText === boxtext[e[1]].innerText) && (boxtext[e[2]].innerText === boxtext[e[1]].innerText) && (boxtext[e[0]].innerText !== "") ){
            document.querySelector(".info").innerText ="Player " + boxtext[e[0]].innerText;
            document.querySelector(".status").innerText = "Player " + boxtext[e[0]].innerText + " Wins!";
            isgameover = true
            boxes[e[0]].classList.add("winner");
            boxes[e[1]].classList.add("winner");
            boxes[e[2]].classList.add("winner");
            gameover.play();
            if(boxtext[e[0]].innerText==="X"){
                scoreX++;
                document.getElementById("scoreX").innerText = scoreX;
            }
            else{
                scoreO++;
                document.getElementById("scoreO").innerText = scoreO;
            }
            const line = document.querySelector(".line");
            line.style.transform =`translate(${e[3]}px, ${e[4]}px) rotate(${e[5]}deg)`;
            document.querySelector(".line").style.width = "500px";
        }
    })
}

const checkDraw = () => {
    let boxtexts = document.querySelectorAll(".boxtext");
    let filled = true;
    boxtexts.forEach(box => {
        if (box.innerText === "") {
            filled = false;
        }
    });
    if (filled && !isgameover) {
        drawScore++;
        document.getElementById("drawScore").innerText = drawScore;
        document.querySelector(".status").innerText = "Match Draw!";
        isgameover = true;
        draw.play();
    }
}

 
 // Game Logic
let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element =>{
    let boxtext = element.querySelector('.boxtext');
    element.addEventListener('click', ()=> {
        if(boxtext.innerText === ''&& !isgameover){
            boxtext.innerText = turn;
            audioTurn.play();
            checkWin();
            checkDraw();
            if (!isgameover){
                turn = changeTurn();
                document.querySelector(".info").innerText = "Player " + turn;
            }
    }
})
});

// Add onclick listener to reset button
reset.addEventListener('click', ()=>{
    let boxtexts = document.querySelectorAll('.boxtext');
    Array.from(boxtexts).forEach(element => {
        element.innerText = ""
    });
    document.querySelectorAll(".box").forEach(box=>{
        box.classList.remove("winner");
    });
    turn = "X"; 
    document.querySelector(".status").innerText ="Game in Progress";
    document.querySelector(".info").innerText ="Player X";
    isgameover = false;
    document.querySelector(".line").style.width = "0";
    document.querySelector(".line").style.transform = "none";
})

document.getElementById("newGame").addEventListener("click",()=>{
    scoreX=0;
    scoreO=0;
    drawScore=0;
    document.getElementById("scoreX").innerText=0;
    document.getElementById("scoreO").innerText=0;
    document.getElementById("drawScore").innerText=0;
    document.getElementById("reset").click();
});

const aboutBtn = document.querySelectorAll(".menu button")[1];
const aboutModal = document.getElementById("aboutModal");
const closeAbout = document.getElementById("closeAbout");
aboutBtn.addEventListener("click", () => {
    aboutModal.style.display = "flex";
});
closeAbout.addEventListener("click", () => {
    aboutModal.style.display = "none";
});
window.addEventListener("click", (e) => {
    if (e.target == aboutModal) {
        aboutModal.style.display = "none";
    }
});

const howBtn = document.querySelectorAll(".menu button")[2];
const howModal = document.getElementById("howModal");
const closeHow = document.getElementById("closeHow");
howBtn.addEventListener("click", () => {
    howModal.style.display = "flex";
});
closeHow.addEventListener("click", () => {
    howModal.style.display = "none";
});
window.addEventListener("click", (e) => {
    if (e.target == howModal) {
        howModal.style.display = "none";
    }
});
const playBtn = document.querySelector(".menu button");
playBtn.addEventListener("click", () => {
    document.getElementById("reset").click();
});