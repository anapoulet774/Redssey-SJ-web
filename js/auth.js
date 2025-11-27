// auth.js
function toggleLogin() {
    const user = prompt("Ingrese su nombre de usuario:");
    if (user === "Ana Poulet") {
        alert("Bienvenido, Ana Poulet. Ahora puedes marcar y borrar zonas peligrosas.");
        document.getElementById('mark-danger-zone').style.display = 'block';
        document.getElementById('delete-danger-zone').style.display = 'block';
    } else {
        alert("Bienvenido, " + user);
        document.getElementById('mark-danger-zone').style.display = 'none';
        document.getElementById('delete-danger-zone').style.display = 'none';
    }
}

function showMarkZoneForm() {
    document.getElementById('mark-zone-form').style.display = 'block';
}

function hideMarkZoneForm() {
    document.getElementById('mark-zone-form').style.display = 'none';
}