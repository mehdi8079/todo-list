const taskInput = document.getElementById('taskInput');
const addBtn    = document.getElementById('addBtn');
const taskList  = document.getElementById('taskList');
const footer    = document.getElementById('footer');
const remaining = document.getElementById('remaining');
const clearDone = document.getElementById('clearDone');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateFooter() {
  const total = tasks.length;
  const done  = tasks.filter(t => t.done).length;
  remaining.textContent = `${total - done} از ${total} باقی‌مانده`;
  footer.style.display = total ? 'flex' : 'none';
}

function renderTask(task) {
  const li = document.createElement('li');
  if (task.done) li.classList.add('done');

  const span = document.createElement('span');
  span.className = 'text';
  span.textContent = task.text;
  span.onclick = () => toggleTask(task.id);

  const del = document.createElement('button');
  del.className = 'del';
  del.textContent = '✕';
  del.onclick = () => deleteTask(task.id);

  li.appendChild(span);
  li.appendChild(del);
  taskList.appendChild(li);
}

function render() {
  taskList.innerHTML = '';
  tasks.forEach(renderTask);
  updateFooter();
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, done: false });
  saveTasks();
  render();
  taskInput.value = '';
  taskInput.focus();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
clearDone.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  render();
});

render();
