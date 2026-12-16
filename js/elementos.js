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
var lista = document.getElementById("lista");
var inputColor = document.getElementById("color");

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
  document.documentElement.style.setProperty("--h", h);
  document.documentElement.style.setProperty("--s", s + "%");
}

function contar() {
  var total = document.querySelectorAll(".card").length;
  document.getElementById("contador").textContent = total;
  if (total == 0) {
    document.getElementById("vacio").style.display = "block";
  } else {
    document.getElementById("vacio").style.display = "none";
  }
}

function aparecer(el) {
  el.style.opacity = 0;
  el.style.transition = "opacity 0.3s";
  setTimeout(function () {
    el.style.opacity = 1;
  }, 20);
}

function nuevoElemento(n, color) {
  var card = document.createElement("article");
  card.className = "card";
  card.dataset.n = n;
  card.innerHTML =
    '<div class="card-img" style="background-color:' + color + '">' +
    '<img src="' + paisajes[n][1] + '" alt="' + paisajes[n][0] + '">' +
    '</div>' +
    '<h3>' + paisajes[n][0] + '</h3>' +
    '<div class="card-acciones">' +
    '<button type="button" class="btn-cambiar">Cambiar</button>' +
    '<button type="button" class="btn-borrar peligro">Borrar</button>' +
    '</div>';
  lista.appendChild(card);
  aparecer(card);
  contar();
}

function resetear() {
  inputColor.value = colorInicial;
  cambiarTema(colorInicial);
  lista.innerHTML = "";
  for (var i = 0; i < 5; i++) {
    nuevoElemento(i, colorInicial);
  }
}

document.getElementById("btnColor").addEventListener("click", function () {
  var color = inputColor.value;
  var fondos = document.querySelectorAll(".card-img");
  for (var i = 0; i < fondos.length; i++) {
    fondos[i].style.backgroundColor = color;
  }
  cambiarTema(color);
});

document.getElementById("btnAnadir").addEventListener("click", function () {
  nuevoElemento(numAleatorio(-1), inputColor.value);
});

document.getElementById("btnReset").addEventListener("click", resetear);

lista.addEventListener("click", function (e) {
  var card = e.target.closest(".card");
  if (!card) return;

  if (e.target.classList.contains("btn-cambiar")) {
    var n = numAleatorio(Number(card.dataset.n));
    var img = card.querySelector("img");
    card.dataset.n = n;
    card.querySelector("h3").textContent = paisajes[n][0];
    img.src = paisajes[n][1];
    img.alt = paisajes[n][0];
    aparecer(img);
  }

  if (e.target.classList.contains("btn-borrar")) {
    card.style.transition = "opacity 0.25s";
    card.style.opacity = 0;
    setTimeout(function () {
      card.remove();
      contar();
    }, 250);
  }
});

resetear();
