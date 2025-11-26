// Datos simulados del alumno
const studentProfile = {
    name: "Carlitos M.",
    avatar: "🐻" // Carácter para simular un avatar
};

// Módulos asignados por el profesor (RF02)
const assignedTasks = [
    { id: 1, title: "Lenguaje: La Letra M", subject: "Lenguaje", status: "Pendiente" },
    { id: 2, title: "Matemática: Resta Fácil", subject: "Matemática", status: "Pendiente" },
    { id: 3, title: "Historia: Días de la Semana", subject: "Historia", status: "Completado" }
];

// Recompensas iniciales o ganadas
let earnedBadges = [
    { name: "Súper Lector", icon: "📖" },
    { name: "Pensador Lógico", icon: "🧠" }
];

// Función principal que se ejecuta al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    loadProfile();
    loadTasks();
    loadRewards();
});

// 1. Cargar el perfil (incluyendo el Avatar)
function loadProfile() {
    const profileElement = document.getElementById('user-profile');
    profileElement.innerHTML = `
        <span class="avatar">${studentProfile.avatar}</span>
        <span class="user-name">${studentProfile.name}</span>
    `;
}

// 2. Cargar las tareas asignadas
function loadTasks() {
    const taskContainer = document.getElementById('pending-tasks');
    taskContainer.innerHTML = '';

    const pendingTasks = assignedTasks.filter(task => task.status === 'Pendiente');

    if (pendingTasks.length === 0) {
        taskContainer.innerHTML = '<p style="text-align: center; color: #00b894;">🎉 ¡Felicidades, no tienes tareas pendientes! ¡Sigue jugando!</p>';
        return;
    }

    pendingTasks.forEach(task => {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.innerHTML = `
            <h3>${task.title}</h3>
            <p>Materia: <strong>${task.subject}</strong></p>
            <button class="start-button" onclick="startModule(${task.id}, '${task.title}')">Empezar Juego</button>
        `;
        taskContainer.appendChild(card);
    });
}

// 3. Simulación de inicio de módulo y finalización exitosa
function startModule(taskId, moduleTitle) {
    alert(`Iniciando módulo: "${moduleTitle}". ¡Mucha suerte!`);
    
    // Simular que el alumno termina el módulo con éxito después de un tiempo
    setTimeout(() => {
        // Ejecutar el Criterio de Aceptación de RF03
        awardBadge(moduleTitle);
        // Recargar las tareas para que el módulo desaparezca
        // (En una aplicación real, esto se haría tras una llamada a la API)
        alert(`¡Felicidades! Completaste "${moduleTitle}". ¡Has ganado una nueva insignia!`);
        loadTasks(); 
    }, 1000); // 1 segundo de simulación
}

// 4. Otorgar Insignias (Gamificación - RF03)
function awardBadge(moduleCompleted) {
    let newBadge = { name: "Medalla Misteriosa", icon: "⭐" }; // Insignia predeterminada
    
    if (moduleCompleted.includes("Lenguaje")) {
        newBadge = { name: "Genio de Letras", icon: "✍️" };
    } else if (moduleCompleted.includes("Matemática")) {
        newBadge = { name: "As de Números", icon: "➕" };
    }
    
    // Verificar si la insignia ya existe antes de añadirla (no competitiva)
    if (!earnedBadges.some(badge => badge.name === newBadge.name)) {
        earnedBadges.push(newBadge);
        loadRewards();
    }
}

// 5. Cargar la galería de recompensas
function loadRewards() {
    const galleryContainer = document.getElementById('rewards-gallery');
    galleryContainer.innerHTML = '';
    
    earnedBadges.forEach(badge => {
        const card = document.createElement('div');
        card.className = 'badge-card';
        card.innerHTML = `
            <span class="badge-icon">${badge.icon}</span>
            <span class="badge-name">${badge.name}</span>
        `;
        galleryContainer.appendChild(card);
    });
}