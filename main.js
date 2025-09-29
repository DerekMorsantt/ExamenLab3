import { moduloTareas } from "./componentes/Tarea/tarea.js";

function main() {
    let section = document.createElement('section');
    section.appendChild(moduloTareas());
    return section;
}

document.body.appendChild(main());

