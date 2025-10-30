document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  // Selecciones de equipos
  const eq1 = document.querySelector('select[name="datosEquipo1"]');
  const eq2 = document.querySelector('select[name="datosEquipo2"]');
  // Marcadores (tienes dos inputs con el mismo name)
  const marcadores = document.querySelectorAll('input[name="Marcador"]');
  // Comentario (si lo agregas como pide la práctica)
  const comentario = document.getElementById("comentario");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // no recarga la página

    // Validar equipos
    if (eq1.value === "" || eq2.value === "") {
      alert("Debes seleccionar ambos equipos.");
      return;
    }
    if (eq1.value === eq2.value) {
      alert("Los equipos deben ser distintos.");
      return;
    }

    // Validar marcadores
    let vacios = [...marcadores].some(m => m.value.trim() === "");
    if (vacios) {
      alert("El marcador es obligatorio.");
      return;
    }

    // Validar comentario si existe
    if (comentario && comentario.value.trim() === "") {
      alert("Debes escribir un comentario.");
      return;
    }

    // Si todo está correcto
    alert("Pronóstico válido. Ahora puedes mostrarlo en el bloque inferior.");
    // Aquí después agregas la lógica para mostrar los resultados en #inferior
  });
});
