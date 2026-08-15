const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const tasksCount = document.getElementById('tasks-count');
const clearAllBtn = document.getElementById('clear-all');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  updateCount();
}

function updateCount() {
  const count = tasks.length;
  tasksCount.textContent = `${count} tâche${count > 1 ? 's' : ''}`;
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;

    li.innerHTML = `
      <span>${task.text}</span>
      <button class="delete-task" data-index="${index}">&times;</button>
    `;

    // Toggle Terminé
    li.querySelector('span').addEventListener('click', () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    // Supprimer
    li.querySelector('.delete-task').addEventListener('click', () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });
  updateCount();
}

// Ajouter une tâche
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (text !== '') {
    tasks.push({ text: text, completed: false });
    saveTasks();
    renderTasks();
    taskInput.value = '';
  }
});

// Tout effacer
clearAllBtn.addEventListener('click', () => {
  if (confirm('Voulez-vous supprimer toutes les tâches ?')) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
});

// Chargement initial
renderTasks();
