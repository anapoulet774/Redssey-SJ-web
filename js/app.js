// app.js
document.addEventListener('DOMContentLoaded', () => {
    initMap();
});

let map;
let dangerZones = [];
let drawnCircles = [];

function initMap() {
    map = L.map('google-map').setView([-31.5347, -68.5207], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Forzar redimensionamiento del mapa
    setTimeout(() => {
        map.invalidateSize();
    }, 100);

    // Escuchar cambios de tamaño de ventana para actualizar el mapa
    window.addEventListener('resize', () => {
        setTimeout(() => {
            map.invalidateSize();
        }, 200);
    });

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
            checkProximity(pos, map);
        }, () => {
            handleLocationError(true, map);
        });
    } else {
        handleLocationError(false, map);
    }

    // Cargar zonas peligrosas al iniciar el mapa
    dangerZones = loadDangerZones();
    dangerZones.forEach(zone => {
        drawDangerZone(zone.center, zone.radius);
    });
}

function addDangerZone() {
    map.on('click', onMapClick);
    alert("Haz clic en el mapa para marcar una zona peligrosa.");
}

function onMapClick(e) {
    const radius = parseInt(document.getElementById('radius').value, 10);
    if (isNaN(radius) || radius < 50) {
        alert("Por favor, ingresa un radio válido (mínimo 50 metros).");
        return;
    }

    const dangerZone = {
        center: e.latlng,
        radius: radius
    };

    drawDangerZone(dangerZone.center, dangerZone.radius);
    dangerZones.push(dangerZone);
    saveDangerZones(dangerZones);
    map.off('click', onMapClick);
    hideMarkZoneForm();
    alert("Zona peligrosa marcada correctamente.");
}

function drawDangerZone(center, radius) {
    const circle = L.circle(center, {
        color: '#ff0000',
        fillColor: '#ff0000',
        fillOpacity: 0.3,
        radius: radius
    }).addTo(map)
      .bindPopup(`Zona Peligrosa<br>Radio: ${radius} metros`)
      .openPopup();

    drawnCircles.push(circle);
}

function deleteDangerZone() {
    map.on('click', onDeleteClick);
    alert("Haz clic en el círculo que deseas borrar.");
}

function onDeleteClick(e) {
    const clickedLatLng = e.latlng;

    drawnCircles.forEach((circle, index) => {
        const circleLatLng = circle.getLatLng();
        const distance = calculateDistance(clickedLatLng.lat, clickedLatLng.lng, circleLatLng.lat, circleLatLng.lng);

        if (distance <= circle.getRadius() / 1000) { // Convertir metros a km
            circle.remove();
            dangerZones.splice(index, 1);
            saveDangerZones(dangerZones);
            drawnCircles.splice(index, 1);
            map.off('click', onDeleteClick);
            alert("Zona peligrosa borrada correctamente.");
            return;
        }
    });

    map.off('click', onDeleteClick);
    alert("No se encontró ninguna zona peligrosa en esa ubicación.");
}

function checkProximity(userPos, map) {
    dangerZones.forEach(zone => {
        const distance = calculateDistance(userPos.lat, userPos.lng, zone.center.lat, zone.center.lng);
        if (distance <= zone.radius / 1000) { // Convertir metros a km
            showNotification(`Estás cerca de una zona peligrosa. Considera marcar otra ruta.<br>Radio: ${zone.radius} metros`);
        }
    });
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radio de la Tierra en km
    const dLat = deg2rad(lat2-lat1);
    const dLon = deg2rad(lon2-lon1);
    const a =
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distancia en km
}

function deg2rad(deg) {
    return deg * (Math.PI/180);
}

function handleLocationError(browserHasGeolocation, map) {
    const message = browserHasGeolocation
        ? "Error: El servicio de geolocalización falló."
        : "Error: Tu navegador no soporta geolocalización.";
    alert(message);
}

function saveDangerZones(zones) {
    localStorage.setItem('dangerZones', JSON.stringify(zones));
}

function loadDangerZones() {
    const zones = localStorage.getItem('dangerZones');
    return zones ? JSON.parse(zones) : [];
}