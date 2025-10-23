lucide.createIcons();

const chat = document.getElementById("chat");
const nextBtn = document.getElementById("nextBtn");
const userInput = document.getElementById("userInput");

const preguntas = [
  { texto: "¿El paciente necesita una prótesis fija o removible?", campo: "tipo" },
  { texto: "¿Qué nivel de estética requiere (alta, media o baja)?", campo: "estetica" },
  { texto: "¿Qué nivel de resistencia necesita (alta, media o baja)?", campo: "resistencia" }
];

let respuestas = {};
let indice = 0;

function agregarMensaje(texto, tipo = "bot") {
  const burbuja = document.createElement("div");
  burbuja.className = `chat-bubble fade-in ${tipo}`;
  burbuja.textContent = texto;
  chat.appendChild(burbuja);
  chat.scrollTop = chat.scrollHeight;
}

function iniciarChat() {
  agregarMensaje("👋 ¡Hola! Soy tu asistente dental. Vamos a encontrar el material ideal.");
  setTimeout(() => {
    agregarMensaje(preguntas[indice].texto);
  }, 1500);
}

function siguientePregunta() {
  const respuesta = userInput.value.trim();
  if (!respuesta) return;

  agregarMensaje(respuesta, "user");
  respuestas[preguntas[indice].campo] = respuesta.toLowerCase();
  userInput.value = "";

  indice++;
  if (indice < preguntas.length) {
    setTimeout(() => agregarMensaje(preguntas[indice].texto), 600);
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  const { tipo, estetica, resistencia } = respuestas;
  let material = "Resina compuesta";
  if (tipo.includes("fija") && estetica.includes("alta")) material = "Zirconio o disilicato de litio";
  else if (tipo.includes("removible") && resistencia.includes("alta")) material = "Cromo-cobalto";
  else if (resistencia.includes("baja")) material = "Acrílico de baja densidad";

  agregarMensaje("✨ Análisis completado. Aquí tienes la recomendación final:");

  const tarjeta = document.createElement("div");
  tarjeta.className = "fade-in bg-green-100 border-l-4 border-green-500 text-green-800 p-4 rounded-lg mt-3";
  tarjeta.innerHTML = `
    <h2 class="font-semibold text-lg">Recomendación final</h2>
    <p class="mt-1"><strong>Material sugerido:</strong> ${material}</p>
    <p><strong>Basado en:</strong> prótesis ${tipo}, estética ${estetica}, resistencia ${resistencia}</p>
  `;
  chat.appendChild(tarjeta);

  let registros = JSON.parse(localStorage.getItem('casos')) || [];
  registros.push({ fecha: new Date().toLocaleString(), material });
  localStorage.setItem('casos', JSON.stringify(registros));

  setTimeout(() => preguntarSatisfaccion(material), 1200);
}

function preguntarSatisfaccion(material) {
  agregarMensaje("¿Estás conforme con esta recomendación, te gustaría ver otras opciones o quieres revisar el tipo opuesto de prótesis?");

  const opciones = document.createElement("div");
  opciones.className = "flex flex-wrap gap-3 mt-3 fade-in";

  const btnOk = document.createElement("button");
  btnOk.textContent = "✅ Estoy conforme";
  btnOk.className = "bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow";
  btnOk.onclick = () => despedida();

  const btnOtras = document.createElement("button");
  btnOtras.textContent = "🔄 Ver otras opciones";
  btnOtras.className = "bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow";
  btnOtras.onclick = () => mostrarAlternativas(material);

  const btnTipoOpuesto = document.createElement("button");
  btnTipoOpuesto.textContent = "⚙️ Ver tipo opuesto";
  btnTipoOpuesto.className = "bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow";
  btnTipoOpuesto.onclick = () => mostrarTipoOpuesto(material);

  opciones.append(btnOk, btnOtras, btnTipoOpuesto);
  chat.appendChild(opciones);
  chat.scrollTop = chat.scrollHeight;

  nextBtn.disabled = true;
  userInput.disabled = true;
}

function mostrarAlternativas(material) {
  agregarMensaje("Perfecto 👌 Aquí tienes algunas alternativas similares:");
  let alternativas = [];
  if (material.includes("Zirconio")) alternativas = ["Disilicato de litio", "Cerámica feldespática"];
  else if (material.includes("Cromo")) alternativas = ["Titanio", "Acrílico reforzado"];
  else alternativas = ["Composite híbrido", "Resina microhíbrida"];

  const lista = document.createElement("ul");
  lista.className = "list-disc pl-6 text-gray-700 fade-in";
  alternativas.forEach(op => {
    const li = document.createElement("li");
    li.textContent = op;
    lista.appendChild(li);
  });
  chat.appendChild(lista);

  setTimeout(() => despedida(true), 2500);
}

function mostrarTipoOpuesto(material) {
  const tipoOriginal = respuestas.tipo.includes("fija") ? "removible" : "fija";
  agregarMensaje(`🔁 Bien, veamos opciones para prótesis ${tipoOriginal}.`);

  if (tipoOriginal === "removible") agregarMensaje("Podrías considerar: Cromo-cobalto o acrílico reforzado.");
  else agregarMensaje("Podrías considerar: Zirconio o disilicato de litio.");

  setTimeout(() => despedida(true), 2500);
}

function despedida(extra = false) {
  const texto = extra
    ? "Espero que estas opciones te sean útiles. ¡Gracias por usar el asistente dental! 🦷"
    : "¡Excelente! Me alegra haber sido de ayuda. ¡Gracias por usar el asistente dental! 🦷";
  agregarMensaje(texto);
}

nextBtn.addEventListener("click", siguientePregunta);
userInput.addEventListener("keypress", e => { if (e.key === "Enter") siguientePregunta(); });

iniciarChat();
