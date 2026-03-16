let number=document.getElementById("number");
let valueNumber=localStorage.getItem("counterValue") || 0;
let btnIncrease=document.getElementById("increase");
let btnReduce=document.getElementById("reduce");
let btnReset=document.getElementById("reset");
number.innerText=valueNumber;

btnIncrease.addEventListener("click",()=>{
    valueNumber++;
    number.innerText=valueNumber;
    localStorage.setItem("counterValue",valueNumber);
})

btnReduce.addEventListener("click",()=>{
    valueNumber--;
    number.innerText=valueNumber;

    localStorage.setItem("counterValue",valueNumber);
});

btnReset.addEventListener("click",()=>{
    valueNumber=0;
    number.innerText=valueNumber;
    localStorage.setItem("counterValue",valueNumber);

})