// app.js
document.addEventListener('DOMContentLoaded', () => {
    initMap();
});

function initMap() {
    const map = L.map('google-map').setView([-31.5347, -68.5207], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
map.invalidateSize(); // ¡Forzar actualización!

 

    // Opcional: Agregar marcador de usuario si hay geolocalización
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const pos = {
                lat: position.coords.latitude,
                lng: position.coords.longitude,
            };

            L.marker(pos).addTo(map)
                .bindPopup('Tu ubicación')
                .openPopup();

            map.setView(pos, 15);
        });
    }

    // 👇 También puedes escuchar cambios de tamaño de ventana
    window.addEventListener('resize', () => {
        setTimeout(() => {
            map.invalidateSize();
        }, 200);
    });
}