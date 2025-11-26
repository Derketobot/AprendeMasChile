// Datos simulados de los alumnos para el dashboard y la asignación
const studentsData = [
    { id: 101, name: "Ana P. Soto", progress: "85%", assignedModules: 5, pending: 1, lastLogin: "Hoy" },
    { id: 102, name: "Benjamín R. Vera", progress: "60%", assignedModules: 7, pending: 3, lastLogin: "Hace 2 días" },
    { id: 103, name: "Carlos M. Díaz", progress: "95%", assignedModules: 4, pending: 0, lastLogin: "Hoy" },
    { id: 104, name: "Sofía G. Ruiz", progress: "72%", assignedModules: 6, pending: 2, lastLogin: "Ayer" }
];

// Función principal que se ejecuta al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    loadStudentProgress();
    populateStudentSelect();
    
    // Escuchar el evento de envío del formulario de asignación
    document.getElementById('assignment-form').addEventListener('submit', handleAssignment);
});

// 1. Cargar el progreso de los alumnos en el dashboard (Historia de Usuario)
function loadStudentProgress() {
    const listContainer = document.getElementById('student-list');
    listContainer.innerHTML = ''; // Limpiar el mensaje de "Cargando..."

    studentsData.forEach(student => {
        const card = document.createElement('div');
        card.className = 'student-card';
        card.innerHTML = `
            <strong>${student.name}</strong>
            <p><strong>Avance General:</strong> ${student.progress}</p>
            <p>Módulos Asignados: ${student.assignedModules}</p>
            <p>Módulos Pendientes: <span style="color: ${student.pending > 0 ? 'red' : 'green'};">${student.pending}</span></p>
            <p>Último Acceso: ${student.lastLogin}</p>
        `;
        listContainer.appendChild(card);
    });
}

// 2. Llenar el selector de alumnos para la asignación (RF02)
function populateStudentSelect() {
    const select = document.getElementById('student-select');
    studentsData.forEach(student => {
        const option = document.createElement('option');
        option.value = student.id;
        option.textContent = student.name;
        select.appendChild(option);
    });
}

// 3. Manejar el envío del formulario de asignación (RF02)
function handleAssignment(event) {
    event.preventDefault(); // Detener el envío de formulario tradicional
    
    const studentId = document.getElementById('student-select').value;
    const moduleName = document.getElementById('module-select').options[document.getElementById('module-select').selectedIndex].text;
    const statusMessage = document.getElementById('assignment-status');

    if (!studentId || moduleName.includes('-- Seleccione')) {
        statusMessage.textContent = 'ERROR: Debe seleccionar un alumno y un módulo.';
        statusMessage.style.color = 'red';
        return;
    }

    // Buscar el nombre del alumno para el mensaje de confirmación
    const student = studentsData.find(s => s.id == studentId);
    
    // Simulación del Criterio de Aceptación de RF02: La tarea se visualiza inmediatamente.
    statusMessage.textContent = `✅ Éxito: El módulo "${moduleName}" ha sido asignado a ${student.name}. Se visualiza inmediatamente en su escritorio.`;
    statusMessage.style.color = 'green';

    // Aquí iría la llamada real a la API para registrar la asignación.
    
    // Resetear el formulario después de 3 segundos
    setTimeout(() => {
        document.getElementById('assignment-form').reset();
        statusMessage.textContent = '';
    }, 3000);
}

// Función de simulación para descargar el reporte (Criterio de Aceptación de Historia de Usuario)
function downloadReport() {
    alert('Simulación de descarga: Generando reporte PDF de métricas de avance en tiempo real...');
}