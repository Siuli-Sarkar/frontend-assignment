let submitbtn=document.querySelector("button");
let startbtn=document.querySelector("#startBtn");
let resetbtn=document.querySelector("#resetBtn")

let rrow=document.querySelector("#redRow");
let grow=document.querySelector("#greenRow");
let brow=document.querySelector("#blueRow");

let circlesection=document.getElementById("circleSection");


submitbtn.addEventListener("click",function(){
    let n=document.getElementById("circlenumber").value;
    for(let i=0;i<n;i++){
        rrow.innerHTML+="<div class='circle red'> </div>";
        grow.innerHTML+="<div class='circle green'> </div>";
        brow.innerHTML+="<div class='circle blue'> </div>";
    }
    circlesection.style.display="block";
})


startbtn.addEventListener("click",function(){

    let x=document.getElementById("redvalue").value*1000;
    let y=document.getElementById("greenvalue").value*1000;
    let z=document.getElementById("bluevalue").value*1000;

    setTimeout(function(){
        rrow.style.display="none";

        setTimeout(function(){
            grow.style.display="none";
            setTimeout(function() {
                brow.style.display="none";
            }, z);
        },y);
    },x);
})

resetbtn.addEventListener("click",function(){
    location.reload();
})