let tareas = [];

function cargarTareas() {
    const tareasGuardadas = localStorage.getItem('tareas');
    if (tareasGuardadas) {
        tareas = JSON.parse(tareasGuardadas);
        mostrarTareas();
    }
}

function guardarTareas() {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

function mostrarTareas() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    tareas.forEach((tarea, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        
        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${tarea.completada ? 'checked' : ''} 
                   onchange="toggleCompletada(${index})">
            <span class="task-text ${tarea.completada ? 'completed' : ''}">${tarea.texto}</span>
            <div class="task-actions">
                <button class="edit-btn" onclick="editarTarea(${index})">✏️</button>
                <button class="delete-btn" onclick="eliminarTarea(${index})">🗑️</button>
            </div>
        `;
        
        taskList.appendChild(li);
    });
}

function agregarTarea() {
    const input = document.getElementById('taskInput');
    const texto = input.value.trim();

    if (texto === '') {
        alert('Por favor escribe una tarea');
        return;
    }

    tareas.push({
        texto: texto,
        completada: false
    });

    guardarTareas();
    mostrarTareas();
    
    input.value = '';
    input.focus();
}

function eliminarTarea(index) {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
        tareas.splice(index, 1);
        guardarTareas();
        mostrarTareas();
    }
}

function editarTarea(index) {
    const nuevoTexto = prompt('Editar tarea:', tareas[index].texto);
    
    if (nuevoTexto !== null && nuevoTexto.trim() !== '') {
        tareas[index].texto = nuevoTexto.trim();
        guardarTareas();
        mostrarTareas();
    }
}

function toggleCompletada(index) {
    tareas[index].completada = !tareas[index].completada;
    guardarTareas();
    mostrarTareas();
}

document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregarTarea();
    }
});

window.onload = cargarTareas;