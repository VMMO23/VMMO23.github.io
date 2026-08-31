
<template>
  <div id="map"></div>
</template>

<script>
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default {
  name: 'OpenStreetMap',
  mounted() {
    const coord = [7.867289, -76.635242];

    // Crear el mapa
    const map = L.map('map').setView(coord, 14);

    // Añadir los tiles de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // Añadir un marcador
    L.marker(coord)
      .addTo(map)
      .bindPopup('¡Bienvenido al consultorio!')
      .openPopup();
  },
};
</script>

<style scoped>
#map {
  height: 250px;
  width: 100%;
  margin-top: 2rem;
}
</style>