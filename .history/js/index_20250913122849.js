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


// Select elements
const taskInput = document.getElementById('task-input');
const taskDate = document.getElementById('task-date');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const filterBtns = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Functions
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks(filter = 'all') {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        if (filter === 'completed' && !task.completed) return;
        if (filter === 'pending' && task.completed) return;

        const li = document.createElement('li');
        li.className = 'task-item' + (task.completed ? ' completed' : '');
        
        li.innerHTML = `
            <div class="task-info">
                <span>${task.name}</span>
                <small>${task.dueDate}</small>
            </div>
            <div class="task-actions">
                <button class="complete-btn">✔</button>
                <button class="edit-btn">✎</button>
                <button class="delete-btn">🗑</button>
            </div>
        `;

        // Complete task
        li.querySelector('.complete-btn').addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks(getActiveFilter());
        });

        // Edit task
        li.querySelector('.edit-btn').addEventListener('click', () => {
            const newName = prompt('Edit task name:', task.name);
            if (newName) {
                tasks[index].name = newName;
                saveTasks();
                renderTasks(getActiveFilter());
            }
        });

        // Delete task
        li.querySelector('.delete-btn').addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this task?')) {
                tasks.splice(index, 1);
                saveTasks();
                renderTasks(getActiveFilter());
            }
        });

        taskList.appendChild(li);
    });
}

function getActiveFilter() {
    return document.querySelector('.filter-btn.active').dataset.filter;
}

// Event listeners
addTaskBtn.addEventListener('click', () => {
    const name = taskInput.value.trim();
    const dueDate = taskDate.value;
    if (!name) {
        alert('Please enter a task name!');
        return;
    }
    tasks.push({ name, dueDate, completed: false });
    taskInput.value = '';
    taskDate.value = '';
    saveTasks();
    renderTasks(getActiveFilter());
});

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTasks(btn.dataset.filter);
    });
});

// Initialize
document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
renderTasks();


