document.addEventListener('DOMContentLoaded', () => {
    // Referencias de Entradas
    const inputNombre = document.getElementById('inputNombre');
    const inputCurso = document.getElementById('inputCurso');
    const inputFecha = document.getElementById('inputFecha');

    // Referencias de Salidas (Certificado)
    const displayNombre = document.getElementById('displayNombre');
    const displayCurso = document.getElementById('displayCurso');
    const displayFecha = document.getElementById('displayFecha');

    // Función para actualizar nombre
    inputNombre.addEventListener('input', () => {
        displayNombre.innerText = inputNombre.value.toUpperCase() || "NOMBRE DEL ESTUDIANTE";
    });

    // Función para actualizar curso
    inputCurso.addEventListener('input', () => {
        displayCurso.innerText = inputCurso.value.toUpperCase() || "NOMBRE DEL CURSO";
    });

    // Función para actualizar fecha con formato legible
    inputFecha.addEventListener('change', () => {
        if (inputFecha.value) {
            const opciones = { day: 'numeric', month: 'long', year: 'numeric' };
            const fechaObj = new Date(inputFecha.value);
            // Corregimos desfase de zona horaria al usar input date
            fechaObj.setMinutes(fechaObj.getMinutes() + fechaObj.getTimezoneOffset());
            
            displayFecha.innerText = fechaObj.toLocaleDateString('es-ES', opciones);
        } else {
            displayFecha.innerText = "FECHA DE EMISIÓN";
        }
    });
});