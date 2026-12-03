import { curso, estudiantes } from "./datos.js";
import crearEstudianteNuevo from "./datos.js";
import { reporte } from "./calculos.js";

const nuevo = crearEstudianteNuevo(estudiantes[0]);

const todos = [...estudiantes, nuevo];

document.querySelector("#curso").textContent = `Curso: ${curso}`;

const lista = document.querySelector("#reportes");

console.log(`Curso: ${curso}`);

todos.forEach((estudiante) => {
    const resultado = reporte(estudiante);

    console.log(resultado);

    const item = document.createElement("li");
    item.textContent = resultado;

    lista.appendChild(item);
});

document.querySelector("#cantidad").textContent =
    `Total de estudiantes: ${todos.length}`;
