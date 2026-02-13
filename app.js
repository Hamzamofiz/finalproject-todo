function loadTasksFromDB() {
    const tasksRef = ref(database, "tasks");

    onValue(tasksRef, (snapshot) => {
        tasks = [];
        snapshot.forEach(child => {
            tasks.push({
                id: child.key,
                text: child.val().text
            });
        });
        renderTasks();
    });
}
loadTasksFromDB();

function addTask() {
    const input = document.getElementById('taskInput');
    const error = document.getElementById('error');
    const value = input.value.trim();

    if (value === '') {
        error.textContent = 'Task cannot be empty';
        return;
    }

    tasks.push({ id: Date.now(), text: value });
    input.value = '';
    error.textContent = '';
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById('taskList');
    list.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = task.text;

        const actions = document.createElement('div');
        actions.className = 'actions';

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.className = 'edit';
        editBtn.onclick = () => editTask(task.id);

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.className = 'delete';
        delBtn.onclick = () => deleteTask(task.id);

        actions.append(editBtn, delBtn);
        li.append(span, actions);
        list.appendChild(li);
    });
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newText = prompt('Edit task', task.text);

    if (newText === null) return;
    if (newText.trim() === '') {
        alert('Task cannot be empty');
        return;
    }

    task.text = newText.trim();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
};

function loadTasksFromDB() {
    const tasksRef = ref(database, "tasks");

    onValue(tasksRef, (snapshot) => {
        tasks = [];
        snapshot.forEach(child => {
            tasks.push({
                id: child.key,
                text: child.val().text
            });
        });
        renderTasks();
    });
}
loadTasksFromDB();

