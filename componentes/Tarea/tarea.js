import { formularioTareas } from "../formulario/formulario.js";
import { crearTarea } from "../tareas/tareas.js";
import { guardarTareas, obtenerTareas } from "../../control/miLocalStorage.js";

export function moduloTareas() {
    let modTarea = document.createElement('section');
    modTarea.className = "modulo";

    let lista = document.createElement('div');
    lista.className = "contenedor-tareas";
    modTarea.appendChild(lista);

    function renderizar() {
        let tareas = obtenerTareas();
        lista.innerHTML = "";

        tareas.forEach((texto, index) => {
            let TAREA = crearTarea(texto, index, renderizar);
            lista.appendChild(TAREA);
        });
    }

    let form = formularioTareas(renderizar, guardarTareas);
    modTarea.appendChild(form);

    renderizar();

    return modTarea;
}
