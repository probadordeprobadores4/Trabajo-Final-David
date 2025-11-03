/* jshint esversion: 6 */
/* global L */

document.addEventListener("DOMContentLoaded", function () {
  const empresaCoords = [40.415363, -3.707398]; // Plaza Mayor Madrid
  const rutaInfo = document.getElementById("ruta-info");

  // Inicializar mapa
  const map = L.map("map").setView(empresaCoords, 15);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  L.marker(empresaCoords).addTo(map)
    .bindPopup("<b>NeoApps</b><br>Plaza Mayor, Madrid")
    .openPopup();

  let control = null;

  // Detectar ubicación del visitante
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const visitanteCoords = [position.coords.latitude, position.coords.longitude];

        L.marker(visitanteCoords).addTo(map)
          .bindPopup("<b>Tu ubicación</b>").openPopup();

        control = L.Routing.control({
          waypoints: [
            L.latLng(visitanteCoords[0], visitanteCoords[1]),
            L.latLng(empresaCoords[0], empresaCoords[1])
          ],
          router: L.Routing.osrmv1({ serviceUrl: "https://router.project-osrm.org/route/v1" }),
          showAlternatives: false,
          fitSelectedRoutes: true,
          language: "es",
          routeWhileDragging: false
        }).addTo(map);

        control.on("routesfound", function(e) {
          const summary = e.routes[0].summary;
          rutaInfo.innerHTML = `
            <p>Distancia: ${(summary.totalDistance / 1000).toFixed(2)} km</p>
            <p>Duración estimada: ${(summary.totalTime / 60).toFixed(0)} minutos</p>
          `;
        });
      },
      (error) => {
        rutaInfo.innerHTML = "No se pudo obtener tu ubicación. Asegúrate de permitir el acceso.";
        console.error(error);
      }
    );
  } else {
    rutaInfo.innerHTML = "Tu navegador no soporta geolocalización.";
  }
});
