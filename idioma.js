// Botón ES/EN. El español es el idioma por defecto y está escrito en index.html.
// Acá va la traducción: a la izquierda el texto en español, igual que en el HTML, y a la derecha en inglés.
// Si se cambia un texto en el HTML, hay que cambiarlo también acá. Lo que no está en la lista queda en español.
const INGLES = {
  // Título de la pestaña y menú
  "Joaquín Weimann | Desarrollador Web Jr.": "Joaquín Weimann | Junior Web Developer",
  "Abrir menú": "Open menu",
  "Logo de Joaquín Weimann": "Joaquín Weimann's logo",
  "Inicio": "Home",
  "Conocimientos": "Skills",
  "Experiencia": "Experience",
  "Proyectos": "Projects",
  "Contacto": "Contact",

  // Portada
  "Hola, soy Joaquín": "Hi, I'm Joaquín",
  "Desarrollador": "Junior",
  "Web Jr.": "Web Developer",
  "Ver proyectos": "View projects",
  "Descargar CV": "Download CV (English)",
  "Foto de Joaquín Weimann": "Photo of Joaquín Weimann",
  "Desarrollo web": "Web development",
  "Redes y soporte": "Networks & support",
  "Sistemas · UTN": "Systems Eng. · UTN",

  // Sobre mí
  "Sobre mí": "About me",
  "Tengo 21 años, soy técnico informático y estudiante de Ingeniería en Sistemas. Hoy trabajo en soporte técnico y mi objetivo es el desarrollo web: construyo sitios con HTML, CSS, JavaScript, Bootstrap y PHP, y estoy aprendiendo Node.js para sumar backend. Busco mi primera experiencia profesional como desarrollador.":
    "I'm 21, a qualified IT technician and a Systems Engineering student. I currently work in technical support and my goal is web development: I build sites with HTML, CSS, JavaScript, Bootstrap and PHP, and I'm learning Node.js to add backend skills. I'm looking for my first professional experience as a developer.",
  "Ingeniería en Sistemas · UTN": "Systems Engineering · UTN",
  "Soporte técnico IT": "IT support",
  "Inglés intermedio (B1)": "Intermediate English (B1)",
  "Educación": "Education",
  "Ingeniería en Sistemas": "Systems Engineering",
  "2025 - Actualidad": "2025 - Present",
  "Técnico Informático": "IT Technician",
  "Escuela Técnica N°1 de Grand Bourg": "Technical High School No. 1, Grand Bourg",
  "Aprendiendo:": "Learning:",

  // Mi trabajo actual
  "Mi trabajo actual": "My current job",
  "Soporte Técnico Informático": "IT Support Technician",
  "Actual": "Current",
  "Centro de Operaciones Municipal · Abril 2025 - Actualidad": "Municipal Operations Center · April 2025 - Present",
  "Soporte a usuarios": "User support",
  "Asistencia presencial y remota al personal.": "On-site and remote assistance for staff.",
  "Seguimiento de incidencias con sistema de tickets.": "Incident tracking with a ticketing system.",
  "Diagnóstico, mantenimiento y actualización de computadoras con Windows.": "Diagnosis, maintenance and upgrades of Windows computers.",
  "Redes": "Networks",
  "Planificación, armado y mantenimiento de infraestructura de red.": "Planning, setup and maintenance of network infrastructure.",
  "Configuración de radios y enlaces de comunicación.": "Configuration of radios and communication links.",
  "Videovigilancia y campo": "CCTV and field work",
  "Instalación y mantenimiento de cámaras de seguridad.": "Installation and maintenance of security cameras.",
  "Resolución de fallas en campo, con trabajo en altura.": "On-site troubleshooting, including work at height.",
  "Cámara": "Camera",
  "Radioenlace": "Radio link",
  "Servidor": "Server",
  "Puesto de trabajo": "Workstation",
  "Ejemplo ilustrativo de una red con cámaras. No representa la red real de mi trabajo.": "Illustrative example of a network with cameras. It does not represent the real network at my job.",

  // Proyectos: textos que se repiten
  "Ver más": "See more",
  "Cerrar": "Close",
  "Qué hace": "What it does",
  "Cómo funciona": "How it works",
  "Código": "Code",
  "Portada": "Home page",

  // Proyectos propios
  "Proyectos propios": "My own projects",
  "Cuatro sitios de muestra para comercios. Abrí uno para ver capturas y cómo está hecho.": "Four sample sites for small businesses. Open one to see screenshots and how it's built.",
  "La Tribu · Barbería": "La Tribu · Barbershop",
  "Landing con lista de servicios y reserva de turnos por WhatsApp.": "Landing page with a service list and appointment booking via WhatsApp.",
  "Servicios con precios": "Services with prices",
  "Reserva de turno": "Appointment booking",
  "Muestra los servicios con sus precios.": "Shows the services with their prices.",
  "Valida que la fecha elegida no sea un día cerrado.": "Checks that the chosen date isn't a day the shop is closed.",
  "Arma el mensaje de WhatsApp con los datos del turno.": "Builds the WhatsApp message with the appointment details.",
  "Los servicios están en un solo array de JavaScript: de ahí salen las tarjetas y las opciones del formulario, así un precio se cambia en un único lugar.":
    "The services live in a single JavaScript array that generates both the cards and the form options, so a price is changed in only one place.",
  "Nómada · Tienda de ropa": "Nómada · Clothing store",
  "Catálogo con carrito de compras y pedido final por WhatsApp.": "Catalog with a shopping cart and checkout via WhatsApp.",
  "Catálogo con filtros y talles": "Catalog with filters and sizes",
  "Carrito con el pedido": "Cart with the order",
  "Filtra los productos por categoría.": "Filters products by category.",
  "Guarda el carrito aunque se cierre la página.": "Keeps the cart even if the page is closed.",
  "Envía el pedido completo por WhatsApp.": "Sends the full order via WhatsApp.",
  "CSS puro, sin frameworks. El JavaScript está dividido en módulos: datos, estado del carrito, presentación y eventos. El carrito se guarda en localStorage.":
    "Plain CSS, no frameworks. The JavaScript is split into modules: data, cart state, rendering and events. The cart is saved in localStorage.",
  "Café Aroma · Cafetería": "Café Aroma · Coffee shop",
  "Landing con menú por pestañas, reservas y cartel de abierto o cerrado.": "Landing page with a tabbed menu, reservations and an open/closed sign.",
  "Portada con cartel de abierto o cerrado": "Home page with an open/closed sign",
  "Menú por pestañas": "Tabbed menu",
  "Reserva de mesa": "Table reservation",
  "Indica si el local está abierto en este momento.": "Shows whether the shop is open right now.",
  "Organiza el menú en pestañas.": "Organizes the menu in tabs.",
  "Recibe reservas de mesa por formulario.": "Takes table reservations through a form.",
  "El cartel compara la hora actual con los horarios del local y se actualiza cada minuto. Las reservas usan Netlify Forms, sin backend propio.":
    "The sign compares the current time with the opening hours and updates every minute. Reservations use Netlify Forms, with no custom backend.",
  "Forja · Gimnasio": "Forja · Gym",
  "Landing con planes, calculadora de IMC y clase de prueba.": "Landing page with plans, a BMI calculator and a trial class.",
  "Planes mensuales y anuales": "Monthly and yearly plans",
  "Calculadora de IMC": "BMI calculator",
  "Alterna los planes entre precio mensual y anual.": "Switches plans between monthly and yearly prices.",
  "Calcula el índice de masa corporal.": "Calculates the body mass index.",
  "Reserva la clase de prueba por WhatsApp.": "Books the trial class via WhatsApp.",
  "Hecha con Tailwind CSS. Los planes salen de un archivo de configuración, y el precio anual se calcula aplicando el descuento.":
    "Built with Tailwind CSS. The plans come from a configuration file, and the yearly price is calculated by applying the discount.",

  // Proyectos desarrollados con IA
  "Proyectos desarrollados con IA": "Projects built with AI",
  "Hechos con asistentes de IA como herramienta de desarrollo. Abrí uno para ver capturas y cómo funciona por dentro.": "Made using AI assistants as a development tool. Open one to see screenshots and how it works inside.",
  "Agenda personal con calendario, objetivos, seguimientos y grupos.": "Personal planner with a calendar, goals, trackers and groups.",
  "Calendario mensual": "Monthly calendar",
  "Objetivos con plan por semanas": "Goals with a weekly plan",
  "Seguimientos con su evolución": "Trackers with their progress",
  "Organiza tareas por día, con prioridad y categoría.": "Organizes tasks by day, with priority and category.",
  "Arma un plan por semanas para llegar a un objetivo con fecha límite.": "Builds a weekly plan to reach a goal with a deadline.",
  "Permite compartir tableros y rankings con amigos.": "Lets you share boards and rankings with friends.",
  "API REST con Node.js y Express, interfaz en React y base SQLite con Prisma. El login usa sesiones propias y hay 246 tests automáticos.":
    "REST API with Node.js and Express, a React interface and an SQLite database with Prisma. Login uses custom sessions, and there are 246 automated tests.",
  "BROSSS · Bot y página web": "BROSSS · Bot and website",
  "Bot y sitio web de mi comunidad de Discord, conectados entre sí.": "Bot and website for my Discord community, connected to each other.",
  "Página web del servidor": "The server's website",
  "Ranking que dibuja el bot (datos de ejemplo)": "Ranking drawn by the bot (sample data)",
  "Resumen de una partida (datos de ejemplo)": "Match summary (sample data)",
  "Reglas en la página web": "Rules on the website",
  "El bot dibuja el ranking de CS2 y el resumen de cada partida como imágenes.": "The bot draws the CS2 ranking and each match summary as images.",
  "También manda consejos semanales y avisa cuando un streamer está en vivo.": "It also sends weekly tips and announces when a streamer goes live.",
  "La página muestra estadísticas del servidor, streams, clips, reglas y staff.": "The website shows server stats, streams, clips, rules and staff.",
  "El bot corre con Node.js en GitHub Actions, sin servidor propio, y responde los comandos con un Cloudflare Worker. Cuando encuentra un clip nuevo lo guarda en un archivo JSON, y la página lo lee al abrirse. La web usa JavaScript sin frameworks y la API pública de Discord.":
    "The bot runs on Node.js in GitHub Actions, with no dedicated server, and answers commands through a Cloudflare Worker. When it finds a new clip it saves it to a JSON file, which the website reads on load. The website uses plain JavaScript and Discord's public API.",
  "Código del bot": "Bot code",
  "Código de la web": "Website code",
  "Ver la web": "Visit website",

  // Contacto
  "Redes Sociales": "Social media",
  "Nombre...": "Name...",
  "Nombre": "Name",
  "Mensaje...": "Message...",
  "Mensaje": "Message",
  "Enviar": "Send",
  "¡Gracias por tu mensaje! Te respondo pronto.": "Thanks for your message! I'll get back to you soon.",
};

const ATRIBUTOS = ["alt", "aria-label", "placeholder"];
const originales = new Map(); // guarda el texto en español de cada nodo, para poder volver
let idioma = "es";

// Traduce un texto suelto. También la usa script.js para "Ver más" y "Cerrar".
function traducir(texto) {
  if (idioma === "es") return texto;
  const limpio = texto.replace(/\s+/g, " ").trim(); // el HTML corta los textos largos en varias líneas
  if (INGLES[limpio]) return INGLES[limpio];

  // Las capturas se describen como "Proyecto: qué muestra", con la misma frase del epígrafe
  const [proyecto, frase] = limpio.split(": ");
  const epigrafe = frase && INGLES[frase[0].toUpperCase() + frase.slice(1)];
  return epigrafe ? `${proyecto}: ${epigrafe}` : texto;
}

function aplicarIdioma(nuevo) {
  idioma = nuevo;
  document.documentElement.lang = idioma;

  // Textos: se recorren todos los nodos de texto y se conservan los espacios de los costados
  const recorrido = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (recorrido.nextNode()) {
    const nodo = recorrido.currentNode;
    if (!nodo.data.trim() || nodo.parentElement.closest("script, style, .botones-idioma, .card-mas")) continue;
    if (!originales.has(nodo)) originales.set(nodo, nodo.data);
    const [, antes, texto, despues] = originales.get(nodo).match(/^(\s*)([\s\S]*?)(\s*)$/);
    nodo.data = antes + traducir(texto) + despues;
  }

  // Atributos que se leen o se muestran
  ATRIBUTOS.forEach((atributo) => {
    document.querySelectorAll(`[${atributo}]:not(.botones-idioma)`).forEach((elemento) => {
      const guardados = originales.get(elemento) ?? {};
      guardados[atributo] ??= elemento.getAttribute(atributo);
      originales.set(elemento, guardados);
      elemento.setAttribute(atributo, traducir(guardados[atributo]));
    });
  });

  // Cada idioma descarga su propio CV
  const cv = document.querySelector("#descargar-cv");
  cv.setAttribute("href", idioma === "en" ? "imgs/WeimannJoaquin-EN.pdf" : "imgs/WeimannJoaquin.pdf");
  cv.setAttribute("download", idioma === "en" ? "CV-WeimannJoaquin-EN" : "CV-WeimannJoaquin");

  // Al enviar el formulario se vuelve a la página en el mismo idioma
  const volver = document.querySelector("#volver");
  const destino = new URL(volver.value);
  destino.searchParams.set("lang", idioma);
  volver.value = destino;

  document.querySelectorAll(".card").forEach(rotularTarjeta); // de script.js

  const boton = document.querySelector(".botones-idioma");
  boton.setAttribute("aria-label", idioma === "es" ? "Switch to English" : "Cambiar a español");
  boton.querySelectorAll("span").forEach((s) => s.classList.toggle("activo", s.textContent.toLowerCase() === idioma));
}

document.querySelector(".botones-idioma").addEventListener("click", () => {
  aplicarIdioma(idioma === "es" ? "en" : "es");
  try {
    localStorage.setItem("idioma", idioma); // recuerda la elección para la próxima visita
  } catch {
    // Sin almacenamiento (modo privado, por ejemplo) el botón funciona igual
  }
});

// Idioma al entrar: el del link (?lang=en), el que se eligió antes o español
function idiomaInicial() {
  const delLink = new URLSearchParams(location.search).get("lang");
  if (delLink === "en" || delLink === "es") return delLink;
  try {
    return localStorage.getItem("idioma") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

aplicarIdioma(idiomaInicial());
