// ---------- fortalezas en 3d ----------
// cada recorrido son 4 paradas: la camara va girando alrededor de la fortaleza
const fortalezas3d = {
  omoa: {
    nombre: "Fortaleza de San Fernando de Omoa",
    lugar: "Omoa, Cortés",
    centro: [-88.0403, 15.7789],
    giro: 20,
    pasos: [
      { titulo: "Llegando a Omoa", texto: "La fortaleza está junto al mar Caribe, rodeada de manglares. Los españoles la construyeron entre 1756 y 1775 para proteger la costa de los piratas." },
      { titulo: "Los muros", texto: "Está hecha de piedra coralina y caliza, por eso sus muros tienen tonos rosados, grises y rojizos. Se considera la obra de defensa colonial más importante de Centroamérica." },
      { titulo: "Batallas", texto: "En 1779 la tomaron los británicos. En 1821 fue de los últimos puntos españoles en caer. En 1959 la declararon monumento nacional." },
      { titulo: "Lo que la amenaza", texto: "Al estar tan cerca del mar, el salitre y la humedad desgastan la piedra, y las plantas crecen entre los muros. Por eso conviene revisarla seguido." }
    ]
  },
  trujillo: {
    nombre: "Fortaleza de Santa Bárbara",
    lugar: "Trujillo, Colón",
    centro: [-85.9547, 15.9163],
    giro: -30,
    pasos: [
      { titulo: "Sobre la bahía", texto: "La fortaleza está en un cerro en el centro de Trujillo, con vista al puerto, la bahía y el mar Caribe. Los españoles la construyeron hacia 1550." },
      { titulo: "Los cañones", texto: "Tiene catorce cañones traídos de España y estuvo en servicio unos trescientos años." },
      { titulo: "El museo", texto: "Hoy es un museo con objetos prehispánicos de la zona y piezas de la época colonial y republicana. Desde 1997 la cuida el IHAH." },
      { titulo: "Lo que la amenaza", texto: "El aire del mar oxida el hierro de los cañones y la humedad afecta los muros. El salitre es su principal enemigo." }
    ]
  },
  gracias: {
    nombre: "Fuerte San Cristóbal",
    lugar: "Gracias, Lempira",
    centro: [-88.5845, 14.5886],
    giro: 160,
    pasos: [
      { titulo: "En lo alto del cerro", texto: "El fuerte está en la cima del cerro San Cristóbal, encima de Gracias. Desde ahí se ve todo el casco histórico de la ciudad." },
      { titulo: "Su historia", texto: "Lo mandó construir el presidente Juan Lindo en 1850, ante amenazas de invasión. Está hecho de adobe y piedra, y pintado de blanco." },
      { titulo: "Lo que guarda", texto: "Conserva dos cañones con el escudo de Carlos IV de España. Ahí también descansan los restos de Juan Lindo." },
      { titulo: "Lo que lo amenaza", texto: "El adobe sufre con la lluvia y la erosión del cerro, y los sismos pueden abrir grietas en los muros." }
    ]
  }
};

let mapa3d = null;
let turno = 0;   // sube cada vez que empieza o se detiene un recorrido

function iniciarMapa3d() {
  if (mapa3d) return;
  if (!window.maplibregl) {
    document.getElementById("mapa3d").innerHTML = '<div class="aviso-3d">No se pudo cargar el mapa 3D en esta vista</div>';
    return;
  }
  try {
    mapa3d = new maplibregl.Map({
      container: "mapa3d",
      style: {
        version: 8,
        sources: {
          satelite: {
            type: "raster",
            tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
            tileSize: 256,
            maxzoom: 19,
            attribution: "Imagen © Esri, Maxar, Earthstar Geographics"
          },
          relieve: {
            type: "raster-dem",
            tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
            encoding: "terrarium",
            tileSize: 256,
            maxzoom: 15,
            attribution: "Relieve © Mapzen, AWS Terrain Tiles"
          }
        },
        layers: [{ id: "satelite", type: "raster", source: "satelite" }],
        terrain: { source: "relieve", exaggeration: 1.4 }
      },
      center: [-87.3, 15.2],
      zoom: 6.6,
      pitch: 45,
      bearing: 0,
      maxPitch: 80,
      cooperativeGestures: true
    });
  } catch (e) {
    document.getElementById("mapa3d").innerHTML = '<div class="aviso-3d">Tu navegador no puede mostrar mapas en 3D</div>';
    mapa3d = null;
    return;
  }
  mapa3d.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");

  Object.entries(fortalezas3d).forEach(([id, f]) => {
    const el = document.createElement("div");
    el.className = "pin-3d";
    el.title = f.nombre;
    el.addEventListener("click", () => recorrido(id));
    new maplibregl.Marker({ element: el }).setLngLat(f.centro).addTo(mapa3d);
  });
  vistaGeneral(false);
}

function pintarElegir(activo) {
  document.getElementById("elegir-3d").innerHTML =
    Object.entries(fortalezas3d).map(([id, f]) =>
      `<button class="chip ${activo === id ? "activo" : ""}" onclick="recorrido('${id}')">
         <span class="punto" style="background:var(--t-fortaleza)"></span>${f.nombre.replace("Fortaleza de ", "")}</button>`
    ).join("");
}

function vistaGeneral(animar) {
  if (!mapa3d) return;
  const b = new maplibregl.LngLatBounds();
  Object.values(fortalezas3d).forEach(f => b.extend(f.centro));
  mapa3d.fitBounds(b, { padding: 120, pitch: 45, bearing: 0, duration: animar ? 3000 : 0 });
}

// mueve la camara y espera a que termine
function mover(opciones, volar) {
  return new Promise(listo => {
    mapa3d.once("moveend", listo);
    if (volar) mapa3d.flyTo(opciones); else mapa3d.easeTo(opciones);
  });
}

function narrar(f, i) {
  const n = document.getElementById("narracion");
  const paso = f.pasos[i];
  n.classList.add("visible");
  n.innerHTML = `
    <div class="meta">${f.lugar} · parada ${i + 1} de ${f.pasos.length}</div>
    <h3>${paso.titulo}</h3>
    <p>${paso.texto}</p>
    <div class="progreso">${f.pasos.map((_, k) => `<i class="${k <= i ? "hecho" : ""}"></i>`).join("")}</div>
    <div class="fila-btn"><button class="btn btn-quieto btn-chico" onclick="detenerRecorrido()">Detener recorrido</button></div>`;
}

async function recorrido(id) {
  iniciarMapa3d();
  if (!mapa3d) return;
  const f = fortalezas3d[id];
  const mio = ++turno;
  pintarElegir(id);
  document.getElementById("fortalezas").scrollIntoView({ behavior: "smooth" });

  // las 4 paradas: llegar, y luego girar alrededor
  const camaras = [
    { center: f.centro, zoom: 16.2, pitch: 55, bearing: f.giro, duration: 5000 },
    { center: f.centro, zoom: 17.2, pitch: 68, bearing: f.giro + 120, duration: 9000 },
    { center: f.centro, zoom: 16.8, pitch: 62, bearing: f.giro + 240, duration: 9000 },
    { center: f.centro, zoom: 15.2, pitch: 50, bearing: f.giro + 360, duration: 8000 }
  ];

  for (let i = 0; i < camaras.length; i++) {
    if (mio !== turno) return;
    narrar(f, i);
    const c = camaras[i];
    if (i > 0) c.easing = t => t;   // giro parejo
    await mover(c, i === 0);
  }
  if (mio !== turno) return;

  document.getElementById("narracion").innerHTML = `
    <div class="meta">${f.lugar}</div>
    <h3>Fin del recorrido</h3>
    <p>Si viste algún daño en ${f.nombre}, puedes reportarlo.</p>
    <div class="fila-btn">
      <button class="btn btn-rojo btn-chico" onclick="abrirReporte('${id}')">Reportar un daño</button>
      <button class="btn btn-quieto btn-chico" onclick="detenerRecorrido()">Ver todas</button>
    </div>`;
}

function detenerRecorrido() {
  turno++;
  if (mapa3d) mapa3d.stop();
  document.getElementById("narracion").classList.remove("visible");
  pintarElegir(null);
  vistaGeneral(true);
}

function recorrerDesdeFicha(id) { recorrido(id); }

// el mapa 3d se carga solo cuando la seccion se ve, para no gastar datos
pintarElegir(null);
new IntersectionObserver((e, obs) => {
  if (e[0].isIntersecting) { iniciarMapa3d(); obs.disconnect(); }
}, { rootMargin: "200px" }).observe(document.getElementById("mapa3d"));
