let todoarray = [
    {task:"coding",time:"06:00 am"},
    {task:"studying",time:"09:00 am"},
    {task:"playing Games",time:"10:00 am"},
    {task:"reading books",time:"12:00 pm"},
    {task:"Tech content",time:"04:00 pm"},
];

function display(){
    let trs="";
    for (let ind in todoarray){
        trs+= `
        <tr>
            <td>${todoarray[ind].task}</td>
            <td>${todoarray[ind].time}</td>
            <td><button onclick="deleteTask(${ind})" class="btn btn-danger btn-md">Delete</button></td>
            <td><button class="btn btn-primary btn-md"
                    data-bs-toggle="modal"
                    data-bs-target="#staticBackdrop"
                    onclick="EditTask(${ind})">Edit</button>
</td>

        </tr>`;
    }

    document.getElementById("ref").innerHTML = `
    <table class="table table-bordered table-striped">
        ${trs}
    </table>`;
}
display();

function deleteTask(i){
    todoarray.splice(i,1);
    display();
}
function addtask(e){
    e.preventDefault();

    let myform = document.forms.form1;

    let task1 = myform.Tasktext.value.trim();
    let time1 = myform.Timetext.value.trim();

    if (task1 === "" || time1 === "") {
        alert("Please fill in both fields!");
        return;
    }

    todoarray.push({task: task1, time: time1});
    display();

    myform.reset();
}

let ei = -1;

function EditTask(i) {
    ei = i;
    document.getElementById("editTask").value = todoarray[i].task;
    document.getElementById("editTime").value = todoarray[i].time;
}

function saveChanges() {
    let newTask = document.getElementById("editTask").value.trim();
    let newTime = document.getElementById("editTime").value.trim();

    if(newTask === "" || newTime === ""){
        alert("Please enter both fields!");
        return;
    }

    todoarray[ei] = { task: newTask, time: newTime };
    display();
}
function clearAdd(){
    document.getElementById("Tasktext").value="";
    document.getElementById("Timetext").value="";
}
