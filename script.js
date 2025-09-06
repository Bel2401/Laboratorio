// ==================================================
// 1. BANCO DE PREGUNTAS (10 preguntas)
// ==================================================
const preguntas = [
  {
    texto: "¿Qué aplicaciones de videollamadas crecieron durante la pandemia? (Puede haber más de una respuesta)",
    opciones: ["Zoom", "Skype", "Google Meet", "Discord"],
    respuestas: [0, 2]
  },
  {
    texto: "¿Qué apps de E-Commerce? (Puede haber más de una respuesta)",
    opciones: ["Mercado Libre / Mercado Pago", "“Correo Compras” (gobierno)", "Temu", "Tiendanube (Nuvemshop)"],
    respuestas: [0, 3]
  },
  {
    texto: "¿Qué plataforma se usó mucho para clases virtuales?",
    opciones: ["Microsoft365", "Classroom", "Blended", "Coursera"],
    respuestas: [1]
  },
  {
    texto: "¿Qué redes sociales aumentaron su uso en pandemia? (Puede haber más de una respuesta)",
    opciones: ["Instagram", "Facebook", "WhatsApp", "Telegram"],
    respuestas: [0, 2, 3]
  },
  {
    texto: "¿Qué dispositivos fueron más demandados?",
    opciones: ["Celulares", "Tablets", "Laptops", "Cámaras de video"],
    respuestas: [0, 2, 3]
  },
  {
    texto: "¿Qué herramienta de mensajería usaron los docentes?",
    opciones: ["WhatsApp", "Gmail", "Slack", "Messenger"],
    respuestas: [0, 1]
  },
  {
    texto: "¿Qué plataforma de streaming tuvo más suscriptores?",
    opciones: ["HBO", "Disney+", "Netflix", "Amazon Prime"],
    respuestas: [1, 2]
  },
  {
    texto: "¿Qué apps de entrega de comida crecieron? (Puede haber más de una respuesta)",
    opciones: ["PedidosYa", "UberEats", "Glovo", "Rappi"],
    respuestas: [0, 3]
  },
];

// ==================================================
// 2. VARIABLES
// ==================================================
let preguntaActual = 0;
let puntaje = 0;
let jugador = "";
let respuestasUsuario = [];

// ==================================================
// 3. ELEMENTOS DEL DOM
// ==================================================
const startScreen = document.getElementById("start-screen");
const quizDiv = document.getElementById("quiz");
const controlsDiv = document.getElementById("controls");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");
const scoreDiv = document.getElementById("score");

// ==================================================
// 4. FUNCIONES
// ==================================================
function iniciarJuego() {
  const nameInput = document.getElementById("player-name");
  jugador = nameInput.value.trim();

  if (jugador === "") {
    alert("Por favor, ingresa tu nombre");
    return;
  }

  startScreen.classList.add("hidden");
  quizDiv.classList.remove("hidden");
  controlsDiv.classList.remove("hidden");

  mostrarPregunta();
}

function mostrarPregunta() {
  const q = preguntas[preguntaActual];
  quizDiv.innerHTML = `<h2>${q.texto}</h2>`;

  q.opciones.forEach((opcion, index) => {
    const checked = (respuestasUsuario[preguntaActual] || []).includes(index) ? "checked" : "";
    const div = document.createElement("div");
    div.innerHTML = `
      <label>
        <input type="checkbox" value="${index}" ${checked}>
        <span>${opcion}</span>
      </label>`;
    quizDiv.appendChild(div);
  });

  // mostrar/ocultar botón atrás
  backBtn.style.display = preguntaActual === 0 ? "none" : "inline-block";
}

function validarRespuesta() {
  const checkboxes = quizDiv.querySelectorAll("input[type='checkbox']");
  const seleccionadas = [];
  checkboxes.forEach((c, i) => { if (c.checked) seleccionadas.push(i); });

  respuestasUsuario[preguntaActual] = seleccionadas;

  preguntaActual++;
  if (preguntaActual < preguntas.length) {
    mostrarPregunta();
  } else {
    calcularPuntaje();
    mostrarResultados();
  }
}

function irAtras() {
  if (preguntaActual > 0) {
    // guardar lo que esté marcado antes de retroceder
    const checkboxes = quizDiv.querySelectorAll("input[type='checkbox']");
    const seleccionadas = [];
    checkboxes.forEach((c, i) => { if (c.checked) seleccionadas.push(i); });
    respuestasUsuario[preguntaActual] = seleccionadas;

    preguntaActual--;
    mostrarPregunta();
  }
}

function calcularPuntaje() {
  puntaje = 0;
  preguntas.forEach((p, idx) => {
    const seleccionadas = (respuestasUsuario[idx] || []).slice().sort();
    const correctas = p.respuestas.slice().sort();
    if (JSON.stringify(seleccionadas) === JSON.stringify(correctas)) puntaje++;
  });
}

function mostrarResultados() {
  quizDiv.classList.add("hidden");
  controlsDiv.classList.add("hidden");
  scoreDiv.classList.remove("hidden");

  const emoji = puntaje >= (preguntas.length / 2) ? "🏆" : "😂";

  // encabezado con puntaje
  scoreDiv.innerHTML = `
    <h2>Jugador: ${jugador}</h2>
    <h2>Tu puntaje: ${puntaje}/${preguntas.length}</h2>
    <div class="emoji">${emoji}</div>
    <h3>Resumen de tus respuestas:</h3>
  `;

  // generar resumen de cada pregunta
  preguntas.forEach((p, idx) => {
    const seleccionadas = (respuestasUsuario[idx] || []).map(i => p.opciones[i]);
    const correctas = p.respuestas.map(i => p.opciones[i]);

    const div = document.createElement("div");
    div.classList.add("resumen-item");
    div.innerHTML = `
      <p><strong>${idx + 1}. ${p.texto}</strong></p>
      <p>Tu respuesta: <span class="${JSON.stringify(seleccionadas.sort()) === JSON.stringify(correctas.sort()) ? 'correcta' : 'incorrecta'}">
        ${seleccionadas.length ? seleccionadas.join(", ") : "Sin responder"}
      </span></p>
      <p>Respuesta correcta: <span class="correcta">${correctas.join(", ")}</span></p>
      <hr>
    `;
    scoreDiv.appendChild(div);
  });
}
