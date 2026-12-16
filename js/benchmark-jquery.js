// ===== Human Benchmark (versión jQuery) =====
// Estados: inicial -> espera -> rojo -> final (y fallo si pulsas antes)
$(function () {
  let estado = "inicial";
  let inicio = 0;
  let temporizador = null;
  const tiempos = [];

  function pintar(clase, icono, titulo, texto) {
    $("#zona").attr("class", "zona " + clase);
    $("#icono").text(icono);
    $("#titulo").text(titulo);
    $("#texto").text(texto);
    $("#empezar").toggle(clase === "inicial");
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
    const mejor = Math.min.apply(null, tiempos);
    const media = Math.round(tiempos.reduce(function (a, b) { return a + b; }, 0) / tiempos.length);
    $("#ultimo").text(ultimo + " ms");
    $("#mejor").text(mejor + " ms");
    $("#media").text(media + " ms");
    $("#intentos").text(tiempos.length);
    const $historial = $("#historial").empty();
    $.each(tiempos.slice(-10).reverse(), function (_, t) {
      $("<li>").text(t + " ms").appendTo($historial);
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
      case "rojo":
        const ms = Math.round(performance.now() - inicio);
        tiempos.push(ms);
        estado = "final";
        pintar("final", "⏱", ms + " ms", "Pulsa para volver a intentarlo.");
        actualizarResultados();
        break;
    }
  }

  $("#zona").on("pointerdown", function (e) {
    e.preventDefault();
    pulsar();
  });

  $(document).on("keydown", function (e) {
    if (e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      pulsar();
    }
  });
});
