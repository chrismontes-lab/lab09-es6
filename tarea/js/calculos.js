export const promedio = (...notas) => {
    return notas.reduce((suma, nota) => suma + nota, 0) / notas.length;
};

export const estado = (nota, minima = 13) => {
    return nota >= minima ? "Aprobado" : "Desaprobado";
};

export const reporte = ({ nombre, notas }) => {
    const prom = promedio(...notas);

    return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};
