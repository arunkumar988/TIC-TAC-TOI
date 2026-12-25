let btn = document.querySelectorAll(".btn");
let msg_container = document.querySelector(".hello");
let new_game = document.querySelector("#new_game");
let msg = document.querySelector("#msg");
let reset = document.querySelector("#reset_btn");
let hide = document.querySelector(".hide");
console.log(btn);
let turnX = true;



let winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8],
]
const resetgame=()=>{
    turnX=true;
    enableboxes();
    msg_container.classList.add("hide"); 

}
let enableboxes=()=>{
    for(let box of btn){
        box.disabled=false;
        box.innerText="";
    }
}
btn.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("btn was clicked");
        if(turnX == true){
            box.innerText = "x";
            turnX = false;
        }else{
            box.innerText = "o";
            turnX  = true;
        }
        box.disabled = true;
        checkWinner();
       
    });
});



const showwinner=(winner)=>{
    msg.innerText=`congratulation You win ${winner}`;
    msg_container.classList.remove("hide"); 
    
}
const disableboxes = () =>{
    for(let box of btn){
        box.disabled = true;
    }
}
const checkWinner = ()=>{
    for(let patern of winPatterns){
        let posval1 = btn[patern[0]].innerText;
        let posval2 = btn[patern[1]].innerText;
        let posval3 = btn[patern[2]].innerText;
        if(posval1 != ""&& posval2 != ""&& posval3 !=""){
            if(posval1 == posval2 && posval2 == posval3 ){
                console.log("winner",posval1);
                disableboxes();
                showwinner(posval1);
            }
        }
    }
}


new_game.addEventListener("click", resetgame);
reset.addEventListener("click",  resetgame);


