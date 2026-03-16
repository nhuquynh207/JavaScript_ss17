let textInput=document.getElementById("note");
let btnDelete=document.getElementById("delete");

let draft=localStorage.getItem("draft");
if (draft) {
    textInput.value=draft;
}

textInput.addEventListener("input",()=>{
    localStorage.setItem("draft",textInput.value);
})

btnDelete.addEventListener("click",()=>{
    localStorage.removeItem("draft");
    textInput.value= "";
})