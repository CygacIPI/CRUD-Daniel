const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

async function verificarSesion() {
    const res = await fetch('/api/tareas');
    if (res.status === 401) {
        window.location.href = 'login.html';
    } else {
        cargarTareas(); 
    }
}

verificarSesion();

async function cargarTareas() {
    const res = await fetch('/api/tareas');
    if (res.status === 401) window.location.href = 'login.html'; // Si no hay sesión, al login
    const tareas = await res.json();
    taskList.innerHTML = '';
    tareas.forEach(t => renderTarea(t));
}

async function agregarTarea() {
    const texto = taskInput.value;
    if (!texto) return;
    const res = await fetch('/api/tareas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto })
    });
    cargarTareas();
    taskInput.value = '';
}

async function eliminarTarea(id) {
    await fetch(`/api/tareas/${id}`, { method: 'DELETE' });
    cargarTareas();
}

function renderTarea(tarea) {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = `
        <span class="task-text">${tarea.texto}</span>
        <div class="task-actions">
            <button class="delete-btn" onclick="eliminarTarea(${tarea.id})">Borrar</button>
        </div>
    `;
    taskList.appendChild(li);
}

cargarTareas();