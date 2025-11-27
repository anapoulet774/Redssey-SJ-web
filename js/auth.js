// auth.js
function toggleLogin() {
    const user = prompt("Ingrese su nombre de usuario:");
    if (user === "admin") {
        alert("Bienvenido, administrador. Ahora puedes marcar zonas peligrosas.");
        // Aquí puedes añadir funcionalidades adicionales para el administrador
    } else {
        alert("Bienvenido, " + user);
    }
}