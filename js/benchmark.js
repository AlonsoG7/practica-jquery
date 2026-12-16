// ===== Human Benchmark (versión JavaScript puro) =====
// Estados: inicial -> espera -> rojo -> final (y fallo si pulsas antes)
const zona = document.getElementById("zona");
const icono = document.getElementById("icono");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const empezar = document.getElementById("empezar");

let estado = "inicial";
let inicio = 0;
let temporizador = null;
const tiempos = [];

function pintar(clase, ic, tit, txt) {
  zona.className = "zona " + clase;
  icono.textContent = ic;
  titulo.textContent = tit;
  texto.textContent = txt;
  empezar.style.display = clase === "inicial" ? "" : "none";
}

function esperar() {
  estado = "espera";
  pintar("espera", "…", "Espera al rojo", "Pulsa cuando la pantalla se ponga roja.");
  const ms = 1500 + Math.random() * 3500; // entre 1,5 y 5 segundos
  temporizador = setTimeout(function () {
    estado = "rojo";
    pintar("rojo", "⚡", "¡PULSA!", "");
    inicio = performance.now();
  }, ms);
}

function actualizarResultados() {
  const ultimo = tiempos[tiempos.length - 1];
  const mejor = Math.min(...tiempos);
  const media = Math.round(tiempos.reduce((a, b) => a + b, 0) / tiempos.length);
  document.getElementById("ultimo").textContent = ultimo + " ms";
  document.getElementById("mejor").textContent = mejor + " ms";
  document.getElementById("media").textContent = media + " ms";
  document.getElementById("intentos").textContent = tiempos.length;
  const historial = document.getElementById("historial");
  historial.innerHTML = "";
  tiempos.slice(-10).reverse().forEach(function (t) {
    const li = document.createElement("li");
    li.textContent = t + " ms";
    historial.appendChild(li);
  });
}

function pulsar() {
  switch (estado) {
    case "inicial":
    case "final":
    case "fallo":
      esperar();
      break;
    case "espera":
      clearTimeout(temporizador);
      estado = "fallo";
      pintar("fallo", "✖", "¡Demasiado pronto!", "Pulsa para intentarlo de nuevo.");
      break;
    case "rojo": {
      const ms = Math.round(performance.now() - inicio);
      tiempos.push(ms);
      estado = "final";
      pintar("final", "⏱", ms + " ms", "Pulsa para volver a intentarlo.");
      actualizarResultados();
      break;
    }
  }
}

zona.addEventListener("pointerdown", function (e) {
  e.preventDefault();
  pulsar();
});

document.addEventListener("keydown", function (e) {
  if (e.code === "Space" || e.code === "Enter") {
    e.preventDefault();
    pulsar();
  }
});
