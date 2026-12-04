/* ==========================================================
   Dibuja la tarjeta a partir de datos.js
   ========================================================== */
(function () {
  const $ = (id) => document.getElementById(id);

  // Filas alternadas: arena (texto oscuro) y café (texto claro)
  const FILAS = [
    { fondo: "#A8966E", tinta: "#2B2118" },
    { fondo: "#7E6052", tinta: "#F4EFE6" }
  ];

  function renderPerfil() {
    $("nombre").textContent = PERFIL.nombre;
    $("rol").textContent = PERFIL.rol;

    $("enlaces").innerHTML = PERFIL.enlaces
      .map(e => `<li><a href="${e.url}" target="_blank" rel="noopener"><i class="${e.icono}" aria-hidden="true"></i> ${e.texto}</a></li>`)
      .join("");
  }

  function renderProyectos() {
    $("proyectos").innerHTML = PROYECTOS
      .map((p, i) => {
        const fila = FILAS[i % FILAS.length];
        return `
        <li class="proyecto" style="--fila: ${fila.fondo}; --tinta-fila: ${fila.tinta}">
          <span class="proyecto__numero" aria-hidden="true">${i + 1}</span>
          <div class="proyecto__info">
            <p class="proyecto__nombre">${p.nombre}</p>
            <p class="proyecto__tech">${p.tecnologias}</p>
          </div>
          <div class="proyecto__acciones">
            <a class="boton boton--repo" href="${p.repo}" target="_blank" rel="noopener">Repo</a>
            ${p.demo
              ? `<a class="boton boton--live" href="${p.demo}" target="_blank" rel="noopener">▶ Live</a>`
              : `<span class="boton boton--inactivo" aria-disabled="true">▶ Live</span>`}
          </div>
        </li>`;
      })
      .join("");
  }

  renderPerfil();
  renderProyectos();
})();