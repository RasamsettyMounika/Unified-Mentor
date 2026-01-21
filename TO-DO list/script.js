// get elements
var input = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var list = document.getElementById("taskList");

// when Add button is clicked
addBtn.onclick = function () {

    // get input text
    var task = input.value;

    // if input is empty
    if (task == "") {
        alert("Please enter a task");
        return;
    }

    // create list item
    var li = document.createElement("li");
    li.innerText = task;

    // create delete button
    var delBtn = document.createElement("button");
    delBtn.innerText = "Delete";

    // delete task
    delBtn.onclick = function () {
        li.remove();
    };

    // add delete button to list item
    li.appendChild(delBtn);

    // add task to bottom of list
    list.appendChild(li);

    // clear input box
    input.value = "";
};
