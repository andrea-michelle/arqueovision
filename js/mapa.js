// tipos de sitio y su color
const tipos = {
  maya:      { nombre: "Maya y precolombino", color: "var(--t-maya)",      hex: "#5f7a4e" },
  iglesia:   { nombre: "Iglesias coloniales", color: "var(--t-iglesia)",   hex: "#a8743a" },
  fortaleza: { nombre: "Fortalezas",          color: "var(--t-fortaleza)", hex: "#4a6274" },
  ciudad:    { nombre: "Ciudades y obras",    color: "var(--t-ciudad)",    hex: "#8f5a3c" }
};

// sitios (algunas ubicaciones son aproximadas)
const sitios = [
  {
    id: "comayagua", nombre: "Catedral de Comayagua", depto: "Comayagua", tipo: "iglesia",
    lat: 14.4603, lng: -87.6386, siglo: "Siglos XVII–XVIII",
    historia: "Catedral de la Inmaculada Concepción, en el centro de la que fue capital de Honduras hasta 1880. En su torre está un reloj que se considera uno de los más antiguos de América.",
    riesgos: ["Humedad en muros de adobe y piedra", "Grietas por sismos", "Desgaste del piso por visitas"]
  },
  {
    id: "merced", nombre: "Iglesia La Merced", depto: "Comayagua", tipo: "iglesia",
    lat: 14.4566, lng: -87.6406, siglo: "Siglo XVI",
    historia: "Una de las iglesias más antiguas de Honduras. Se considera la primera catedral del país.",
    riesgos: ["Humedad", "Grietas por sismos"]
  },
  {
    id: "copan", nombre: "Parque Arqueológico de Copán", depto: "Copán", tipo: "maya",
    lat: 14.8400, lng: -89.1417, siglo: "Siglos V–IX",
    historia: "Ciudad maya declarada Patrimonio de la Humanidad por la UNESCO en 1980. Tiene la Escalinata Jeroglífica, uno de los textos mayas más largos que existen.",
    riesgos: ["Lluvia y erosión de la piedra", "Raíces de árboles", "Musgo y hongos"]
  },
  {
    id: "talgua", nombre: "Cuevas de Talgua", depto: "Olancho", tipo: "maya",
    lat: 14.9220, lng: -85.8940, siglo: "Época precolombina",
    historia: "Cuevas cerca de Catacamas donde en 1994 se encontraron restos humanos muy antiguos cubiertos de cristales de calcita, por eso se le dice la Cueva de las Calaveras Brillantes.",
    riesgos: ["Humedad", "Daño por visitas sin control"]
  },
  {
    id: "omoa", nombre: "Fortaleza de San Fernando de Omoa", depto: "Cortés", tipo: "fortaleza",
    lat: 15.7789, lng: -88.0403, siglo: "Siglo XVIII",
    historia: "Fortaleza española construida entre 1756 y 1775 para proteger la costa de los piratas. Es considerada la obra de defensa colonial más importante de Centroamérica.",
    riesgos: ["Salitre del mar en la piedra", "Humedad", "Plantas en los muros"]
  },
  {
    id: "trujillo", nombre: "Fortaleza de Santa Bárbara", depto: "Colón", tipo: "fortaleza",
    lat: 15.9163, lng: -85.9547, siglo: "Siglo XVI",
    historia: "Fortaleza construida por los españoles hacia 1550 sobre un cerro frente a la bahía de Trujillo. Ahí cerca fue fusilado William Walker en 1860.",
    riesgos: ["Salitre del mar", "Oxidación de cañones", "Humedad"]
  },
  {
    id: "gracias", nombre: "Fuerte San Cristóbal", depto: "Lempira", tipo: "fortaleza",
    lat: 14.5886, lng: -88.5845, siglo: "Siglo XIX",
    historia: "Fuerte en lo alto del cerro San Cristóbal, en Gracias. Lo mandó construir el presidente Juan Lindo en 1850 y ahí descansan sus restos.",
    riesgos: ["Erosión", "Grietas en muros"]
  },
  {
    id: "colohete", nombre: "Iglesia de San Manuel de Colohete", depto: "Lempira", tipo: "iglesia",
    lat: 14.5000, lng: -88.6640, siglo: "Época colonial",
    historia: "Iglesia colonial en la montaña lenca, famosa por las pinturas antiguas de su interior.",
    riesgos: ["Humedad en las pinturas", "Grietas por sismos", "Poco mantenimiento por estar aislada"]
  },
  {
    id: "tegus", nombre: "Catedral de Tegucigalpa", depto: "Francisco Morazán", tipo: "iglesia",
    lat: 14.1050, lng: -87.2064, siglo: "Siglo XVIII",
    historia: "Catedral de San Miguel Arcángel, en el centro de la capital, frente al Parque Central.",
    riesgos: ["Vibración por tráfico", "Contaminación del aire", "Grietas por sismos"]
  },
  {
    id: "dolores", nombre: "Iglesia de Los Dolores", depto: "Francisco Morazán", tipo: "iglesia",
    lat: 14.1078, lng: -87.2090, siglo: "Siglo XVIII",
    historia: "Iglesia colonial del centro de Tegucigalpa con una fachada muy decorada.",
    riesgos: ["Contaminación del aire", "Grafiti", "Grietas"]
  },
  {
    id: "mallol", nombre: "Puente Mallol", depto: "Francisco Morazán", tipo: "ciudad",
    lat: 14.1010, lng: -87.2105, siglo: "Siglo XIX",
    historia: "Puente de piedra de la época colonial que une Tegucigalpa con Comayagüela sobre el río Choluteca.",
    riesgos: ["Crecidas del río", "Vibración por tráfico"]
  },
  {
    id: "yuscaran", nombre: "Centro histórico de Yuscarán", depto: "El Paraíso", tipo: "ciudad",
    lat: 13.9440, lng: -86.8510, siglo: "Época colonial",
    historia: "Antiguo pueblo minero con calles empedradas y casas coloniales.",
    riesgos: ["Techos de teja dañados", "Construcciones nuevas que cambian el estilo"]
  }
];

// reportes e inspecciones (por ahora solo en memoria)
const reportes = [];
const inspecciones = {};

// en comayagua probamos orion para la wro
inspecciones["comayagua"] = { wro: true };

// ---------- utilidades ----------
function escapar(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function irA(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}
function buscarSitio(id) {
  return sitios.find(s => s.id === id);
}
function reportesDe(id) {
  return reportes.filter(r => r.sitio === id);
}

// ---------- mapa ----------
const mapa = L.map("mapa", { scrollWheelZoom: false }).setView([14.75, -86.9], 7);
// carto ya pide api key, uso el gris de esri
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
  maxZoom: 16,
  attribution: "Mapa © Esri, HERE, Garmin, OpenStreetMap"
}).addTo(mapa);

const pines = {};
function iconoDe(s) {
  const danos = reportesDe(s.id).length ? "con-danos" : "";
  return L.divIcon({
    className: "",
    html: `<div class="pin ${danos}" style="background:${tipos[s.tipo].hex}"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });
}
sitios.forEach(s => {
  pines[s.id] = L.marker([s.lat, s.lng], { icon: iconoDe(s) })
    .addTo(mapa)
    .bindTooltip(s.nombre)
    .on("click", () => mostrarFicha(s.id));
});

// ---------- filtros ----------
let filtro = "todos";
function pintarFiltros() {
  const opciones = [["todos", "Todos", null], ...Object.entries(tipos).map(([k, t]) => [k, t.nombre, t.color])];
  document.getElementById("filtros").innerHTML = opciones
    .map(([k, n, c]) => `<button class="chip ${filtro === k ? "activo" : ""}" onclick="cambiarFiltro('${k}')">
        ${c ? `<span class="punto" style="background:${c}"></span>` : ""}${n}</button>`)
    .join("");
}
function cambiarFiltro(k) {
  filtro = k;
  sitios.forEach(s => {
    const ver = filtro === "todos" || s.tipo === filtro;
    if (ver) pines[s.id].addTo(mapa); else pines[s.id].remove();
  });
  pintarFiltros();
  pintarTarjetas();
}

// ---------- ficha ----------
let sitioActual = null;
function mostrarFicha(id) {
  const s = buscarSitio(id);
  sitioActual = id;
  const misReportes = reportesDe(id);
  const insp = inspecciones[id];

  const sello = insp
    ? `<div class="sello"><div>Inspeccionado<b>Orion</b><small>${insp.fecha || "WRO 2026"}</small></div></div>`
    : "";

  const htmlReportes = misReportes.length
    ? misReportes.map(r => `<div class="reporte"><b>${escapar(r.tipo)}</b> · ${escapar(r.gravedad)}<br>${escapar(r.texto || "Sin descripción")}<div class="meta">${r.fecha}</div></div>`).join("")
    : `<p class="vacio">Nadie ha reportado daños todavía</p>`;

  let htmlOrion = "";
  if (insp && insp.grietas) {
    htmlOrion = `<h4>Última inspección de Orion</h4>
      <p>${insp.grietas.length} grieta(s) encontrada(s)${insp.metros ? " en " + insp.metros + " m recorridos" : ""}</p>`;
  } else if (insp && insp.wro) {
    htmlOrion = `<h4>Orion</h4><p>Aquí probamos a Orion para la WRO 2026.</p>`;
  }

  const ficha = document.getElementById("ficha");
  ficha.classList.remove("vacia");
  ficha.innerHTML = `
    ${sello}
    <h3>${s.nombre}</h3>
    <div class="meta">${s.depto} · ${s.siglo}</div>
    <div class="tipo"><span class="punto" style="background:${tipos[s.tipo].color}"></span>${tipos[s.tipo].nombre}</div>
    <h4>Historia</h4>
    <p>${s.historia}</p>
    <h4>Riesgos comunes</h4>
    <ul>${s.riesgos.map(r => `<li>${r}</li>`).join("")}</ul>
    ${htmlOrion}
    <h4>Reportes · ${misReportes.length}</h4>
    ${htmlReportes}
    <div style="margin-top:20px;display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-rojo btn-chico" onclick="abrirReporte('${id}')">Reportar daño aquí</button>
      ${window.recorrerDesdeFicha && fortalezas3d[id] ? `<button class="btn btn-quieto btn-chico" onclick="recorrerDesdeFicha('${id}')">Recorrer en 3D</button>` : ""}
    </div>
  `;
  ficha.scrollTop = 0;
  mapa.setView([s.lat, s.lng], 12);
}

// ---------- tarjetas ----------
function pintarTarjetas() {
  document.getElementById("tarjetas").innerHTML = sitios
    .filter(s => filtro === "todos" || s.tipo === filtro)
    .map(s => {
      const n = reportesDe(s.id).length;
      return `<button class="tarjeta" onclick="mostrarFicha('${s.id}'); irA('seccion-mapa')">
        <h3>${s.nombre}</h3>
        <div class="meta">${s.depto} · ${s.siglo}</div>
        <div class="fila">
          <span class="tipo" style="margin:0"><span class="punto" style="background:${tipos[s.tipo].color}"></span>${tipos[s.tipo].nombre}</span>
          ${inspecciones[s.id] ? '<span class="marca-orion">Orion</span>' : `<span class="cuenta ${n ? "hay" : ""}">${n} rep.</span>`}
        </div>
      </button>`;
    }).join("");
}

// ---------- numeros ----------
function pintarNumeros() {
  document.getElementById("n-sitios").textContent = sitios.length;
  document.getElementById("n-reportes").textContent = reportes.length;
  document.getElementById("n-orion").textContent = Object.keys(inspecciones).length;
  document.getElementById("n-deptos").textContent = new Set(sitios.map(s => s.depto)).size;
}

// ---------- reportar daño ----------
function llenarSelect(idSelect, elegido) {
  document.getElementById(idSelect).innerHTML = sitios
    .map(s => `<option value="${s.id}" ${s.id === elegido ? "selected" : ""}>${s.nombre}</option>`).join("");
}
function abrirReporte(id) {
  llenarSelect("r-sitio", id || sitioActual);
  document.getElementById("r-texto").value = "";
  document.getElementById("fondo").classList.add("abierto");
}
function cerrarReporte() {
  document.getElementById("fondo").classList.remove("abierto");
}
function guardarReporte() {
  const r = {
    sitio: document.getElementById("r-sitio").value,
    tipo: document.getElementById("r-tipo").value,
    gravedad: document.getElementById("r-gravedad").value,
    texto: document.getElementById("r-texto").value.trim(),
    fecha: new Date().toLocaleDateString("es-HN")
  };
  reportes.push(r);
  pines[r.sitio].setIcon(iconoDe(buscarSitio(r.sitio)));
  cerrarReporte();
  pintarNumeros();
  pintarTarjetas();
  mostrarFicha(r.sitio);
  irA("seccion-mapa");
}

// ---------- orion: leer el reporte ----------
// formato de vehiculo.py:
// === REPORTE DE INSPECCION ===
// clave,valor
// --- detalle_activaciones (numero,segundos,distancia_mm) ---
// 1,12,134
// === FIN REPORTE ===
function leerReporte(texto) {
  const datos = {};
  const grietas = [];
  let enDetalle = false;
  texto.split(/\r?\n/).forEach(linea => {
    linea = linea.trim();
    if (!linea || linea.startsWith("===")) return;
    if (linea.startsWith("---")) { enDetalle = true; return; }
    const p = linea.split(",");
    if (enDetalle && p.length >= 3) grietas.push({ n: +p[0], seg: +p[1], mm: +p[2] });
    else if (p.length === 2) datos[p[0]] = p[1];
  });
  return { datos, grietas };
}

function mostrarInspeccion(texto, ejemplo) {
  const id = document.getElementById("orion-sitio").value;
  const { datos, grietas } = leerReporte(texto);
  const metros = datos["distancia_izq_metros"] ? (+datos["distancia_izq_metros"]).toFixed(2) : null;
  inspecciones[id] = { grietas, metros, datos, fecha: new Date().toLocaleDateString("es-HN") };

  const filas = Object.entries(datos)
    .map(([k, v]) => `<tr><td>${escapar(k.replaceAll("_", " "))}</td><td>${escapar(v)}</td></tr>`).join("");

  document.getElementById("orion-resultado").innerHTML = `
    <h3>${buscarSitio(id).nombre}</h3>
    ${ejemplo ? '<p class="nota" style="margin-top:-8px">Datos de ejemplo</p>' : ""}
    <table class="tabla">
      <tr><td>grietas encontradas</td><td>${grietas.length}</td></tr>
      ${filas}
    </table>
    <div id="grafica">${grafica(grietas)}</div>
    <p class="nota">Cada barra es una grieta. La altura es qué tan hondo midió el sensor y la posición es el segundo en que la encontró.</p>
  `;
  pintarNumeros();
  pintarTarjetas();
  if (sitioActual === id) mostrarFicha(id);
}

// grafica de barras hecha a mano con svg
function grafica(grietas) {
  if (!grietas.length) return `<p class="vacio">Orion no encontró grietas en esta inspección</p>`;
  const W = 560, H = 240, izq = 40, der = 12, arr = 16, abj = 28;
  const maxSeg = Math.max(...grietas.map(g => g.seg), 1);
  const tope = Math.ceil(Math.max(...grietas.map(g => g.mm), 100) / 50) * 50;
  const x = s => izq + (s / maxSeg) * (W - izq - der);
  const y = mm => arr + (1 - mm / tope) * (H - arr - abj);
  const mono = 'font-family="IBM Plex Mono, monospace" font-size="11" fill="#7b7266"';

  let rejilla = "";
  for (let v = 0; v <= tope; v += 50) {
    rejilla += `<line x1="${izq}" y1="${y(v)}" x2="${W - der}" y2="${y(v)}" stroke="rgba(31,27,22,.08)"/>
                <text x="${izq - 8}" y="${y(v) + 4}" text-anchor="end" ${mono}>${v}</text>`;
  }
  const barras = grietas.map(g =>
    `<rect x="${x(g.seg) - 5}" y="${y(g.mm)}" width="10" height="${y(0) - y(g.mm)}" rx="2" fill="#b8241f">
       <title>Grieta ${g.n}: ${g.mm} mm a los ${g.seg} s</title></rect>`).join("");

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Profundidad de cada grieta">
    ${rejilla}
    <line x1="${izq}" y1="${y(100)}" x2="${W - der}" y2="${y(100)}" stroke="#5e554a" stroke-dasharray="4 4"/>
    <text x="${izq + 8}" y="${y(100) - 6}" ${mono}>límite de grieta 100 mm</text>
    ${barras}
    <text x="${izq}" y="${H - 8}" ${mono}>0 s</text>
    <text x="${W - der}" y="${H - 8}" text-anchor="end" ${mono}>${maxSeg} s</text>
  </svg>`;
}

// reporte de ejemplo (inventado, solo para probar)
function cargarEjemplo() {
  mostrarInspeccion(`=== REPORTE DE INSPECCION ===
distancia_motor_izq_grados,4380
distancia_izq_metros,6.12
total_activaciones_sensor_E,5
--- detalle_activaciones (numero,segundos,distancia_mm) ---
1,12,134
2,31,118
3,47,162
4,66,109
5,88,141
=== FIN REPORTE ===`, true);
}

document.getElementById("orion-archivo").addEventListener("change", e => {
  const archivo = e.target.files[0];
  if (!archivo) return;
  const lector = new FileReader();
  lector.onload = () => mostrarInspeccion(lector.result, false);
  lector.readAsText(archivo);
});

// ---------- arrancar ----------
llenarSelect("orion-sitio", "comayagua");
pintarFiltros();
pintarTarjetas();
pintarNumeros();
