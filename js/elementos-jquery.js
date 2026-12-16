// ===== Paisajes de colores (versión jQuery) =====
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
  $(document.documentElement).css({ "--h": hsl.h, "--s": s + "%" });
}

// Número al azar, distinto de "excepto"
function azar(excepto) {
  let i;
  do {
    i = Math.floor(Math.random() * PAISAJES.length);
  } while (i === excepto);
  return i;
}

function actualizarContador() {
  const total = $("#lista .card").length;
  $("#contador").text(total);
  $("#vacio").toggle(total === 0);
}

function crearElemento(i, color) {
  const paisaje = PAISAJES[i];
  const $card = $('<article class="card">').attr("data-i", i);
  const $fig = $('<div class="card-img">').css("background-color", color);
  $("<img>").attr({ src: paisaje.src, alt: paisaje.nombre }).appendTo($fig);
  const $nombre = $("<h3>").text(paisaje.nombre);
  const $acciones = $('<div class="card-acciones">');
  $('<button type="button" class="btn-cambiar">').text("Cambiar").appendTo($acciones);
  $('<button type="button" class="btn-borrar peligro">').text("Borrar").appendTo($acciones);
  return $card.append($fig, $nombre, $acciones);
}

function anadir(i, color) {
  crearElemento(i, color).hide().appendTo("#lista").fadeIn(300);
  actualizarContador();
}

function resetear() {
  $("#color").val(COLOR_INICIAL);
  aplicarTema(COLOR_INICIAL);
  $("#lista").empty();
  $.each(INICIAL, function (_, i) {
    anadir(i, COLOR_INICIAL);
  });
}

$(function () {
  // Formulario
  $("#btnColor").on("click", function () {
    const color = $("#color").val();
    $(".card-img").css("background-color", color);
    aplicarTema(color);
  });

  $("#btnAnadir").on("click", function () {
    anadir(azar(-1), $("#color").val());
  });

  $("#btnReset").on("click", resetear);

  // Botones de cada elemento (delegación de eventos)
  $("#lista").on("click", ".btn-cambiar", function () {
    const $card = $(this).closest(".card");
    const i = azar(Number($card.attr("data-i")));
    $card.attr("data-i", i);
    $card.find("h3").text(PAISAJES[i].nombre);
    $card.find("img").fadeOut(150, function () {
      $(this).attr({ src: PAISAJES[i].src, alt: PAISAJES[i].nombre }).fadeIn(150);
    });
  });

  $("#lista").on("click", ".btn-borrar", function () {
    $(this).closest(".card").fadeOut(250, function () {
      $(this).remove();
      actualizarContador();
    });
  });

  resetear();
});
