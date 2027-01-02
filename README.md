# Portafolio · Joaquín Weimann

Mi portafolio personal como desarrollador web Jr.

🔗 **Online:** https://joacoooweimann.github.io/Portafolio/

**Tecnologías:** HTML, CSS, Bootstrap 5, Bootstrap Icons, un poco de JavaScript. Publicado con **GitHub Pages**.

---

## Estructura

```
Portafolio/
├── index.html   ← Todo el contenido (una sola página con secciones)
├── style.css    ← Estilos propios, ordenados por sección (NAV, MAIN, conocimientos, proyectos, contacto)
├── script.js   ← Fondo de la portada, tarjetas con galería y animaciones al bajar
├── idioma.js   ← Botón ES/EN y la traducción al inglés de cada texto
└── imgs/        ← Logos de tecnologías, foto, capturas de proyectos y el CV en PDF
```

Secciones de `index.html` (cada una tiene un `id` para que el menú pueda saltar a ella con `href="#id"`):

| Sección | `id` | Qué tiene |
|---|---|---|
| Header | `inicio` | Navbar de Bootstrap que se colapsa en un botón en celular |
| Presentación | — | Nombre, título, frase y botón para descargar el CV |
| Sobre mí | `conocimientos` | Texto, educación y tecnologías (actuales, aprendiendo y de la escuela) |
| Mi trabajo actual | `experiencia` | Tareas del trabajo actual, por áreas |
| Proyectos | `proyectos` | Dos grupos de tarjetas: `proyectos-propios` y `proyectos-ia` |
| Contacto | `contacto` | Redes y formulario que llega por email |

---

## Cómo agregar un proyecto nuevo

1. Sacar dos o tres capturas en formato 16:10 y guardarlas en `imgs/` como `nombre-1.jpg`, `nombre-2.jpg`, etc. Cada una es un `<li>` de `.galeria`, con su texto.
2. En `index.html`, copiar el `<article class="card">` completo y pegarlo en el grupo que corresponda: **Proyectos propios** o **Proyectos desarrollados con IA**. En los de IA, explicar bien la parte técnica en "Cómo funciona". Cambiar además el `id` de la tarjeta y su `aria-controls`.
3. Cambiar: la imagen, los íconos de tecnologías, el título, la descripción y los links de **Código** y **Demo**.

4. Agregar la traducción de los textos nuevos en `idioma.js`. Lo que no esté ahí se ve en español también en la versión en inglés.

Para compartir el portfolio directamente en inglés: `https://joacoooweimann.github.io/Portafolio/?lang=en`.

No hay que tocar el CSS ni `script.js`: `.containercard` es una grilla que acomoda las tarjetas sola, y `script.js` toma todas las que haya.

---

## Formulario de contacto (Web3Forms)

GitHub Pages solo sirve archivos estáticos: no puede procesar un formulario. Por eso se usa [Web3Forms](https://web3forms.com), un servicio gratuito que recibe el POST y lo reenvía por email.

```html
<form action="https://api.web3forms.com/submit" method="POST">
  <input type="hidden" name="access_key" value="TU-CLAVE">   <!-- se pide gratis con el email en web3forms.com; es pública -->
  <input type="hidden" name="subject" value="Nuevo mensaje desde el portafolio"> <!-- asunto del email -->
  <input type="hidden" name="redirect" value="https://.../?enviado=1">   <!-- a dónde volver; "enviado" muestra el aviso de gracias -->
```

Antes se usaba FormSubmit, que dejó de funcionar a fines de diciembre de 2026.

## Cambios de la actualización 2026

**Contenido**
- Título: "Desarrollador Web Jr." (antes: "Técnico informático", que pasó a Educación).
- "Sobre mí" actualizado: edad, UTN, trabajo actual, stack y que estoy aprendiendo Node.js.
- Educación: se agregó Ingeniería en Sistemas (UTN). El inglés B1 figura como chip en "Sobre mí".
- Nueva sección **Experiencia** con el trabajo actual (soporte técnico).
- CV actualizado y link de LinkedIn corregido.
- **Stack** (HTML, CSS, JavaScript, Bootstrap, PHP, MySQL, Git) y **Aprendiendo** (Node.js).
- "Sobre mí", Educación, Stack y Experiencia pasaron de texto plano a **paneles** (`.panel`) con íconos de Bootstrap Icons. Los datos clave están en "chips" y la educación en una línea de tiempo hecha con `border-left` + `::before`.
- Proyectos: divididos en **Proyectos propios** (las [landing pages para comercios](https://github.com/JoacoooWeimann/landing-pages)) y **Proyectos desarrollados con IA** (Wagenda y BROSSS, que junta el bot y la página web).
- Cada proyecto se expande al presionarlo y muestra una galería de capturas. La animación usa **View Transitions**; si el navegador no la soporta, abre sin animar.
- Etiquetas `og:` para que el link se vea con título e imagen al compartirlo en WhatsApp o LinkedIn.

**Correcciones**
- **Desborde horizontal en celular:** había elementos con `row` y `container` en la misma etiqueta. `.row` usa márgenes negativos pensados para ir *dentro* de un `.container`, no en el mismo elemento. Ahora es `container > row > col`.
- **Favicon roto:** la ruta decía `IMGS/` y la carpeta es `imgs/`. En Windows da igual, pero los servidores (como GitHub Pages) distinguen mayúsculas de minúsculas.
- `lang="es"` (estaba en `"en"`): lo usan los lectores de pantalla, el traductor y Google.
- Un solo `<h1>` por página. Las secciones usan `<h2>` y las tarjetas `<h3>`; así se ve el orden de importancia del contenido.
- Había un `<p>` dentro del `<h1>` y un `<button>` dentro de un `<a>`: son HTML inválido. El botón del CV ahora es un `<a class="btn-cv">`.
- La clase propia `.btn` pisaba la `.btn` de Bootstrap. Se renombró a `.btn-enviar`.
- Imágenes con `alt`, campos del formulario con `required` y `aria-label`.
- Se borraron estilos que ya no usaba ningún elemento (`.action-bottom-bar`, `.form-txt`, etc.).
- En celular, el menú se cierra solo al tocar una opción (JavaScript al final del `index.html`).

---

## Pendiente

- [x] CV actualizado en `imgs/WeimannJoaquin.pdf` (español) e `imgs/WeimannJoaquin-EN.pdf` (inglés). Para cambiarlos en el futuro, reemplazar el archivo con el mismo nombre.

---

## Seguridad y privacidad

- **No subir datos sensibles** (DNI, dirección, fecha de nacimiento) al repo: todo lo que se sube queda en el **historial de Git**, aunque después se reemplace el archivo. Para sacarlo hay que reescribir el historial.
- `netlify.toml` agrega cabeceras HTTP de seguridad cuando el sitio se publica en Netlify.
- El formulario tiene un campo **honeypot** (`botcheck`) oculto para frenar bots de spam.
- Los commits usan el email privado de GitHub (`...@users.noreply.github.com`) en lugar del personal.
