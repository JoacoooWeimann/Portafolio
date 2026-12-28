// Portada animada, tarjetas de proyectos con galería y secciones que aparecen al bajar.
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
    // Cerrada, se abre tocando cualquier parte. Abierta, se cierra solo con el título o "Cerrar"
    const abierta = tarjeta.classList.contains("abierta");
    if (abierta && !evento.target.closest(".card-toggle, .card-mas")) return;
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

/* ---------- Galería de capturas ---------- */
tarjetas.forEach((tarjeta) => {
  const galeria = tarjeta.querySelector(".galeria");
  const capturas = [...galeria.children];

  // El visor agrupa la galería con sus miniaturas
  const visor = document.createElement("div");
  visor.className = "visor";
  galeria.before(visor);

  const miniaturas = document.createElement("div");
  miniaturas.className = "miniaturas";
  capturas.forEach((captura, i) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.setAttribute("aria-label", `Ver captura: ${captura.querySelector("p").textContent}`);
    const imagen = captura.querySelector("img").cloneNode();
    imagen.alt = "";
    boton.append(imagen);
    boton.addEventListener("click", (evento) => {
      evento.stopPropagation();
      galeria.scrollTo({
        left: i * galeria.clientWidth,
        behavior: sinMovimiento.matches ? "instant" : "smooth",
      });
    });
    miniaturas.append(boton);
  });
  visor.append(galeria, miniaturas);

  // Marca la miniatura de la captura que se está viendo, también al deslizar con el dedo
  const marcarActual = () => {
    const actual = Math.round(galeria.scrollLeft / (galeria.clientWidth || 1));
    [...miniaturas.children].forEach((b, i) => b.setAttribute("aria-current", i === actual));
  };
  galeria.addEventListener("scroll", marcarActual);
  marcarActual();
});

/* ---------- Luz que sigue al mouse ---------- */
tarjetas.forEach((tarjeta) => {
  tarjeta.addEventListener("pointermove", (evento) => {
    const caja = tarjeta.getBoundingClientRect();
    tarjeta.style.setProperty("--x", `${evento.clientX - caja.left}px`);
    tarjeta.style.setProperty("--y", `${evento.clientY - caja.top}px`);
  });
});

/* ---------- Red de puntos de la portada ---------- */
const lienzo = document.getElementById("red");
const pincel = lienzo.getContext("2d");
const DISTANCIA = 140; // hasta cuántos píxeles se unen dos puntos
let puntos = [];
let mouse = null;
let cuadro = null;

function prepararRed() {
  const { clientWidth: ancho, clientHeight: alto } = lienzo;
  const escala = Math.min(window.devicePixelRatio || 1, 2);
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  pincel.setTransform(escala, 0, 0, escala, 0, 0);
  const cantidad = Math.min(80, Math.round((ancho * alto) / 14000));
  puntos = Array.from({ length: cantidad }, () => ({
    x: Math.random() * ancho,
    y: Math.random() * alto,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
  }));
  dibujarRed();
}

function dibujarRed() {
  pincel.clearRect(0, 0, lienzo.clientWidth, lienzo.clientHeight);
  const nodos = mouse ? [...puntos, mouse] : puntos;
  nodos.forEach((a, i) => {
    pincel.fillStyle = "rgba(75, 227, 193, 0.6)";
    pincel.beginPath();
    pincel.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
    pincel.fill();
    for (const b of nodos.slice(i + 1)) {
      const distancia = Math.hypot(a.x - b.x, a.y - b.y);
      if (distancia > DISTANCIA) continue;
      pincel.strokeStyle = `rgba(110, 198, 255, ${0.35 * (1 - distancia / DISTANCIA)})`; // más lejos, más tenue
      pincel.beginPath();
      pincel.moveTo(a.x, a.y);
      pincel.lineTo(b.x, b.y);
      pincel.stroke();
    }
  });
}

function moverRed() {
  puntos.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > lienzo.clientWidth) p.vx *= -1;
    if (p.y < 0 || p.y > lienzo.clientHeight) p.vy *= -1;
  });
  dibujarRed();
  cuadro = requestAnimationFrame(moverRed);
}

prepararRed();
let anchoAnterior = lienzo.clientWidth;
window.addEventListener("resize", () => {
  // En celular, la barra del navegador cambia el alto al bajar: solo importa el ancho
  if (lienzo.clientWidth === anchoAnterior) return;
  anchoAnterior = lienzo.clientWidth;
  prepararRed();
});

if (!sinMovimiento.matches) {
  const portada = document.querySelector(".portada");
  portada.addEventListener("pointermove", (evento) => {
    const caja = lienzo.getBoundingClientRect();
    mouse = { x: evento.clientX - caja.left, y: evento.clientY - caja.top };
  });
  portada.addEventListener("pointerleave", () => (mouse = null));

  // Se anima solo mientras la portada está a la vista
  new IntersectionObserver(([entrada]) => {
    cancelAnimationFrame(cuadro);
    if (entrada.isIntersecting) moverRed();
  }).observe(portada);
}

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
