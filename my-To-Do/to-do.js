const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value === ""){
        alert("You must enter a task");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        // adding delete icon at the end of the list
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}
listContainer.addEventListener("click", event =>{
    if(event.target.tagName ==="LI"){
        event.target.classList.toggle("checked");
        saveData();
    }
    else if(event.target.tagName ==="SPAN"){
        event.target.parentElement.remove();
        saveData();
    }
}, false)

// SAVE DATA IN THE LOCAL STORAGE
function saveData(){
    localStorage.setItem("myData", listContainer.innerHTML);
}

// RETRIEVE SAVED DATA 
function showData(){
    listContainer.innerHTML = localStorage.getItem("myData");
}
showData();