let taskinput = document.getElementById("taskinput");
let addbtn = document.getElementById("addbtn");
let tasklist = document.getElementById("tasklist");

addbtn.addEventListener("click",function(){
    console.log(taskinput.value)
    let newtask = document.createElement("li");
newtask.textContent = taskinput.value;
tasklist.appendChild(newtask);
let com = document.createElement("button");
com.textContent = "Done";
com.style.marginLeft = "10px";
newtask.appendChild(com);
com.addEventListener("click", function(){
    newtask.classList.toggle("completed");
});

let del = document.createElement("button");
del.textContent = " Cancel ";
del.style.marginLeft = "10px";
newtask.appendChild(del);
del.addEventListener("click", function(){
    tasklist.removeChild(newtask);

});
});


console.log(taskinput)
console.log(addbtn)
console.log(tasklist)