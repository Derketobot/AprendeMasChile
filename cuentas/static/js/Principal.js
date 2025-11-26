/**
 * Función que muestra un mensaje de bienvenida al hacer clic en un rol.
 * En la aplicación real, esta función iniciaría el proceso de Login.
 */
function showWelcome(role) {
    // 1. Obtener el elemento HTML donde se mostrará el mensaje
    const messageElement = document.getElementById('welcomeMessage');
    
    // 2. Definir mensajes personalizados
    let messageText = '';

    switch (role) {
        case 'Profesor':
            messageText = `¡Bienvenido(a), ${role}! Preparado para crear y asignar módulos personalizados (Objetivo Específico 1).`;
            break;
        case 'Alumno':
            messageText = `¡Hola! Acceso simple con código/QR. ¡Vamos a aprender jugando y a ganar insignias! (Objetivo Específico 2).`;
            break;
        case 'Apoderado':
            messageText = `¡Gracias por apoyar! Revise su resumen semanal para fomentar la interacción con la escuela (Objetivo Específico 3).`;
            break;
        default:
            messageText = 'Selecciona tu perfil para comenzar.';
    }

    // 3. Mostrar el mensaje
    messageElement.innerHTML = `<p><strong>${messageText}</strong></p>`;
    messageElement.style.backgroundColor = role === 'Alumno' ? '#ffeeba' : '#d4edda'; // Color de fondo distinto para Alumno (Gamificación)
}

// Inicializar con un mensaje genérico al cargar la página (opcional)
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('welcomeMessage').innerHTML = "<p>¡Haz clic en tu rol para empezar!</p>";
});