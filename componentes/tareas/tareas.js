export function crearTarea(texto, index, renderizar) {
    let tarea = document.createElement('section');
    tarea.className = "tarea";

    let span = document.createElement('span');
    span.textContent = texto;
    tarea.appendChild(span);

    let btnEliminar = document.createElement('button');
    btnEliminar.className = "eliminar"
    btnEliminar.addEventListener("click", () => {
        let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
        tareas.splice(index, 1);
        localStorage.setItem("tareas", JSON.stringify(tareas));
        renderizar();
    });
    
    tarea.appendChild(btnEliminar);

    return tarea;
}
