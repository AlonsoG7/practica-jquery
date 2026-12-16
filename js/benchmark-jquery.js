var estado = "inicio";
var tiempoInicio;
var espera;
var tiempos = [];

function mostrar(clase, icono, titulo, texto) {
  $("#zona").removeClass().addClass("zona " + clase);
  $("#icono").text(icono);
  $("#titulo").text(titulo);
  $("#texto").text(texto);
  if (clase == "inicial") {
    $("#empezar").show();
  } else {
    $("#empezar").hide();
  }
}

function empezarEspera() {
  estado = "esperando";
  mostrar("espera", "…", "Espera al rojo", "Pulsa cuando la pantalla se ponga roja.");
  var segundos = Math.random() * 3500 + 1500;
  espera = setTimeout(function () {
    estado = "rojo";
    mostrar("rojo", "⚡", "¡PULSA!", "");
    tiempoInicio = Date.now();
  }, segundos);
}

function actualizarDatos() {
  var suma = 0;
  var mejor = tiempos[0];
  for (var i = 0; i < tiempos.length; i++) {
    suma += tiempos[i];
    if (tiempos[i] < mejor) mejor = tiempos[i];
  }
  $("#ultimo").text(tiempos[tiempos.length - 1] + " ms");
  $("#mejor").text(mejor + " ms");
  $("#media").text(Math.round(suma / tiempos.length) + " ms");
  $("#intentos").text(tiempos.length);
  $("#historial").prepend("<li>" + tiempos[tiempos.length - 1] + " ms</li>");
}

function clic() {
  if (estado == "inicio" || estado == "fin" || estado == "fallo") {
    empezarEspera();
  } else if (estado == "esperando") {
    clearTimeout(espera);
    estado = "fallo";
    mostrar("fallo", "✖", "¡Demasiado pronto!", "Pulsa para intentarlo de nuevo.");
  } else if (estado == "rojo") {
    var ms = Date.now() - tiempoInicio;
    tiempos.push(ms);
    estado = "fin";
    mostrar("final", "⏱", ms + " ms", "Pulsa para volver a intentarlo.");
    actualizarDatos();
  }
}

$(document).ready(function () {
  $("#zona").mousedown(function () {
    clic();
  });

  $(document).keydown(function (e) {
    if (e.key == " ") {
      e.preventDefault();
      clic();
    }
  });
});
