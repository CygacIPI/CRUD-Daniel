const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Función para verificar si hay sesión antes de mostrar nada
async function verificarSesion() {
    const res = await fetch('/api/tareas');
    if (res.status === 401) {
        // Si el servidor dice que no hay sesión, mandamos al login
        window.location.href = 'login.html';
    } else {
        cargarTareas(); // Si todo está bien, cargamos los datos
    }
}

verificarSesion();

// Cargar tareas al abrir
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