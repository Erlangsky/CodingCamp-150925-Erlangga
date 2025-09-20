let form = document.getElementById("todoForm");
let taskInput = document.getElementById("taskInput");
let dateInput = document.getElementById("dateInput");
let taskList = document.getElementById("taskList");

let filterDate = document.getElementById("filterDate");
let clearFilter = document.getElementById("clearFilter");

let deleteAllBtn = document.getElementById("deleteAllBtn");


form.addEventListener("submit", function (e) {
    e.preventDefault();

    let taskText = taskInput.value.trim();
    let taskDate = dateInput.value;

    if (taskText === "" || taskDate === "") {
        alert("Please enter task and date!");
        return;
    }

    let li = document.createElement("li");
    li.setAttribute("data-date", taskDate);

    let span = document.createElement("span");
    span.innerText = taskText + " - " + taskDate;
    li.appendChild(span);

    li.addEventListener("click", function () {
        if (li.className === "completed") {
            li.className = "";
        } else {
            li.className = "completed";
        }
    });

    let delBtn = document.createElement("button");
    delBtn.innerText = "X";
    delBtn.className = "delete-btn";
    delBtn.onclick = function () {
        taskList.removeChild(li);
    };

    li.appendChild(delBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    dateInput.value = "";
});

filterBtn.addEventListener("click", function(){
    filterDate.showPicker(); // buka date picker di browser modern
});

filterDate.addEventListener("change", function(){
    let selectedDate = filterDate.value;
    let tasks = taskList.getElementsByTagName("li");
    for(let i = 0; i < tasks.length; i++){
        let task = tasks[i];
        if(selectedDate === "" || task.getAttribute("data-date") === selectedDate){
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }
    }
});

function updateDeleteAllBtn() {
    let tasks = taskList.getElementsByTagName("li");
    if (tasks.length > 1) {
        deleteAllBtn.style.display = "block";
    } else {
        deleteAllBtn.style.display = "none";
    }
}

form.addEventListener("submit", function(e){
    e.preventDefault();

    updateDeleteAllBtn();
});

taskList.addEventListener("click", function(e){
    if (e.target.classList.contains("delete-btn")) {
        updateDeleteAllBtn();
    }
});

deleteAllBtn.addEventListener("click", function(){
    taskList.innerHTML = "";
    deleteAllBtn.style.display = "none";
});

