// ===============================
//  IMPORTACIÓN DE RUTINAS
// ===============================
import { rutinas } from "./rutinas.js";

// ===============================
//  GENERADOR DE RUTINAS
// ===============================
const nombreInput = document.getElementById("nombre");
const sexoSelect = document.getElementById("sexo");
const objetivoSelect = document.getElementById("objetivo");
const nivelSelect = document.getElementById("nivel");
const resultadoDiv = document.getElementById("resultado");
const btnBorrarRutina = document.getElementById("btnBorrarRutina");

window.generarRutina = function () {
    const nombre = nombreInput.value.trim();
    const sexo = sexoSelect.value;
    const objetivo = objetivoSelect.value;
    const nivel = nivelSelect.value;

    if (!nombre || !sexo || !objetivo || !nivel) {
        alert("Por favor completa todos los campos.");
        return;
    }

    const diasSemana = ["lunes", "martes", "miercoles", "jueves", "viernes"];
    let html = `<h3>Rutina semanal para ${nombre}</h3>`;

    diasSemana.forEach(dia => {
        const ejercicios = rutinas[sexo][objetivo][nivel][dia];

        if (ejercicios) {
            html += `
                <div class="dia-box">
                    <h4>${dia.toUpperCase()}</h4>
                    <ul>
                        ${ejercicios.map(e => `
                            <li><strong>${e.nombre}</strong></li>
                        `).join("")}
                    </ul>
                </div>
            `;
        }
    });

    resultadoDiv.innerHTML = html;

    guardarRutina({
        nombre,
        sexo,
        objetivo,
        nivel,
        fecha: new Date().toLocaleString()
    });
};

function guardarRutina(data) {
    let historial = JSON.parse(localStorage.getItem("historial")) || [];
    historial.push(data);
    localStorage.setItem("historial", JSON.stringify(historial));

    if (historial.length >= 10) {
        desbloquearLogro("10_rutinas");
    }
}

btnBorrarRutina?.addEventListener("click", () => {
    let historial = JSON.parse(localStorage.getItem("historial")) || [];

    if (historial.length === 0) {
        alert("No hay rutinas para borrar.");
        return;
    }

    historial.pop();
    localStorage.setItem("historial", JSON.stringify(historial));

    resultadoDiv.innerHTML = "";
    alert("Última rutina eliminada.");
});

// ===============================
//  PLAN DE ALIMENTACIÓN
// ===============================
const planAlimentacion = document.getElementById("planAlimentacion");

if (planAlimentacion) {
    planAlimentacion.innerHTML = `
        <ul>
            <li>Desayuno: Avena + huevo + fruta</li>
            <li>Almuerzo: Pollo + arroz + ensalada</li>
            <li>Cena: Atún + verduras</li>
            <li>Snacks: Frutos secos, yogurt, fruta</li>
        </ul>
    `;
}

// ===============================
//  SUPLEMENTOS
// ===============================
const listaSuplementos = document.getElementById("listaSuplementos");

if (listaSuplementos) {
    const suplementos = [
        { nombre: "Proteína", img: "./IMG/proteina.jpg", descripcion: "Ayuda a la recuperación muscular." },
        { nombre: "Creatina", img: "./IMG/creatina.jpg", descripcion: "Mejora fuerza y rendimiento." },
        { nombre: "Multivitamínico", img: "./IMG/multivitaminico.jpg", descripcion: "Refuerza el sistema inmune." }
    ];

    listaSuplementos.innerHTML = suplementos.map(s => `
        <div class="suplemento-card" onclick="abrirModal('${s.nombre}', '${s.img}', '${s.descripcion}')">
            <img src="${s.img}" alt="${s.nombre}">
            <h4>${s.nombre}</h4>
        </div>
    `).join("");
}

window.abrirModal = function (nombre, img, descripcion) {
    document.getElementById("modal-nombre").textContent = nombre;
    document.getElementById("modal-img").src = img;
    document.getElementById("modal-descripcion").textContent = descripcion;
    document.getElementById("modal").style.display = "block";
};

window.cerrarModal = function () {
    document.getElementById("modal").style.display = "none";
};

// ===============================
//  MENSAJE MOTIVACIONAL
// ===============================
const motivacionText = document.getElementById("motivacion-text");

if (motivacionText) {
    const frases = [
        "El progreso es tu respuesta.",
        "No te rindas, lo mejor está por venir.",
        "Cada día más fuerte.",
        "Tu cuerpo puede, tu mente debe querer."
    ];

    motivacionText.textContent = frases[Math.floor(Math.random() * frases.length)];
}

// ===============================
//  LOADER
// ===============================
window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

// ===============================
//  MENÚ RESPONSIVE
// ===============================
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".navbar ul");

menuBtn?.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// ===============================
//  ANIMACIONES REVEAL
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        el.classList.add("active");
    });
});
// ===============================
//  CALENDARIO DE ENTRENAMIENTO
// ===============================
function generarCalendario() {
    const cont = document.getElementById("calendario");
    if (!cont) return;

    const hoy = new Date();
    const año = hoy.getFullYear();
    const mes = hoy.getMonth();

    const primerDia = new Date(año, mes, 1).getDay();
    const diasMes = new Date(año, mes + 1, 0).getDate();

    const entrenados = JSON.parse(localStorage.getItem("diasEntrenados")) || [];

    cont.innerHTML = "";

    for (let i = 0; i < primerDia; i++) {
        cont.innerHTML += `<div></div>`;
    }

    for (let d = 1; d <= diasMes; d++) {
        const fecha = `${año}-${mes + 1}-${d}`;
        const entrenado = entrenados.includes(fecha);

        cont.innerHTML += `
            <div class="dia-cal ${entrenado ? "entrenado" : ""}" onclick="marcarDia('${fecha}')">
                ${d}
            </div>
        `;
    }
}

window.marcarDia = function (fecha) {
    let entrenados = JSON.parse(localStorage.getItem("diasEntrenados")) || [];

    if (!entrenados.includes(fecha)) {
        entrenados.push(fecha);
    }

    localStorage.setItem("diasEntrenados", JSON.stringify(entrenados));
    generarCalendario();

    desbloquearLogro("primer_entrenamiento");

    if (entrenados.length >= 5) {
        desbloquearLogro("semana_perfecta");
    }
};

document.addEventListener("DOMContentLoaded", generarCalendario);

// ===============================
//  METAS Y PROGRESO
// ===============================
const formMeta = document.getElementById("formMeta");
const listaMetas = document.getElementById("listaMetas");

function cargarMetas() {
    if (!listaMetas) return;

    const metas = JSON.parse(localStorage.getItem("metas")) || [];
    listaMetas.innerHTML = "";

    metas.forEach((m, i) => {
        const porcentaje = Math.min((m.actual / m.final) * 100, 100);

        listaMetas.innerHTML += `
            <li class="meta-item">
                <strong>${m.texto}</strong><br>
                Progreso: ${m.actual} / ${m.final}
                <div class="meta-bar">
                    <div class="meta-bar-fill" style="width:${porcentaje}%"></div>
                </div>
                <button onclick="borrarMeta(${i})" class="btn" style="margin-top:10px; padding:8px 15px; font-size:14px;">Eliminar</button>
            </li>
        `;
    });
}

window.borrarMeta = function (index) {
    const metas = JSON.parse(localStorage.getItem("metas")) || [];
    metas.splice(index, 1);
    localStorage.setItem("metas", JSON.stringify(metas));
    cargarMetas();
};

formMeta?.addEventListener("submit", e => {
    e.preventDefault();

    const texto = document.getElementById("metaTexto").value.trim();
    const actual = parseFloat(document.getElementById("metaActual").value);
    const final = parseFloat(document.getElementById("metaFinal").value);

    if (!texto || isNaN(actual) || isNaN(final)) {
        alert("Completa todos los campos.");
        return;
    }

    const metas = JSON.parse(localStorage.getItem("metas")) || [];
    metas.push({ texto, actual, final });
    localStorage.setItem("metas", JSON.stringify(metas));

    formMeta.reset();
    cargarMetas();
});

document.addEventListener("DOMContentLoaded", cargarMetas);

// ===============================
//  NOTIFICACIÓN MOTIVACIONAL
// ===============================
function mostrarNotificacionMotivacional() {
    const notif = document.getElementById("notificacionMotivacional");
    const notifTexto = document.getElementById("notifTexto");
    const notifCerrar = document.getElementById("notifCerrar");

    if (!notif) return;

    const frases = [
        "Hoy es un gran día para mejorar.",
        "Tu disciplina te está llevando lejos.",
        "No pares ahora, vas increíble.",
        "Cada día más fuerte, Kevin.",
        "Tu esfuerzo está dando resultados.",
        "El progreso es tu respuesta.",
        "Tu yo del futuro te lo va a agradecer.",
        "La constancia vence al talento."
    ];

    notifTexto.textContent = frases[Math.floor(Math.random() * frases.length)];

    setTimeout(() => {
        notif.classList.add("active");
    }, 800);

    notifCerrar.addEventListener("click", () => {
        notif.classList.remove("active");
    });
}

document.addEventListener("DOMContentLoaded", mostrarNotificacionMotivacional);

// ===============================
//  LOGROS
// ===============================
const logrosBase = [
    {
        id: "primer_entrenamiento",
        nombre: "Primer entrenamiento",
        desc: "Completaste tu primer día marcado.",
        icono: "./IMG/logro1.png"
    },
    {
        id: "semana_perfecta",
        nombre: "Semana perfecta",
        desc: "Entrenaste 5 días seguidos.",
        icono: "./IMG/logro2.png"
    },
    {
        id: "10_rutinas",
        nombre: "Constancia nivel 1",
        desc: "Generaste 10 rutinas.",
        icono: "./IMG/logro3.png"
    },
    {
        id: "habitos_completos",
        nombre: "Hábito maestro",
        desc: "Completaste todos los hábitos del día.",
        icono: "./IMG/logro4.png"
    }
];

function cargarLogros() {
    const cont = document.getElementById("listaLogros");
    if (!cont) return;

    const desbloqueados = JSON.parse(localStorage.getItem("logros")) || [];

    cont.innerHTML = "";

    logrosBase.forEach(logro => {
        const locked = !desbloqueados.includes(logro.id);

        cont.innerHTML += `
            <div class="logro-card ${locked ? "locked" : ""}">
                <img src="${logro.icono}">
                <h4>${logro.nombre}</h4>
                <p>${logro.desc}</p>
            </div>
        `;
    });
}

function desbloquearLogro(id) {
    let logros = JSON.parse(localStorage.getItem("logros")) || [];

    if (!logros.includes(id)) {
        logros.push(id);
        localStorage.setItem("logros", JSON.stringify(logros));
        cargarLogros();
    }
}

document.addEventListener("DOMContentLoaded", cargarLogros);
// ===============================
//  CHAT IA LEGENDARIO (SIN COSTOS)
// ===============================

// Referencias del DOM
const chatBubble = document.getElementById("chatBubble");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatClear = document.getElementById("chatClear");

// ===============================
//  HELPERS
// ===============================
function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .replace(/[á]/g, "a")
        .replace(/[é]/g, "e")
        .replace(/[í]/g, "i")
        .replace(/[ó]/g, "o")
        .replace(/[ú]/g, "u")
        .replace(/[^a-z0-9\s]/g, " ");
}

function contieneAlguna(texto, palabras) {
    return palabras.some(p => texto.includes(p));
}

// ===============================
//  HISTORIAL DEL CHAT
// ===============================
function cargarChat() {
    const historial = JSON.parse(localStorage.getItem("chatHistorial")) || [];
    historial.forEach(msg => agregarMensaje(msg.texto, msg.tipo, false));
}

function guardarMensaje(texto, tipo) {
    const historial = JSON.parse(localStorage.getItem("chatHistorial")) || [];
    historial.push({ texto, tipo, fecha: new Date().toLocaleString() });
    localStorage.setItem("chatHistorial", JSON.stringify(historial));
}

// ===============================
//  RENDER DE MENSAJES
// ===============================
function agregarMensaje(texto, tipo, guardar = true) {
    const div = document.createElement("div");
    div.classList.add("msg", tipo);
    div.textContent = texto;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    if (guardar) guardarMensaje(texto, tipo);
}

// ===============================
//  ANÁLISIS DE INTENCIÓN Y EMOCIÓN
// ===============================
function analizarTexto(textoUsuario) {
    const t = normalizarTexto(textoUsuario);

    return {
        esSaludo: contieneAlguna(t, ["hola", "buenas", "hey", "que mas", "que tal"]),
        esDespedida: contieneAlguna(t, ["chao", "adios", "nos vemos"]),
        esGracias: contieneAlguna(t, ["gracias", "thank", "te lo agradezco"]),

        esPreguntaRutina: contieneAlguna(t, ["rutina", "entrenamiento", "plan"]),
        esPreguntaDieta: contieneAlguna(t, ["dieta", "comer", "alimentacion"]),
        esPreguntaSuplementos: contieneAlguna(t, ["suplementos", "proteina", "creatina"]),
        esPreguntaDescanso: contieneAlguna(t, ["dormir", "sueno", "descanso"]),
        esPreguntaCardio: contieneAlguna(t, ["cardio", "correr", "hiit"]),
        esPreguntaProgreso: contieneAlguna(t, ["progreso", "estancado", "no avanzo"]),

        esTriste: contieneAlguna(t, ["triste", "mal", "deprimido"]),
        esEnojado: contieneAlguna(t, ["enojado", "rabia", "furioso"]),
        esAnsioso: contieneAlguna(t, ["ansioso", "estres", "estresado"]),
        esMotivacion: contieneAlguna(t, ["motivacion", "pereza", "no quiero"]),

        esPecho: contieneAlguna(t, ["pecho", "pectorales"]),
        esEspalda: contieneAlguna(t, ["espalda", "dorsales"]),
        esPiernas: contieneAlguna(t, ["piernas", "cuadriceps", "gluteos"]),
        esBrazos: contieneAlguna(t, ["brazos", "biceps", "triceps"]),
        esHombros: contieneAlguna(t, ["hombros", "deltoides"]),
        esAbdomen: contieneAlguna(t, ["abdomen", "abs"]),
        esTrapecio: contieneAlguna(t, ["trapecio"]),

        esBajarGrasa: contieneAlguna(t, ["bajar de peso", "quemar grasa"]),
        esSubirMasa: contieneAlguna(t, ["subir masa", "volumen"]),
        esDefinir: contieneAlguna(t, ["definir", "marcar"]),
        esMantener: contieneAlguna(t, ["mantener"]),
        esRendimiento: contieneAlguna(t, ["rendimiento", "resistencia"]),

        esLesion: contieneAlguna(t, ["lesion", "me duele", "dolor"]),
        esFaltaEquipo: contieneAlguna(t, ["sin equipo", "no tengo pesas"]),
        esFaltaTiempo: contieneAlguna(t, ["no tengo tiempo", "ocupado"])
    };
}

// ===============================
//  RESPUESTAS POR INTENCIÓN
// ===============================
function responderIntencionYEmocion(a) {
    if (a.esSaludo) return "¡Hola! Soy tu entrenador virtual. ¿Qué quieres mejorar hoy?";
    if (a.esDespedida) return "Nos vemos pronto. Sigue firme con tus metas 💪";
    if (a.esGracias) return "¡Con gusto! Estoy aquí para ayudarte siempre.";

    if (a.esTriste) return "Siento que te sientas así. A veces avanzar es difícil, pero tú puedes.";
    if (a.esEnojado) return "Respira. Usa esa energía para mejorar, no para rendirte.";
    if (a.esAnsioso) return "La ansiedad es dura. Entrenar suave y respirar profundo ayuda mucho.";
    if (a.esMotivacion) return "No siempre tendrás ganas, pero la disciplina te llevará lejos.";

    if (a.esLesion) return "Si hay dolor fuerte, baja la intensidad y evita ese ejercicio.";
    if (a.esFaltaTiempo) return "Con 20–30 minutos al día puedes progresar muchísimo.";
    if (a.esFaltaEquipo) return "Sin equipo también puedes entrenar: flexiones, sentadillas, planchas.";

    return null;
}

// ===============================
//  RESPUESTAS DE TEMAS GENERALES
// ===============================
function responderTemasGenerales(a) {
    if (a.esPreguntaRutina) return "Entrena fuerza 3–5 días por semana. Empuje, tirón y piernas.";
    if (a.esPreguntaDieta) return "Prioriza proteína, carbohidratos complejos y grasas saludables.";
    if (a.esPreguntaSuplementos) return "Proteína, creatina y multivitamínico son suficientes.";
    if (a.esPreguntaDescanso) return "Dormir 7–9 horas es clave para progresar.";
    if (a.esPreguntaCardio) return "Haz 2–3 sesiones de cardio por semana.";
    if (a.esPreguntaProgreso) return "Mide tu progreso con fotos, peso y fuerza.";

    if (a.esBajarGrasa) return "Déficit calórico + fuerza + algo de cardio = éxito.";
    if (a.esSubirMasa) return "Superávit calórico + fuerza pesada + descanso.";
    if (a.esDefinir) return "Mantén fuerza, baja calorías y controla el cardio.";
    if (a.esMantener) return "Equilibrio entre comida y actividad.";
    if (a.esRendimiento) return "Combina fuerza, técnica y resistencia.";

    return null;
}

// ===============================
//  RESPUESTAS POR MÚSCULOS
// ===============================
function responderMusculos(a) {
    if (a.esPecho) return "Press banca, inclinado, aperturas y fondos.";
    if (a.esEspalda) return "Dominadas, jalón, remo y peso muerto.";
    if (a.esPiernas) return "Sentadilla, prensa, zancadas y peso muerto rumano.";
    if (a.esBrazos) return "Curl, martillo, fondos y press cerrado.";
    if (a.esHombros) return "Press militar, laterales y pájaros.";
    if (a.esAbdomen) return "Planchas, crunch y elevaciones de piernas.";
    if (a.esTrapecio) return "Encogimientos y remo al mentón.";

    return null;
}

// ===============================
//  RESPUESTAS EXTRA
// ===============================
function responderExtras(a, texto) {
    const t = normalizarTexto(texto);

    if (t.includes("mañana") || t.includes("tarde") || t.includes("noche"))
        return "El mejor horario es el que puedas mantener siempre.";

    if (t.includes("sin energia"))
        return "Revisa tu sueño, tu alimentación y tu estrés.";

    if (t.includes("miedo") && t.includes("gym"))
        return "Todos empezaron desde cero. Tú también puedes.";

    if (t.includes("solo abdomen"))
        return "No existe la quema localizada. La dieta es clave.";

    if (t.includes("no se por donde empezar"))
        return "Empieza con 3 días: sentadilla, press, remo y planchas.";

    return null;
}

// ===============================
//  RESPUESTA GENERAL
// ===============================
function respuestaGeneral() {
    const frases = [
        "Interesante. Cuéntame un poco más.",
        "Puedo ayudarte con rutinas, dieta o motivación.",
        "La constancia es la clave. ¿Qué quieres lograr?",
        "Estoy aquí para ayudarte a mejorar cada día."
    ];
    return frases[Math.floor(Math.random() * frases.length)];
}

// ===============================
//  MOTOR PRINCIPAL DEL CHAT
// ===============================
function respuestaBot(textoUsuario) {
    const a = analizarTexto(textoUsuario);

    let respuesta =
        responderIntencionYEmocion(a) ||
        responderTemasGenerales(a) ||
        responderMusculos(a) ||
        responderExtras(a, textoUsuario) ||
        respuestaGeneral();

    agregarMensaje(respuesta, "bot");
}

// ===============================
//  EVENTOS DEL CHAT
// ===============================
chatSend?.addEventListener("click", () => {
    const texto = chatInput.value.trim();
    if (!texto) return;

    agregarMensaje(texto, "user");
    respuestaBot(texto);
    chatInput.value = "";
});

chatInput?.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        chatSend.click();
    }
});

chatBubble?.addEventListener("click", () => {
    chatWindow.style.display = "flex";
    chatWindow.style.animation = "chatOpen 0.45s ease-out"; 
});


chatClose?.addEventListener("click", () => {
    chatWindow.style.display = "none";
});

// ===============================
//  BOTÓN DE BORRAR CONVERSACIÓN
// ===============================
chatClear?.addEventListener("click", () => {
    localStorage.removeItem("chatHistorial");
    chatMessages.innerHTML = "";
    agregarMensaje("Conversación borrada. ¿En qué puedo ayudarte ahora?", "bot");
});

// ===============================
//  CARGAR HISTORIAL AL INICIAR
// ===============================
document.addEventListener("DOMContentLoaded", cargarChat);

