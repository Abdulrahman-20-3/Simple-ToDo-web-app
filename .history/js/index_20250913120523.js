/*
-------------------------------------Project Plan-------------------------------------
* Project Name: To Do List Application
* Project Description: A simple web application to manage a to-do list with features to add,
 edit, delete, and mark tasks as completed.
* Project Goal: The goal of this project is to create a web application that allows users to manage
 a to-do list. The application should have features to add, edit, delete, and mark tasks as completed.
* Project Inputs:
    - User inputs for task details (task name, due date)
    - User actions (add, edit, delete, mark as completed)
* Project Outputs:
    - Updated to-do list displayed on the web page
    - Task filtering options (all, completed, pending)

* Project Tasks:
    1. Set up the project structure (HTML, CSS, JS files)
    2. Implement the user interface (UI) for the to-do list 
    3. Develop the functionality to add tasks 
    4. Implement task editing capabilities
    5. Add the ability to delete tasks 
    6. Implement task completion functionality 
    7. Add task filtering options
    8. Test the application for bugs and issues
    9. Deploy the application to GitHub Pages
*/

const taskInput = document.getElementById('taskInput');
const dueDateInput = document.getElementById('dueDate');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');

let tasks = [];


addTaskBtn.addEventListener('click', () => {
    const taskName = taskInput.value.trim();
    const dueDate = dueDateInput.value;

    if (!taskName) {
        alert('Please enter a task name');
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        dueDate: dueDate,
        completed: false
    };

    tasks.push(task);
    renderTasks();
    taskInput.value = '';
    dueDateInput.value = '';
});


function renderTasks(filter = 'all') {
    taskList.innerHTML = '';

    let filteredTasks = tasks;
    if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (filter === 'pending') {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        li.innerHTML = `
            <span>${task.name} ${task.dueDate ? '- ' + task.dueDate : ''}</span>
            <div>
                <button onclick="toggleComplete(${task.id})">✔</button>
                <button onclick="editTask(${task.id})">✏️</button>
                <button onclick="deleteTask(${task.id})">🗑️</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}


function toggleComplete(id) {
    tasks = tasks.map(task => task.id === id ? {...task, completed: !task.completed} : task);
    renderTasks(getActiveFilter());
}


function editTask(id) {
    const task = tasks.find(task => task.id === id);
    const newName = prompt('Edit task name:', task.name);
    if (newName !== null && newName.trim() !== '') {
        task.name = newName.trim();
        renderTasks(getActiveFilter());
    }
}


function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks(getActiveFilter());
}


filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTasks(btn.getAttribute('data-filter'));
    });
});

function getActiveFilter() {
    return document.querySelector('.filter-btn.active').getAttribute('data-filter');
}



