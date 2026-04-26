
/**
 * @param {string} tagName
 * @param {Object} attribute
 * @return {HTMLElement}
 */
function createElementWithAttributes (tagName, attribute) {
    const element = document.createElement(tagName)

    for (let [key, value] of Object.entries(attribute)) {
        element.setAttribute(key, value)
    }
    return element
}

/**
 * @typedef {toDolistItem}
 */
export class toDolistItem {
    static #index = 0
    #check = undefined
    taskElement = undefined
    constructor (title) {
        this.title = title
        this.id = toDolistItem.#index++
        
        const form = createElementWithAttributes('form', {
            id: `task${this.id}`,
            name: `${this.id}`
            
        })  
        const checkBox = createElementWithAttributes('input', {
            for: `task${this.id}`,
            type: 'checkbox'
        }) 
        const label = createElementWithAttributes('label', {
            for: `task${this.id}`
        })
        const button = createElementWithAttributes('input', {
            for: `task${this.id}`,
            type: 'reset',
            value: 'Supprimer'
        })
        form.append(checkBox, label, button)
        form.addEventListener('delete', e => {console.log('Une tache va etre surprime')})
        this.#check = checkBox
        this.taskElement = form
        label.innerText = title
        button.addEventListener('click', ()=> {
            form.dispatchEvent(
                new CustomEvent('delete', {
                    bubbles: true
                })
            )
            form.remove()

            
        })
    }

    /**
     * indicate if the task is to or not.
     * @return {boolean}
     */
    get isDo (){
        return this.#check.checked
    }
}

/**
 * @typedef {TodoList}
 */
export class TodoList {
    list = []
    #element = undefined
    /**
     * 
     * @param {HTMLElement} element 
     */
    constructor (element) {
        this.#element = element
        const tasks = localStorage.getItem('taks')?.toString()
        if (tasks)
            this.list = JSON.parse(tasks)
    }

    
    addTask(task){
        this.#element.prepend(task.taskElement)
        this.list.push(task)
        this.onUpdate(this.list)
    }

    /**
     * remove the t task in the todolists
     * @param {toDolistItem} t 
     */
    removeTask (task) {
        i = this.list.indexOf(task)
    }

    /**
     * @param {toDolistItem[]} item
     */
    onUpdate (item) {
        localStorage.setItem('tasks', JSON.stringify(item))
    }

}