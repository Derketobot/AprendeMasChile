// Datos simulados del resumen semanal (Criterios de Aceptación)
const weeklyReportData = [
    { name: "Lenguaje: Consonantes Fáciles", status: "Completado", score: "9/10" },
    { name: "Matemática: Suma Simple (<10)", status: "Completado", score: "8/10" },
    { name: "Historia: Mi Comunidad", status: "Completado", score: "10/10" },
    { name: "Ciencias: Ciclo de Vida", status: "Pendiente", score: "N/A" }
];

// Función principal que se ejecuta al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    loadWeeklyReport();
});

// 1. Cargar el reporte semanal de los módulos
function loadWeeklyReport() {
    const reportContainer = document.getElementById('module-report');
    let completedCount = 0;

    if (weeklyReportData.length === 0) {
        document.getElementById('no-data').style.display = 'block';
        return;
    }

    reportContainer.innerHTML = ''; // Limpiar

    weeklyReportData.forEach(module => {
        const entry = document.createElement('div');
        entry.className = 'module-entry';
        
        let statusColor = module.status === 'Completado' ? 'green' : 'red';
        if (module.status === 'Completado') {
            completedCount++;
        }
        
        entry.innerHTML = `
            <strong>${module.name}</strong>
            <p>Estado: <span style="color: ${statusColor}; font-weight: bold;">${module.status}</span></p>
            <p>Puntuación: ${module.score}</p>
        `;
        reportContainer.appendChild(entry);
    });

    // Actualizar métricas clave
    document.getElementById('modulesCompleted').textContent = `${completedCount} de ${weeklyReportData.length}`;
    
    // Calcular avance general y actualizar
    const progress = Math.round((completedCount / weeklyReportData.length) * 100);
    document.getElementById('generalProgress').textContent = `${progress}%`;
}

// 2. Simulación de la acción de contacto (para promover el vínculo familiar)
function contactSchool() {
    alert('Se ha enviado una notificación al profesor(a) solicitando una reunión para discutir el plan de reforzamiento. Objetivo: Aumentar en un 30% la interacción entre familia y escuela.');
}