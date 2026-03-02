//variables

const addTask = document.querySelector('#add_task')
const taskConteiner = document.querySelector('#task_conteiner')

const inputTask = document.querySelector('#input_task')

//Event Listener for Add Button
addTask.addEventListener('click', function(){
    let task = document.createElement('div')
    task.classList.add('task')

    let li = document.createElement('li')
    li.innerText = `${inputTask.value}`
    task.append(li)

    let checkBtn = document.createElement('button')
    checkBtn.innerHTML = '<i class="fa-solid fa-check">✓</li>'
    checkBtn.classList.add('checkTask')
    task.append(checkBtn)

    let deleteBtn = document.createElement('button')
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash-can">⨂</li>'
    deleteBtn.classList.add('deleteTask')
    task.append(deleteBtn)

    if(inputTask.value === ""){
        alert('Please! Enter a task')
    } else{
        taskConteiner.append(task)
    }

    inputTask.value = ""

    checkBtn.addEventListener('click', ()=>{
        checkBtn.parentElement.style.textDecoration = 'line-through'
    })
    
    deleteBtn.addEventListener('click', (e)=>{
        let target = e.target
        target.parentElement.parentElement.remove()
    })
})