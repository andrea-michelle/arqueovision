# Patrimonio HN

Un mapa de los edificios históricos de Honduras y su estado. La gente puede reportar daños que vea (grietas, humedad, plantas en los muros) y aquí también se ven las inspecciones del robot [Orion](https://github.com/andrea-michelle/orion-robot).

**Página:** https://andrea-michelle.github.io/patrimonio-hn/

## Qué tiene

- **Mapa de 12 sitios** en 8 departamentos: iglesias coloniales, fortalezas, sitios mayas y ciudades. Cada uno tiene su historia, los riesgos que suele tener y sus reportes.
- **Fortalezas en 3D:** Omoa, Trujillo y Gracias con imagen satelital y relieve real. Al tocar una, la cámara hace un recorrido de 4 paradas contando su historia.
- **Reportar un daño:** formulario con el sitio, tipo de daño, qué tan grave es y una descripción.
- **Inspecciones de Orion:** subes el reporte que Orion imprime por USB y sale una tabla y una gráfica con la profundidad de cada grieta.

## Cómo está hecho

| Archivo | Qué hace |
|---|---|
| `index.html` | La estructura de la página |
| `css/estilos.css` | Colores, letras y espacios |
| `js/mapa.js` | Datos de los sitios, mapa normal, fichas, reportes y lectura del CSV de Orion |
| `js/fortalezas3d.js` | Mapa 3D y los recorridos de las fortalezas |

Usa HTML, CSS y JavaScript sin frameworks.

- [Leaflet](https://leafletjs.com/) para el mapa normal (base de CARTO y OpenStreetMap)
- [MapLibre GL](https://maplibre.org/) para el mapa 3D, con imagen satelital de Esri y relieve de AWS Terrain Tiles
- La gráfica de grietas está hecha a mano con SVG

## Para correrlo

No necesita instalar nada. Abre `index.html` en el navegador o entra al link de arriba.

## Pendiente

- Guardar los reportes de verdad (ahora se borran al cerrar la página). La idea es mandarlos a Google Sheets.
- Revisar la ubicación exacta de algunos sitios (Trujillo, Talgua, Colohete, Yuscarán).
- Subir un reporte real de Orion.

## Datos

Las fechas e historia de las fortalezas salen de Wikipedia, el IHAH y artículos de La Prensa y El Heraldo. Los riesgos son los típicos de cada tipo de construcción, no un diagnóstico real.

---

Andrea Michelle · RoboTigers · San Pedro Sula, Honduras · Licencia [MIT](LICENSE)
