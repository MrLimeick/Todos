let list = document.getElementById("task_list")
var tasks = []

let remainingText = document.getElementById("remaining")

function updateTasksInfo() {
    console.log("Обновляю!")
    let remaining = 0
    let completed = 0
    tasks.forEach(t => {
        if (t.completed) {
            completed++
        } else {
            remaining++
        }
    })

    task_completed_toggle.disabled = tasks.length < 1

    if (remaining < 1) {
        task_completed_toggle.innerHTML = "Отметить все задания как <b>не</b> выполненные"
    } else {
        task_completed_toggle.innerHTML = "Отметить все задания как выполненные"
    }

    clear_completed_tasks.disabled = completed < 1

    remainingText.textContent = remaining
}

function toggle_tasks() {
    var hasActiveTasks = !tasks.every(t => t.completed)

    // FIXME: Много раз вызывает updateTasksInfo
    tasks.forEach(t => t.completed = hasActiveTasks)
}

let task_completed_toggle = document.getElementById("task_completed_toggle")
task_completed_toggle.onclick = e => {
    toggle_tasks()
}

function clearCompletedTasks() {
    for (let i = tasks.length - 1; i >= 0; i--) {
        let task = tasks[i]
        if (!task.completed) continue

        task.remove()
    }
}

let clear_completed_tasks = document.getElementById("clear_completed_tasks")
clear_completed_tasks.disabled = true
clear_completed_tasks.onclick = e => {
    clearCompletedTasks()
}

function addTask(text) {
    let container = document.createElement("div")
    container.className = "task"

    let checkbox = document.createElement("div")
    checkbox.className = "task_checkbox"

    let span = document.createElement("span")
    span.className = "task_text"
    span.textContent = text

    let removeButton = document.createElement("img")
    removeButton.className = "task_remove"
    removeButton.src = "remove.svg"

    container.appendChild(checkbox)
    container.appendChild(span)
    container.appendChild(removeButton)

    let task = {
        checkbox: checkbox,
        span: span,
        container: container,

        removeButton: removeButton,

        get text() { return this.span.textContent },
        set text(v) {
            console.log(`Меняю название с ${span.textContent} на ${v}`)
            this.span.textContent = v
        },

        _completed: false,

        get completed() { return this._completed },
        set completed(v) {
            this._completed = v
            this.container.className = v ? "task checked" : "task"
            updateTasksInfo()
        },

        edit() {
            this.span.hidden = true
            this.removeButton.hidden = true

            let textbox = document.createElement("input")
            textbox.value = span.textContent
            textbox.style = "flex: 1;"
            textbox.onblur = e => {
                this.span.hidden = false
                this.removeButton.hidden = false
                this.text = textbox.value

                textbox.remove()
            }
            textbox.onkeypress = e => {
                if (e.key === "Enter") {
                    textbox.blur()
                }
            }

            this.container.appendChild(textbox)

            textbox.focus()
        },

        remove() {
            this.container.remove()
            tasks.splice(tasks.indexOf(this), 1)

            updateTasksInfo()
        }
    }

    console.log(task)
    tasks.push(task)

    checkbox.onclick = e => {
        task.completed = !task.completed
    };

    span.ondblclick = e => task.edit()
    removeButton.onclick = e => task.remove()
    list.appendChild(container)

    updateTasksInfo()
}

let input = document.getElementById("task_input")
input.onkeydown = e => {
    if (e.key === "Enter") {
        if (input.value === "") return;

        addTask(input.value)
        input.value = ""
    }
}