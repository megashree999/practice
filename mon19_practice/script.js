function handleclick() {
    alert("you clicked!");
}
function handleMouseover() {
    alert(" Mouse over!");
}
function handleMouseout() {
    console.log(" Mouse out of the button over!");
}
function handlepageload() {
    console.log(" page is fully load!");
}
let button=document.getElementById("two");
let title=document.getElementById("one");
title.addEventListener("click",handleclick);
button.addEventListener("mouseover",handleMouseover);
button.addEventListener("mouseout",handleMouseout);
//webpage ku
window.onload=handlepageload;






function changeMessage() {
let messageElement= document.getElementById("message");

// Change text content

messageElement.textContent = "Message changed using textContent";

// Change inner HTML

messageElement.innerHTML += "<br>Added using innerHTML.";

// Apply styles

messageElement.style.color = "blue";

messageElement.style.fontSize = "1.2em";
}


function addNewElement() {

    let contentDiv = document.querySelector("#content");
    
    let newElement = document.createElement("p"); 
    
    newElement.textContent = "This is a new paragraph added dynam";
    
    newElement.classList.add("highlight"); // Adding a CSS class
    
    contentDiv.appendChild(newElement);
}







