let userscore=0;
let compscore=0;
const choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");
const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#comp-score");


const drawGame=()=>{
    console.log("Game was draw");
    msg.innerText="Game Draw..Play Again";
     msg.style.backgroundColor="#ecbb6b";
}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userscore++;
        userscorepara.innerText=userscore;
        console.log("You Win !");
        msg.innerText=`You Win! ${userChoice} beats ${compChoice} `;
        msg.style.backgroundColor="#008000";
    }
    else{
        compscore++;
        compscorepara.innerText=compscore;
        console.log("You Lose");
        msg.innerText=`You Lose.  ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="#f01414";
    }
}

const playgame=(userChoice)=>{
    console.log("user choice = ",userChoice);

    const compChoice=genComputerChoice();
    console.log("Computer choice = ",compChoice);


    if(userChoice===compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
            userWin=compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            userWin=compChoice==="scissors"?false:true;
        }
        else{
            userWin=compChoice==="rock"?false:true;
        }
showWinner(userWin,userChoice,compChoice);
    }
}

const genComputerChoice=()=>{
    let options=["rock","paper","scissors"];
    const ranInd=Math.floor(Math.random()*3);
    return options[ranInd];
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playgame(userChoice);
    })
})