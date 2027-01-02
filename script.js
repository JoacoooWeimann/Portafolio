// Fondo de la portada, tarjetas de proyectos con galería y secciones que aparecen al bajar.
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
  rotularTarjeta(tarjeta);
}

// El texto del botón, en el idioma elegido ("traducir" está en idioma.js)
function rotularTarjeta(tarjeta) {
  const abierta = tarjeta.classList.contains("abierta");
  tarjeta.querySelector(".card-mas span").textContent = traducir(abierta ? "Cerrar" : "Ver más");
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
    boton.setAttribute("aria-label", captura.querySelector("p").textContent);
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

/* ---------- Lluvia de código de la portada (se mueve sola, no reacciona al mouse ni al dedo) ---------- */
const lienzo = document.getElementById("lluvia");
const pincel = lienzo.getContext("2d");
const SIMBOLOS = [..."<>/{}[]();=+01$#&"];
const SEPARACION = 24; // píxeles entre una columna y otra
const RENGLON = 18; // píxeles entre un símbolo y el de arriba
const LARGO = 12; // símbolos por columna
let columnas = [];
let cuadro = null;
let momentoAnterior = null;

function prepararLluvia() {
  const { clientWidth: ancho, clientHeight: alto } = lienzo;
  const escala = Math.min(window.devicePixelRatio || 1, 2);
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  pincel.setTransform(escala, 0, 0, escala, 0, 0);
  pincel.font = "14px monospace";
  columnas = Array.from({ length: Math.ceil(ancho / SEPARACION) }, (_, i) => ({
    x: i * SEPARACION + 6,
    y: Math.random() * (alto + LARGO * RENGLON),
    velocidad: 20 + Math.random() * 35, // píxeles por segundo
    simbolos: Array.from({ length: LARGO }, () => SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)]),
  }));
  dibujarLluvia();
}

function dibujarLluvia() {
  pincel.clearRect(0, 0, lienzo.clientWidth, lienzo.clientHeight);
  columnas.forEach(({ x, y, simbolos }) => {
    simbolos.forEach((simbolo, i) => {
      // El de abajo de todo brilla; los de arriba se van apagando
      pincel.fillStyle = i === 0 ? "rgba(75, 227, 193, 0.7)" : `rgba(110, 198, 255, ${0.35 * (1 - i / LARGO)})`;
      pincel.fillText(simbolo, x, y - i * RENGLON);
    });
  });
}

function moverLluvia(momento) {
  // Según el tiempo que pasó, así va igual de rápido en cualquier pantalla
  const segundos = momentoAnterior === null ? 0 : Math.min((momento - momentoAnterior) / 1000, 0.1);
  momentoAnterior = momento;
  columnas.forEach((columna) => {
    columna.y += columna.velocidad * segundos;
    if (columna.y > lienzo.clientHeight + LARGO * RENGLON) columna.y = 0; // salió entera: vuelve a empezar
  });
  dibujarLluvia();
  cuadro = requestAnimationFrame(moverLluvia);
}

prepararLluvia();
let anchoAnterior = lienzo.clientWidth;
window.addEventListener("resize", () => {
  // En celular, la barra del navegador cambia el alto al bajar: solo importa el ancho
  if (lienzo.clientWidth === anchoAnterior) return;
  anchoAnterior = lienzo.clientWidth;
  prepararLluvia();
});

// Se anima solo mientras la portada está a la vista
if (!sinMovimiento.matches) {
  new IntersectionObserver(([entrada]) => {
    cancelAnimationFrame(cuadro);
    momentoAnterior = null;
    if (entrada.isIntersecting) cuadro = requestAnimationFrame(moverLluvia);
  }).observe(lienzo);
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
