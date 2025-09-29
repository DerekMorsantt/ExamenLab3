export function formularioTareas(renderizar, guardarTareas) {
    let formulario = document.createElement('header');
    formulario.className = "form-tareas";

    let campoTarea = document.createElement('input');
    campoTarea.type = "text";
    campoTarea.className = "campo-tarea";
    campoTarea.placeholder = "Tarea";
    formulario.appendChild(campoTarea);

    let btnAñadir = document.createElement('button');
    btnAñadir.className = "agregar";
    btnAñadir.textContent = "Agregar";
    formulario.appendChild(btnAñadir);

    btnAñadir.addEventListener("click", () => {
        if (campoTarea.value.trim() === "") return;
        let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
        tareas.push(campoTarea.value.trim());
        guardarTareas(tareas);
        campoTarea.value = "";
        renderizar();
    });

    return formulario;
}
