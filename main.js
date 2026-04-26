import {TodoList, toDolistItem} from "./function.js";

const listTask = new TodoList(document.querySelector('.tasks'))
const input = document.querySelector("input")
const taskDoBtn = document.querySelector('.do')
const taskNotDoBtn = document.querySelector('.notDo')
const taskAll = document.querySelector('.all')

document.addEventListener('delete', e => {
    
    listTask.list.splice(e.target.getAttribute("name") * 1, 1)
    listTask.onUpdate(listTask.list)
    
})
document.querySelector('.btn-1').addEventListener('click', (event) => {
    event.preventDefault()
    const title = input.value.trim()
    if (title === ''){
        alert('Le titre ne dois pas etre vide')
        return
    }
    const task = new toDolistItem (title)
    input.value = ''
    listTask.addTask(task)
    taskAll.dispatchEvent(new Event('click'))
    listTask.onUpdate(listTask.list)
})


taskNotDoBtn.addEventListener('click', event => {
    event.currentTarget.parentElement.querySelector('.active').classList.remove('active')
    event.currentTarget.classList.toggle('active')

    listTask.list.forEach(t => {
        if (t.isDo){
            document.getElementById(`task${listTask.list.indexOf(t)}`).style.display = 'none'
        }else {
            document.getElementById(`task${listTask.list.indexOf(t)}`).style.display = 'block'

        }
    })
})
taskDoBtn.addEventListener('click', event => {
    event.currentTarget.parentElement.querySelector('.active').classList.remove('active')
    event.currentTarget.classList.toggle('active')

    listTask.list.forEach(t => {
        if (!t.isDo){
            document.getElementById(`task${listTask.list.indexOf(t)}`).style.display = 'none'
        }else {
            document.getElementById(`task${listTask.list.indexOf(t)}`).style.display = 'block'

        }
    })
})
taskAll.addEventListener('click', event => {
    event.currentTarget.parentElement.querySelector('.active').classList.remove('active')
    event.currentTarget.classList.toggle('active')
    listTask.list.forEach(t => {    
        document.getElementById(`task${listTask.list.indexOf(t)}`).style.display = 'block'
    })
})

