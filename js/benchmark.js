var estado = "inicio";
var tiempoInicio;
var espera;
var tiempos = [];
var zona = document.getElementById("zona");

function mostrar(clase, icono, titulo, texto) {
  zona.className = "zona " + clase;
  document.getElementById("icono").textContent = icono;
  document.getElementById("titulo").textContent = titulo;
  document.getElementById("texto").textContent = texto;
  if (clase == "inicial") {
    document.getElementById("empezar").style.display = "";
  } else {
    document.getElementById("empezar").style.display = "none";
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
  var ultimo = tiempos[tiempos.length - 1];
  document.getElementById("ultimo").textContent = ultimo + " ms";
  document.getElementById("mejor").textContent = mejor + " ms";
  document.getElementById("media").textContent = Math.round(suma / tiempos.length) + " ms";
  document.getElementById("intentos").textContent = tiempos.length;
  var li = document.createElement("li");
  li.textContent = ultimo + " ms";
  document.getElementById("historial").prepend(li);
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

zona.addEventListener("mousedown", clic);

document.addEventListener("keydown", function (e) {
  if (e.key == " ") {
    e.preventDefault();
    clic();
  }
});
