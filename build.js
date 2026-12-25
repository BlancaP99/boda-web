// Genera las páginas HTML: node build.js
// Cambia aquí textos, horarios y regalos. No edites a mano los .html (salvo _formulario.html).
const fs = require("fs");
const V = 15; // súbelo con cada cambio de styles.css o script.js

// HORAS PROVISIONALES, salvo las 17:00 y las 04:00 del sábado
const dias = [
  { id: "jueves", dia: "Jueves", num: 21, foto: "cigarral-toledo", titulo: "Bienvenida", planes: [
    ["19:30", "Cóctel", "Cigarral de los Menores"],
    ["21:30", "Cena", "La Ermita"]] },
  { id: "viernes", dia: "Viernes", num: 22, foto: "toledo-murallas", titulo: "Toledo y preboda", planes: [
    ["11:00", "Paseo por la ciudad", "Casco histórico"],
    ["20:30", "Preboda", "Cigarral El Carmen"]] },
  { id: "sabado", dia: "Sábado", num: 23, foto: "galiana-arcos", titulo: "La boda", planes: [
    ["17:00", "Ceremonia", "Iglesia por confirmar"],
    ["18:30", "Cóctel", "Palacio de Galiana"],
    ["21:00", "Cena", "Palacio de Galiana"],
    ["00:00", "Fiesta", "Palacio de Galiana"],
    ["04:00", "Últimos autobuses", "Vuelta a Toledo"]] },
  { id: "domingo", dia: "Domingo", num: 24, foto: "toledo-puerta", titulo: "Despedida", planes: [
    ["14:00", "Comida", "El Cardenal"]] },
];

// REGALOS INVENTADOS, para ver el estilo
const regalos = [
  { titulo: "El viaje", texto: "Nos vamos tres semanas a Japón.", lista: [
    ["Una cena en Kioto", "Para dos, junto al río Kamo", 120],
    ["Noche en un ryokan", "Con baño termal y desayuno", 240],
    ["Tren a los Alpes japoneses", "Dos billetes de ida y vuelta", 160],
    ["Clase de cerámica", "Una mañana en un taller de Mashiko", 90],
    ["Entradas a las islas del arte", "Naoshima y Teshima", 70]] },
  { titulo: "La casa", texto: "Estamos montando nuestra primera casa.", lista: [
    ["Vajilla de Talavera", "Un servicio para dos", 110],
    ["Copas de vino", "Juego de seis, sopladas a mano", 85],
    ["Mantelería de lino", "Mantel y ocho servilletas", 150],
    ["Lámpara para el salón", "Una parte de la que nos gusta", 100],
    ["Un olivo", "Para la terraza", 60]] },
];

const menu = [
  ["index.html", "Inicio"],
  ["index.html#boda", "La boda"],
  ["fin-de-semana.html", "El fin de semana"],
  ["toledo.html", "Toledo y Galiana"],
  ["lista-de-bodas.html", "Lista de bodas"],
  ["confirmar.html", "Confirmar"],
];

const foto = (f, alt = "") => `<img src="assets/fotos/${f}.jpg" alt="${alt}">`;
const planes = d => `<dl class="plans">
${d.planes.map(([h, p, l]) => `            <div><dt>${h}</dt><dd><strong>${p}</strong><span>${l}</span></dd></div>`).join("\n")}
          </dl>`;
const nota = `<p class="note">Horarios orientativos, os los confirmaremos más adelante.</p>`;
const form = fs.readFileSync("_formulario.html", "utf8").trimEnd();
const franjas = f => `<div class="strips" aria-hidden="true" style="--foto: url('assets/fotos/${f}.jpg')">
        <div class="strip strip--inset" style="--y: 6%"></div>
        <div class="strip strip--wide" style="--y: 47%"></div>
        <div class="strip strip--inset" style="--y: 88%"></div>
      </div>`;

function pagina(archivo, titulo, contenido) {
  const inicio = archivo === "index.html";
  fs.writeFileSync(archivo, `<!DOCTYPE html>
<html lang="es">
<!-- Generado con build.js: los cambios se hacen allí -->
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${titulo}</title>
  <meta name="description" content="Boda de Blanca Palazuelo y Béla von Ullmann · Palacio de Galiana, Toledo · 23 de octubre de 2027">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css?v=${V}">
</head>
<body>
${inicio ? "" : `  <a class="name page-name" href="index.html">Blanca &amp; Béla</a>\n`}  <button class="menu-btn" id="menu-open" aria-expanded="false" aria-controls="menu">Menú</button>

  <nav class="menu" id="menu" aria-hidden="true">
    <button class="menu__close" id="menu-close">Cerrar</button>
    <ol>
${menu.map(([h, t]) => `      <li><a href="${h}"${h === archivo ? ' aria-current="page"' : ""}>${t}</a></li>`).join("\n")}
    </ol>
  </nav>

  <main>
${contenido}
  </main>

  <footer class="footer">
    <p class="name">Blanca &amp; Béla</p>
    <p class="soft">Toledo, 23 de octubre de 2027</p>
  </footer>

  <script src="script.js?v=${V}"></script>
</body>
</html>
`);
}

pagina("index.html", "Blanca &amp; Béla · 23.10.2027", `    <section class="hero" id="inicio">
      <div class="hero__paper">
        <h1 class="name">Blanca &amp; Béla</h1>
        <figure class="framed">
          <div class="picture">${foto("blanca-bela", "Blanca y Béla")}</div>
          <figcaption><strong>23 de octubre de 2027</strong><br>Palacio de Galiana, Toledo</figcaption>
        </figure>
      </div>
      <figure class="hero__photo">${foto("galiana-cipreses", "Jardín del Palacio de Galiana")}</figure>
    </section>

    <section class="text-block">
      <h2 class="title">Nos casamos</h2>
      <p class="prose">Queremos compartir con vosotros un fin de semana en Toledo, una ciudad que guarda siglos de historia en cada calle. Unos días para celebrar, pasear despacio y estar juntos.</p>
    </section>

    <section class="galiana" id="galiana">
      ${franjas("galiana-arcos")}
      <div class="text-block text-block--tight">
        <h2 class="title">Galiana</h2>
        <p class="prose">A orillas del Tajo, entre cipreses y hiedra, se levanta el Palacio de Galiana. Ladrillo, yeserías y arcos lobulados de un Toledo donde se cruzaban tres culturas. Aquí lo celebraremos.</p>
        <a class="more" href="toledo.html#galiana">Su historia</a>
      </div>
    </section>

    <section class="boda" id="boda">
      <figure class="tall-photo">${foto("galiana-jardin", "Jardín y torres del Palacio de Galiana")}</figure>
      <div class="text-block text-block--tight">
        <h2 class="title">La boda</h2>
        <p class="lead"><strong>Sábado, 23 de octubre de 2027</strong></p>
        <p class="prose">La ceremonia será a las cinco de la tarde en Toledo. Después, cóctel, cena y fiesta en el Palacio de Galiana. Habrá autobuses de vuelta a la ciudad hasta las cuatro de la madrugada.</p>
      </div>
    </section>

    <!-- Cada día cambia la foto y el plan -->
    <section class="weekend" id="fin-de-semana">
      <div class="weekend__photos" aria-hidden="true">
${dias.map((d, i) => `        <img src="assets/fotos/${d.foto}.jpg" alt="" data-day="${d.id}"${i === 0 ? ' class="is-on"' : ""}>`).join("\n")}
      </div>
      <div class="weekend__paper">
        <h2 class="title">El fin de semana</h2>
        <div class="tabs" role="tablist" aria-label="Días">
${dias.map((d, i) => `          <button role="tab" id="tab-${d.id}" aria-controls="plan-${d.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""} data-day="${d.id}"><span class="tabs__num">${d.num}</span><span class="tabs__day">${d.dia}</span></button>`).join("\n")}
        </div>
        <div class="panels">
${dias.map((d, i) => `        <div class="panel${i === 0 ? " is-on" : ""}" role="tabpanel" id="plan-${d.id}" aria-labelledby="tab-${d.id}">
          <h3>${d.titulo}</h3>
          ${planes(d)}
        </div>`).join("\n")}
        </div>
        <a class="more weekend__more" href="fin-de-semana.html">Horario completo</a>
        ${nota}
      </div>
    </section>

    <section class="text-block" id="toledo">
      <h2 class="title">Toledo</h2>
      <p class="prose">Cristianos, musulmanes y judíos convivieron durante siglos en sus calles. Es Patrimonio de la Humanidad y está a treinta y tres minutos de Madrid en tren.</p>
      <a class="more" href="toledo.html">Descubrir la ciudad</a>
    </section>

    <figure class="wide-photo">${foto("toledo-arco", "Toledo desde el puente de San Martín")}</figure>

    <section class="text-block rsvp" id="confirmar">
      <h2 class="title">Confirmar asistencia</h2>
${form}
    </section>`);

pagina("fin-de-semana.html", "El fin de semana · Blanca &amp; Béla", `    <section class="text-block page-intro">
      <h1 class="title">El fin de semana</h1>
      <p class="prose">Cuatro días en Toledo, del 21 al 24 de octubre de 2027. Venid a todo lo que podáis.</p>
    </section>

    <div class="schedule">
${dias.map(d => `      <section class="schedule__day" id="${d.id}">
        <figure>${foto(d.foto)}</figure>
        <div>
          <h2><span class="schedule__num">${d.num}</span>${d.dia}</h2>
          <p class="soft">${d.titulo}</p>
          ${planes(d)}
        </div>
      </section>`).join("\n")}
    </div>

    <section class="text-block">
      ${nota}
      <a class="more" href="confirmar.html">Confirmar asistencia</a>
    </section>`);

const visitas = [
  ["Catedral de Santa María", "Gótica, con la sacristía de El Greco"],
  ["Santa María la Blanca", "Sinagoga de arcos de herradura blancos"],
  ["Sinagoga del Tránsito", "Yeserías mudéjares y Museo Sefardí"],
  ["Cristo de la Luz", "Una pequeña mezquita del año 999"],
  ["San Juan de los Reyes", "El claustro de los Reyes Católicos"],
  ["Mirador del Valle", "La mejor vista, al caer la tarde"],
];
pagina("toledo.html", "Toledo y Galiana · Blanca &amp; Béla", `    <section class="text-block page-intro">
      <h1 class="title">Toledo</h1>
      <p class="prose">Cristianos, musulmanes y judíos convivieron durante siglos en sus calles, y la ciudad guarda sus huellas en sinagogas, mezquitas, iglesias mudéjares y en su catedral. Es Patrimonio de la Humanidad desde 1987.</p>
    </section>

    <figure class="wide-photo">${foto("toledo-murallas", "Murallas de Toledo y puerta de Bisagra")}</figure>

    <section class="text-block">
      <h2 class="title">Qué ver</h2>
      <ul class="visits">
${visitas.map(([n, t]) => `        <li><strong>${n}</strong><span>${t}</span></li>`).join("\n")}
      </ul>
    </section>

    <section class="galiana" id="galiana">
      ${franjas("galiana-arcos")}
      <div class="text-block text-block--tight">
        <h2 class="title">La historia de Galiana</h2>
        <p class="prose">A orillas del Tajo, donde según la tradición el rey Al-Mamún tuvo en el siglo XI su almunia de huertas y jardines, se levanta el Palacio de Galiana. Su arquitectura mudéjar, de ladrillo, yeserías y arcos lobulados, une la tradición islámica y la cristiana de Toledo.</p>
        <p class="prose">Su nombre viene de una leyenda medieval, la de la princesa Galiana. Estuvo en ruinas hasta que, en 1959, Carmen Marañón y Alejandro Fernández de Araoz lo devolvieron a la vida, y con ellos nació el jardín de cipreses y hiedra en el que celebraremos.</p>
      </div>
    </section>

    <figure class="wide-photo">${foto("toledo-puerta", "Puerta de Alfonso VI, Toledo")}</figure>

    <section class="text-block">
      <h2 class="title">Cómo llegar</h2>
      <ul class="visits">
        <li><strong>En tren</strong><span>33 minutos desde Madrid Atocha</span></li>
        <li><strong>En coche</strong><span>Una hora desde Madrid</span></li>
        <li><strong>Dónde dormir</strong><span>Muy pronto, nuestros hoteles favoritos</span></li>
      </ul>
    </section>`);

pagina("lista-de-bodas.html", "Lista de bodas · Blanca &amp; Béla", `    <section class="text-block page-intro">
      <h1 class="title">Lista de bodas</h1>
      <p class="prose">Que vengáis a Toledo es el mejor regalo. Si además queréis tener un detalle con nosotros, estas son algunas cosas que nos hacen ilusión.</p>
    </section>

    <div class="gifts">
${regalos.map(g => `      <section>
        <h2 class="title">${g.titulo}</h2>
        <p class="soft">${g.texto}</p>
        <ul>
${g.lista.map(([n, t, e]) => `          <li><strong>${n}</strong><span>${t}</span><b>${e} €</b></li>`).join("\n")}
        </ul>
      </section>`).join("\n")}
    </div>

    <section class="text-block">
      <h2 class="title">Cómo hacerlo</h2>
      <p class="prose">Elegid lo que más os guste, entero o a medias con alguien, o la cantidad que queráis. Os daremos los datos para la transferencia en persona o por mensaje. Poned en el concepto vuestro nombre y el regalo.</p>
    </section>

    <figure class="wide-photo">${foto("jardin-mesas")}</figure>`);

pagina("confirmar.html", "Confirmar asistencia · Blanca &amp; Béla", `    <section class="text-block page-intro rsvp" id="confirmar">
      <h1 class="title">Confirmar asistencia</h1>
${form}
    </section>`);

console.log("Páginas generadas");
