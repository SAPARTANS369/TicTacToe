let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('.resetGame');
let newGameBtn = document.querySelector('.newGame');
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

//winning-patterns

const winningPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8]
]

const reset = ()=>{
    turnO = true;
    //reset boxes
    for(let box of boxes)
    {
        box.disabled = false;
        box.innerText = "";
        count = 0;
        
    }
}
const draw = () =>
    {
        msg.innerText="Draw";
    }
boxes.forEach(box =>{
    box.addEventListener('click',()=>
    {
        if(turnO)
        {
            box.innerText = 'O';
            turnO = false;
        }
        else
        {
            box.innerText = 'X';
            turnO = true;
        }
        box.disabled = true;//disablng the box so that other player cant chose that box.
        count++;
      checkWinner();
        
    });
    
});

const showWinner = (winner) =>{
    msg.innerHTML = `Winner is <b>${winner}</b>`;
}
const checkWinner = () => {
    for(let pattern of winningPatterns)
    {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != "")
        {
            if(pos1 === pos2 && pos2 === pos3)
            {
                showWinner(pos1);
                return;
            }
        }
    }

    if(count === 9){
        draw();
    }
};
newGameBtn.addEventListener('click',reset);
resetBtn.addEventListener('click',reset);