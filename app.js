let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turn0=true;
const win=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];
const resetGame=()=>{
    turn0=true;
    enableBoxes();
    msgContainer.classList.add("hide");
};
boxes.forEach((box) => {
    box.addEventListener("click",() =>{
        console.log("box was clicked");
        if(turn0){
            box.innerText="O";
            turn0=false;
        }
        else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();
    })
});

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msg.classList.remove("draw"); 
    msg.style.animation = "none"; // reset animation
    msg.offsetHeight; // trigger reflow
    msg.style.animation = null; // reapply animation
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    let isWinner = false;
    for (let pattern of win) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val);
                isWinner = true;
                break;
            }
        }
    }

    if (!isWinner) {
        let allFilled = true;
        boxes.forEach((box) => {
            if (box.innerText === "") {
                allFilled = false;
            }
        });
        if (allFilled) {
            msg.innerText = "It's a Draw!";
            msg.classList.add("draw");  
            msg.style.animation = "none"; // reset animation
            msg.offsetHeight; // trigger reflow
            msg.style.animation = null; // reapply animation
            msgContainer.classList.remove("hide");
            disableBoxes();
        }
    }
};


newGameBtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);


