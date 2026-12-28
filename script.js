// Tarjetas de proyectos que se expanden y secciones que aparecen al bajar.
// Sin JavaScript, la página muestra todo el contenido abierto (ver ".js" en style.css).
document.documentElement.classList.add("js");

const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Tarjetas ---------- */
const tarjetas = [...document.querySelectorAll("#proyectos .card")];

// Un nombre único por tarjeta: así el navegador sabe cuál animar entre un estado y otro
tarjetas.forEach((tarjeta) => {
  tarjeta.style.viewTransitionName = `proyecto-${tarjeta.id}`;
});

function marcar(tarjeta, abierta) {
  tarjeta.classList.toggle("abierta", abierta);
  tarjeta.querySelector(".card-toggle").setAttribute("aria-expanded", abierta);
  tarjeta.querySelector(".card-mas span").textContent = abierta ? "Cerrar" : "Ver más";
}

// Abre o cierra una tarjeta. Solo puede haber una abierta a la vez.
function alternar(tarjeta) {
  const abrir = !tarjeta.classList.contains("abierta");
  const cambiar = () => {
    tarjetas.forEach((t) => marcar(t, t === tarjeta && abrir));
    tarjeta.scrollIntoView({ block: "nearest", behavior: "instant" });
  };

  // View Transitions anima el cambio de tamaño. Si el navegador no lo soporta, cambia sin animar.
  if (document.startViewTransition && !sinMovimiento.matches) {
    document.startViewTransition(cambiar);
  } else {
    cambiar();
  }
}

tarjetas.forEach((tarjeta) => {
  tarjeta.addEventListener("click", (evento) => {
    // Los links y el texto del detalle no cierran la tarjeta
    if (evento.target.closest(".detalle")) return;
    alternar(tarjeta);
  });
});

document.addEventListener("keydown", (evento) => {
  if (evento.key !== "Escape") return;
  const abierta = tarjetas.find((t) => t.classList.contains("abierta"));
  if (!abierta) return;
  alternar(abierta);
  abierta.querySelector(".card-toggle").focus();
});

/* ---------- Aparecer al bajar ---------- */
if ("IntersectionObserver" in window && !sinMovimiento.matches) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target); // se anima una sola vez
    });
  });

  document.querySelectorAll(".panel, .grupo > h3, .containercard").forEach((elemento) => {
    elemento.classList.add("aparece");
    observador.observe(elemento);
  });
}
