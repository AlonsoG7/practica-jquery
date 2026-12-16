// ===== Paisajes de colores (versión JavaScript puro) =====
const PAISAJES = [
  { nombre: "Montaña", src: "img/montana.svg" },
  { nombre: "Volcán", src: "img/volcan.svg" },
  { nombre: "Isla", src: "img/isla.svg" },
  { nombre: "Monte Fuji", src: "img/fuji.svg" },
  { nombre: "Bosque", src: "img/bosque.svg" },
  { nombre: "Mar", src: "img/mar.svg" },
  { nombre: "Desierto", src: "img/desierto.svg" },
  { nombre: "Camping", src: "img/camping.svg" }
];
const INICIAL = [0, 1, 2, 3, 4];
const COLOR_INICIAL = "#3b82c4";

const lista = document.getElementById("lista");
const inputColor = document.getElementById("color");

// Convierte "#rrggbb" a matiz y saturación
function hexAHsl(hex) {
  const r = parseInt(hex.substr(1, 2), 16) / 255;
  const g = parseInt(hex.substr(3, 2), 16) / 255;
  const b = parseInt(hex.substr(5, 2), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  return { h: h, s: Math.round(s * 100) };
}

// Extra: toda la página toma tonos del color elegido
function aplicarTema(hex) {
  const hsl = hexAHsl(hex);
  const s = Math.max(10, Math.min(hsl.s, 75));
  document.documentElement.style.setProperty("--h", hsl.h);
  document.documentElement.style.setProperty("--s", s + "%");
}

function azar(excepto) {
  let i;
  do {
    i = Math.floor(Math.random() * PAISAJES.length);
  } while (i === excepto);
  return i;
}

function actualizarContador() {
  const total = lista.querySelectorAll(".card").length;
  document.getElementById("contador").textContent = total;
  document.getElementById("vacio").style.display = total === 0 ? "block" : "none";
}

// Equivalentes a fadeIn / fadeOut de jQuery
function fadeIn(el, ms) {
  el.style.opacity = 0;
  el.style.transition = "opacity " + ms + "ms";
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { el.style.opacity = 1; });
  });
}
function fadeOut(el, ms, fin) {
  el.style.transition = "opacity " + ms + "ms";
  el.style.opacity = 0;
  setTimeout(fin, ms);
}

function crearElemento(i, color) {
  const paisaje = PAISAJES[i];
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.i = i;

  const fig = document.createElement("div");
  fig.className = "card-img";
  fig.style.backgroundColor = color;
  const img = document.createElement("img");
  img.src = paisaje.src;
  img.alt = paisaje.nombre;
  fig.appendChild(img);

  const nombre = document.createElement("h3");
  nombre.textContent = paisaje.nombre;

  const acciones = document.createElement("div");
  acciones.className = "card-acciones";
  const cambiar = document.createElement("button");
  cambiar.type = "button";
  cambiar.className = "btn-cambiar";
  cambiar.textContent = "Cambiar";
  const borrar = document.createElement("button");
  borrar.type = "button";
  borrar.className = "btn-borrar peligro";
  borrar.textContent = "Borrar";
  acciones.append(cambiar, borrar);

  card.append(fig, nombre, acciones);
  return card;
}

function anadir(i, color) {
  const card = crearElemento(i, color);
  lista.appendChild(card);
  fadeIn(card, 300);
  actualizarContador();
}

function resetear() {
  inputColor.value = COLOR_INICIAL;
  aplicarTema(COLOR_INICIAL);
  lista.innerHTML = "";
  INICIAL.forEach(function (i) { anadir(i, COLOR_INICIAL); });
}

// Formulario
document.getElementById("btnColor").addEventListener("click", function () {
  const color = inputColor.value;
  document.querySelectorAll(".card-img").forEach(function (f) {
    f.style.backgroundColor = color;
  });
  aplicarTema(color);
});

document.getElementById("btnAnadir").addEventListener("click", function () {
  anadir(azar(-1), inputColor.value);
});

document.getElementById("btnReset").addEventListener("click", resetear);

// Botones de cada elemento (delegación de eventos)
lista.addEventListener("click", function (e) {
  const card = e.target.closest(".card");
  if (!card) return;

  if (e.target.classList.contains("btn-cambiar")) {
    const i = azar(Number(card.dataset.i));
    const img = card.querySelector("img");
    card.dataset.i = i;
    card.querySelector("h3").textContent = PAISAJES[i].nombre;
    fadeOut(img, 150, function () {
      img.src = PAISAJES[i].src;
      img.alt = PAISAJES[i].nombre;
      fadeIn(img, 150);
    });
  }

  if (e.target.classList.contains("btn-borrar")) {
    fadeOut(card, 250, function () {
      card.remove();
      actualizarContador();
    });
  }
});

resetear();
