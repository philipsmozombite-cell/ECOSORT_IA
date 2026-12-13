// EcoSort AI - clasificador de residuos con TensorFlow.js + Teachable Machine
// Requiere la carpeta "model/" junto a este archivo, con model.json, metadata.json y los .bin
// Ejecutar con un servidor local (NO con file://). Ver instrucciones en la entrega.

const RUTA_MODELO = "./model/";
const UMBRAL = 0.70; // por debajo de 70 % se muestra "Resultado incierto"
const CLASES_ESPERADAS = ["papel", "plastico", "carton"];

let modelo = null;
let camara = null;
let camaraActiva = false;

const $ = (id) => document.getElementById(id);

// ---------- Carga del modelo ----------
async function cargarModelo() {
  const caja = $("resultado");
  caja.textContent = "Cargando modelo...";
  try {
    modelo = await tmImage.load(
      RUTA_MODELO + "model.json",
      RUTA_MODELO + "metadata.json"
    );
    caja.textContent = "Modelo listo. Carga una imagen para clasificarla.";
  } catch (err) {
    console.error(err);
    caja.textContent =
      "No se pudo cargar el modelo. Revisa la carpeta model/ y que uses un servidor local (localhost).";
    caja.className = "resultado error";
  }
}

// ---------- Utilidades ----------
function porcentaje(p) {
  return (p * 100).toFixed(1) + " %";
}

function mejorPrediccion(predicciones) {
  return predicciones.reduce((a, b) => (a.probability >= b.probability ? a : b));
}

function textoResultado(mejor) {
  if (mejor.probability < UMBRAL) {
    return {
      texto: `Resultado incierto (${mejor.className}: ${porcentaje(mejor.probability)})`,
      clase: "resultado incierto",
    };
  }
  return {
    texto: `${mejor.className} (${porcentaje(mejor.probability)})`,
    clase: "resultado ok",
  };
}

function pintarBarras(predicciones) {
  const ul = $("barras");
  ul.innerHTML = "";
  predicciones.forEach((p) => {
    const li = document.createElement("li");
    li.innerHTML =
      `<span>${p.className}: ${porcentaje(p.probability)}</span>` +
      `<div class="barra-fondo"><div class="barra-relleno" style="width:${(p.probability * 100).toFixed(1)}%"></div></div>`;
    ul.appendChild(li);
  });
}

function cargarImagen(archivo) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = URL.createObjectURL(archivo);
  });
}

// ---------- 1. Una imagen ----------
$("archivo").addEventListener("change", async (e) => {
  const archivo = e.target.files[0];
  if (!archivo) return;
  if (!modelo) {
    $("resultado").textContent = "El modelo aún no está cargado.";
    return;
  }
  const img = await cargarImagen(archivo);
  const previa = $("previa");
  previa.src = img.src;
  previa.hidden = false;

  const predicciones = await modelo.predict(img);
  const { texto, clase } = textoResultado(mejorPrediccion(predicciones));
  const caja = $("resultado");
  caja.textContent = texto;
  caja.className = clase;
  pintarBarras(predicciones);
});

// ---------- 2. Cámara (opcional) ----------
$("btnCamara").addEventListener("click", async () => {
  if (!modelo) return;
  if (camaraActiva) {
    camaraActiva = false;
    camara.stop();
    $("contenedorCamara").innerHTML = "";
    $("btnCamara").textContent = "Activar cámara";
    $("resultadoCamara").textContent = "Cámara apagada.";
    return;
  }
  try {
    camara = new tmImage.Webcam(320, 320, true);
    await camara.setup();
    await camara.play();
    $("contenedorCamara").appendChild(camara.canvas);
    camaraActiva = true;
    $("btnCamara").textContent = "Apagar cámara";
    requestAnimationFrame(bucleCamara);
  } catch (err) {
    console.error(err);
    $("resultadoCamara").textContent = "No se pudo acceder a la cámara.";
  }
});

async function bucleCamara() {
  if (!camaraActiva) return;
  camara.update();
  const predicciones = await modelo.predict(camara.canvas);
  const { texto } = textoResultado(mejorPrediccion(predicciones));
  $("resultadoCamara").textContent = texto;
  requestAnimationFrame(bucleCamara);
}

// ---------- 3. Pruebas con varias imágenes ----------
function claseDesdeNombre(nombre) {
  const base = nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  return CLASES_ESPERADAS.find((c) => base.startsWith(c)) || "?";
}

function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

$("archivos").addEventListener("change", async (e) => {
  const lista = Array.from(e.target.files);
  if (!lista.length || !modelo) return;

  const cuerpo = document.querySelector("#tabla tbody");
  cuerpo.innerHTML = "";
  $("tabla").hidden = false;

  let aciertos = 0;
  let inciertas = 0;

  for (const archivo of lista) {
    const img = await cargarImagen(archivo);
    const predicciones = await modelo.predict(img);
    const mejor = mejorPrediccion(predicciones);
    const esperada = claseDesdeNombre(archivo.name);
    const incierto = mejor.probability < UMBRAL;
    const acierta = !incierto && normalizar(mejor.className) === esperada;

    if (incierto) inciertas++;
    if (acierta) aciertos++;

    const fila = document.createElement("tr");
    fila.innerHTML =
      `<td>${archivo.name}</td>` +
      `<td>${esperada}</td>` +
      `<td>${incierto ? "Resultado incierto (" + mejor.className + ")" : mejor.className}</td>` +
      `<td>${porcentaje(mejor.probability)}</td>` +
      `<td class="${acierta ? "si" : incierto ? "inc" : "no"}">${acierta ? "Sí" : incierto ? "Incierto" : "No"}</td>`;
    cuerpo.appendChild(fila);
  }

  const total = lista.length;
  const pct = ((aciertos / total) * 100).toFixed(1);
  $("resumen").textContent =
    `Aciertos: ${aciertos} / ${total} = ${pct} %  |  Predicciones inciertas: ${inciertas}`;
});

cargarModelo();
