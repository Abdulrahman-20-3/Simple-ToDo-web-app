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
const searchInput = document.getElementById('searchInput');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Save tasks
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add Task
addTaskBtn.addEventListener('click', () => {
  const name = taskInput.value.trim();
  const dueDate = dueDateInput.value;

  if (!name) return alert('Please enter a task name');

  tasks.push({ id: Date.now(), name, dueDate, completed: false });
  saveTasks();
  renderTasks(getActiveFilter(), searchInput.value);
  taskInput.value = '';
  dueDateInput.value = '';
});

// Render Tasks
function renderTasks(filter = 'all', search = '') {
  taskList.innerHTML = '';

  let filtered = tasks;

  if (filter === 'completed') filtered = filtered.filter(t => t.completed);
  else if (filter === 'pending') filtered = filtered.filter(t => !t.completed);

  if (search) filtered = filtered.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';

    if (task.dueDate && !task.completed) {
      const today = new Date().toISOString().split('T')[0];
      if (task.dueDate < today) li.style.backgroundColor = '#ffd6d6'; // overdue
    }

    li.innerHTML = `
      <span>${task.name} ${task.dueDate ? '- ' + task.dueDate : ''}</span>
      <div>
        <button onclick="toggleComplete(${task.id})"><i class="fa fa-check"></i></button>
        <button onclick="editTask(${task.id})"><i class="fa fa-pen"></i></button>
        <button onclick="deleteTask(${task.id})"><i class="fa fa-trash"></i></button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Toggle Complete
function toggleComplete(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveTasks();
  renderTasks(getActiveFilter(), searchInput.value);
}

// Edit Task
function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newName = prompt('Edit task:', task.name);
  if (newName && newName.trim() !== '') {
    task.name = newName.trim();
    saveTasks();
    renderTasks(getActiveFilter(), searchInput.value);
  }
}

// Delete Task
function deleteTask(id) {
  if (!confirm('Delete this task?')) return;
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks(getActiveFilter(), searchInput.value);
}

// Filter
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTasks(btn.getAttribute('data-filter'), searchInput.value);
  });
});

// Search
searchInput.addEventListener('input', () => {
  renderTasks(getActiveFilter(), searchInput.value);
});

function getActiveFilter() {
  return document.querySelector('.filter-btn.active').getAttribute('data-filter');
}

// Initial render
renderTasks();
