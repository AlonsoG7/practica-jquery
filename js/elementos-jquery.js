var paisajes = [
  ["Montaña", "img/montana.svg"],
  ["Volcán", "img/volcan.svg"],
  ["Isla", "img/isla.svg"],
  ["Monte Fuji", "img/fuji.svg"],
  ["Bosque", "img/bosque.svg"],
  ["Mar", "img/mar.svg"],
  ["Desierto", "img/desierto.svg"],
  ["Camping", "img/camping.svg"]
];
var colorInicial = "#3b82c4";

function numAleatorio(actual) {
  var n = Math.floor(Math.random() * paisajes.length);
  while (n == actual) {
    n = Math.floor(Math.random() * paisajes.length);
  }
  return n;
}

function cambiarTema(color) {
  var r = parseInt(color.substring(1, 3), 16) / 255;
  var g = parseInt(color.substring(3, 5), 16) / 255;
  var b = parseInt(color.substring(5, 7), 16) / 255;
  var max = Math.max(r, g, b);
  var min = Math.min(r, g, b);
  var h = 0;
  var s = 0;
  if (max != min) {
    var d = max - min;
    var l = (max + min) / 2;
    s = d / (1 - Math.abs(2 * l - 1));
    if (max == r) h = ((g - b) / d) % 6;
    else if (max == g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h = h + 360;
  }
  s = Math.round(s * 100);
  if (s < 10) s = 10;
  if (s > 75) s = 75;
  $("html").css("--h", h);
  $("html").css("--s", s + "%");
}

function contar() {
  var total = $(".card").length;
  $("#contador").text(total);
  if (total == 0) {
    $("#vacio").show();
  } else {
    $("#vacio").hide();
  }
}

function nuevoElemento(n, color) {
  var html = '<article class="card" data-n="' + n + '">' +
    '<div class="card-img" style="background-color:' + color + '">' +
    '<img src="' + paisajes[n][1] + '" alt="' + paisajes[n][0] + '">' +
    '</div>' +
    '<h3>' + paisajes[n][0] + '</h3>' +
    '<div class="card-acciones">' +
    '<button type="button" class="btn-cambiar">Cambiar</button>' +
    '<button type="button" class="btn-borrar peligro">Borrar</button>' +
    '</div></article>';
  $(html).hide().appendTo("#lista").fadeIn(300);
  contar();
}

function resetear() {
  $("#color").val(colorInicial);
  cambiarTema(colorInicial);
  $("#lista").empty();
  for (var i = 0; i < 5; i++) {
    nuevoElemento(i, colorInicial);
  }
}

$(document).ready(function () {
  $("#btnColor").click(function () {
    var color = $("#color").val();
    $(".card-img").css("background-color", color);
    cambiarTema(color);
  });

  $("#btnAnadir").click(function () {
    nuevoElemento(numAleatorio(-1), $("#color").val());
  });

  $("#btnReset").click(function () {
    resetear();
  });

  $("#lista").on("click", ".btn-cambiar", function () {
    var card = $(this).parents(".card");
    var n = numAleatorio(card.data("n"));
    card.data("n", n);
    card.find("h3").text(paisajes[n][0]);
    card.find("img").fadeOut(150, function () {
      $(this).attr("src", paisajes[n][1]).attr("alt", paisajes[n][0]).fadeIn(150);
    });
  });

  $("#lista").on("click", ".btn-borrar", function () {
    $(this).parents(".card").fadeOut(250, function () {
      $(this).remove();
      contar();
    });
  });

  resetear();
});
