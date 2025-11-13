let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#New-btn");
let winMsg = document.querySelector(".win");
let resetGame=document.querySelector(".game");
let drawMsg= document.querySelector(".draw");

//turn of the player
turno=true;



//check the winner
const checkWinner=()=>{
    for (let pattern of winpattern) {
        
        //winning pattern checking
        let patval1= boxes[pattern[0]].innerText;
        let patval2= boxes[pattern[1]].innerText;
        let patval3= boxes[pattern[2]].innerText;

        if(patval1!="" && patval2!="" && patval3!=""){
            if(patval1==patval2&&patval2==patval3){
                    console.log("winner");
                    drawMsg.classList.add("hide");

                    showWinner(patval1)
                    }
                 
        }
      
        
    }

}

//to add event listener in each box and display the x and o
        let count=0;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        //for draw
        count=count+1;
        console.log("box was clicked");
        console.log(count);
        
        if(turno){
            box.innerText="o";
            box.style.color="#0B4740";
            turno=false;
        }else{
            box.innerText="x";
            box.style.color="#A6093D";
            turno=true;
        }
        box.disabled=true;
        //check the winner
        checkWinner();

        if(count==9){
            console.log("draw");
            drawMsg.classList.remove("hide");
            drawMsg.innerText="This is a DRAW";
            winMsg.classList.add("hide");
        }
        


    });
  


});


//when will the player win the game
const winpattern=[
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];





//draw message




//show "who is the winner"
const showWinner=(winner)=>{
    drawMsg.classList.add("hide");
    winMsg.innerText=`congratulations winner is ${winner}`;
    winMsg.classList.remove("hide");

    disableBoxes();
}


// disabled the boxes
const disableBoxes=()=>{
    for (let box of boxes){
        box.disabled= true;
    }
};

//enable the box
const enableBoxes=()=>{
    for (let box of boxes){
        box.disabled= false;
        box.innerText="";
    }
};


//Reset the game
    resetBtn.addEventListener("click",()=>{
    count=0;
    turno=true;
    console.log("reset btn is clicked");
    enableBoxes();
    winMsg.classList.add("hide");
    drawMsg.classList.add("hide");

})



//New game button
newGameBtn.addEventListener("click",()=>{
    count=0;
    turno=true;
    console.log("new game btn is clicked");
    enableBoxes();
    winMsg.classList.add("hide");
    drawMsg.classList.add("hide");

})

