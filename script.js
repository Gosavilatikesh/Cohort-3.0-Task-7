const taskForm = document.querySelector(".task-form")
const addBtn = document.querySelector("#add-btn")
const form = document.querySelector("form")
const taskCard = document.querySelector(".tasks-container")
const updateInfo = document.querySelector("#add-btn")

const taskStats = document.querySelector("#total-tasks")

const taskArr = []
let editTasks = null;

let ui = () => {
    taskCard.innerHTML = "";
    taskArr.forEach((elem ,index) => {
        taskCard.innerHTML += `<div class="task-card">
          <div class="task-info">
            <h3>${elem.title}</h3>
            <span class="category">${elem.category}</span>
          </div>

          <div class="task-actions">
            <button onclick="editTask('${elem.title}')" class="edit-btn">Edit</button>
            <button class="complete-btn">Complete</button>
            <button onclick="deleteProduct(${index})" class="delete-btn">Delete</button>
          </div>
        </div>`
    })
}


form.addEventListener('submit', (event) => {
    event.preventDefault()
    let title = event.target[0].value;
    let category = event.target[1].value;
    
    let obj = {
        id: Date.now(), 
        title,
        category,
    }

    if(title.trim() === "" || category.trim() === "") return;

    if(editTasks !== null){
        taskArr[editTasks] = obj;
        editTasks = null;
        addBtn.textContent = "Add Task";
    }else{
        taskArr.push(obj) 
    }


    ui();
    console.log(taskArr);
    form.reset();
})


const editTask = (name) => {
    addBtn.textContent = "Update";
    let task = taskArr.find((elem) => elem.title === name);
    editTasks = taskArr.findIndex((elem) => elem.title === name);

    form[0].value = task.title;
    form[1].value = task.category;
    
}

const deleteProduct = (index) => {
    taskArr.splice(index, 1);
    ui();
    updateStats();
}



