const taskList = document.querySelector(".task-list")
const addBtn = document.querySelector(".add")
const newListItem = document.createElement('li')
const createDeleteBtn = document.createElement("button")
const deleteBtn =document.querySelectorAll(".delete")
const inputElement = document.querySelector("#task")
const inputValue = inputElement.value

console.log(inputValue)




//Generate Date on Page
const currentDate = new Date();
const formattedDate = currentDate.toLocaleDateString();
document.getElementById("date").innerHTML = formattedDate;


//Add a new task
function addTask (){
    newListItem.className = "task-item"
    newListItem.innerHTML= "Task Goes here"
    
    taskList.appendChild(newListItem)
    createDeleteBtn.className= "delete"
    createDeleteBtn.innerHTML= "-"
    
    newListItem.appendChild(createDeleteBtn)
    

}



function deleteTask(){
    taskList.removeChild(".newListItem")

}