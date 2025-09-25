const taskInput = document.getElementById("task-input");
const listOfTasks = document.getElementById("list-of-tasks");

document.getElementById("addtask").addEventListener("click", function(event) {
    event.preventDefault(); 
    adding();
});


function adding() {
    if (taskInput.value === '') {
        alert("Empty task");
    } else {
        let li = document.createElement("li");
        li.innerHTML = taskInput.value;
        listOfTasks.appendChild(li);
    }
    taskInput.value = '';
}

listOfTasks.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){e.target.classList.toggle("checked");

    }
});