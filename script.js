// ============================================
// BASE DE DATOS DE PREGUNTAS Y RESPUESTAS
// ============================================

const preguntasRespuestas = {
  verde: [
    {
      pregunta: "¿Cuál es el nivel de servicio actual del cliente?",
      respuesta: "El nivel de servicio es del 98.5%, superando el objetivo del 95%."
    },
    {
      pregunta: "¿Cuál es el NPS del cliente?",
      respuesta: "El NPS es de 9.2/10, clasificándolo como cliente promotor."
    },
    {
      pregunta: "¿Cuántas quejas tiene abiertas el cliente?",
      respuesta: "El cliente tiene 0 quejas activas en este momento."
    },
    {
      pregunta: "¿Cuál es la puntualidad en las entregas?",
      respuesta: "La puntualidad es del 99.2%, excelente desempeño."
    },
    {
      pregunta: "¿Cuál es la recomendación principal?",
      respuesta: "Mantener el nivel de servicio actual y realizar seguimiento mensual."
    }
  ],

  amarillo: [
    {
      pregunta: "¿Cuál es el nivel de servicio actual del cliente?",
      respuesta: "El nivel de servicio bajó a 92.1%, una disminución del 6.4%."
    },
    {
      pregunta: "¿Cuál es el NPS del cliente?",
      respuesta: "El NPS bajó a 7.5/10. El cliente ahora es neutral, antes era 9.1."
    },
    {
      pregunta: "¿Cuántas quejas tiene abiertas el cliente?",
      respuesta: "El cliente tiene 2 quejas abiertas sin resolver por más de 5 días."
    },
    {
      pregunta: "¿Qué señales de riesgo se detectaron?",
      respuesta: "Incremento en quejas sobre tiempos y palabras negativas como 'lento' y 'esperando'."
    },
    {
      pregunta: "¿Cuál es la acción más urgente?",
      respuesta: "Realizar una llamada preventiva hoy mismo con el gestor de cuenta."
    }
  ],

  rojo: [
    {
      pregunta: "¿Cuál es el nivel de servicio actual del cliente?",
      respuesta: "El nivel de servicio cayó a 84.3%, una disminución crítica del 14.2%."
    },
    {
      pregunta: "¿Cuál es el NPS del cliente?",
      respuesta: "El NPS es de 4.1/10. El cliente es DETRACTOR, era 8.5 hace 3 meses."
    },
    {
      pregunta: "¿Ha manifestado intención de cancelar?",
      respuesta: "Sí, solicitó información sobre penalizaciones por terminación anticipada."
    },
    {
      pregunta: "¿Cuál es la probabilidad de cancelación?",
      respuesta: "La probabilidad de cancelación sin intervención es del 85%."
    },
    {
      pregunta: "¿Qué acción se requiere inmediatamente?",
      respuesta: "Escalamiento ejecutivo inmediato. Director/Gerencia debe contactar hoy mismo."
    }
  ]
};

// ============================================
// ELEMENTOS DEL DOM
// ============================================
const btnVerde = document.getElementById('btn-verde');
const btnAmarillo = document.getElementById('btn-amarillo');
const btnRojo = document.getElementById('btn-rojo');

const luzVerde = document.getElementById('luz-verde');
const luzAmarilla = document.getElementById('luz-amarilla');
const luzRoja = document.getElementById('luz-roja');

const panelIA = document.getElementById('panel-ia');
const chatBody = document.getElementById('chat-body');
const chatInput = document.getElementById('chat-input');
const btnSend = document.getElementById('btn-send');

// ============================================
// ESTADO ACTUAL
// ============================================
let estadoActual = null;

// ============================================
// FUNCIÓN PRINCIPAL: CAMBIAR ESTADO
// ============================================
function cambiarEstado(color) {
  if (estadoActual === color) return;

  estadoActual = color;

  // Actualizar botones (indicadores visuales)
  [btnVerde, btnAmarillo, btnRojo].forEach(btn => btn.classList.remove('active'));

  if (color === 'verde') btnVerde.classList.add('active');
  if (color === 'amarillo') btnAmarillo.classList.add('active');
  if (color === 'rojo') btnRojo.classList.add('active');

  // Apagar todas las luces
  luzVerde.classList.remove('on');
  luzAmarilla.classList.remove('on');
  luzRoja.classList.remove('on');

  // Encender luz correspondiente
  if (color === 'verde') luzVerde.classList.add('on');
  if (color === 'amarillo') luzAmarilla.classList.add('on');
  if (color === 'rojo') luzRoja.classList.add('on');

  // Cambiar color del panel IA
  panelIA.classList.remove('verde', 'amarillo', 'rojo');
  panelIA.classList.add(color);

  // Mensaje de cambio de estado
  let encabezado = '';
  if (color === 'verde') {
    encabezado = '✅ <strong>ESTADO: CLIENTE ESTABLE</strong>';
  } else if (color === 'amarillo') {
    encabezado = '⚠️ <strong>ESTADO: ATENCIÓN PREVENTIVA</strong>';
  } else if (color === 'rojo') {
    encabezado = '🚨 <strong>ESTADO: RIESGO CRÍTICO</strong>';
  }

  agregarMensaje(encabezado);
  agregarRespuesta(`Análisis de estado cargado. Ahora puedes hacerme preguntas específicas sobre el cliente.`);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// ============================================
// MOSTRAR ANIMACIÓN "ESCRIBIENDO..."
// ============================================
function mostrarEscribiendo() {
  chatBody.innerHTML = `
    <div class="typing">
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
  `;
}

// ============================================
// MOSTRAR PREGUNTAS Y RESPUESTAS
// ============================================
function mostrarPreguntasRespuestas(color) {
  chatBody.innerHTML = '';

  // Obtener las 10 preguntas del color seleccionado
  const items = preguntasRespuestas[color];

  // Mensaje de encabezado según el estado
  let encabezado = '';
  if (color === 'verde') {
    encabezado = '✅ <strong>ANÁLISIS: CLIENTE ESTABLE</strong>';
  } else if (color === 'amarillo') {
    encabezado = '⚠️ <strong>ANÁLISIS: ATENCIÓN PREVENTIVA REQUERIDA</strong>';
  } else if (color === 'rojo') {
    encabezado = '🚨 <strong>ANÁLISIS: RIESGO CRÍTICO DE CANCELACIÓN</strong>';
  }

  // Agregar encabezado
  agregarMensaje(encabezado);
  agregarEspacio();

  let delay = 800;

  // Mostrar cada pregunta y respuesta con delay
  items.forEach((item, index) => {
    setTimeout(() => {
      agregarPregunta(item.pregunta, index + 1);
    }, delay);
    delay += 600;

    setTimeout(() => {
      agregarRespuesta(item.respuesta);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, delay);
    delay += 700;
  });
}

// ============================================
// AGREGAR PREGUNTA AL CHAT
// ============================================
function agregarPregunta(texto, numero) {
  const msg = document.createElement('div');
  msg.className = 'message';
  msg.innerHTML = `
    <div class="msg-avatar">❓</div>
    <div class="msg-content">
      <p><strong>${numero}. ${texto}</strong></p>
    </div>
  `;
  chatBody.appendChild(msg);
}

// ============================================
// AGREGAR RESPUESTA AL CHAT (CON EFECTO DE ESCRITURA)
// ============================================
async function agregarRespuesta(texto) {
  const msg = document.createElement('div');
  msg.className = 'message';
  msg.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-content">
      <p></p>
    </div>
  `;
  chatBody.appendChild(msg);

  const p = msg.querySelector('p');
  await typewriterEffect(p, texto);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// ============================================
// EFECTO DE ESCRITURA (TYPEWRITER)
// ============================================
function typewriterEffect(element, text) {
  return new Promise((resolve) => {
    let i = 0;
    element.innerHTML = '';

    // Si el texto tiene HTML (como <strong>), lo procesamos diferente o lo ponemos directo
    // Pero para un efecto natural, procesaremos el texto plano y resolveremos
    const isHTML = text.includes('<');

    if (isHTML) {
      element.innerHTML = text;
      resolve();
      return;
    }

    const interval = setInterval(() => {
      element.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        resolve();
      }
      // Asegurar que siempre vemos lo último que se escribe
      chatBody.scrollTo({
        top: chatBody.scrollHeight,
        behavior: 'instant'
      });
    }, 20); // Velocidad de escritura
  });
}

// ============================================
// AGREGAR MENSAJE GENERAL
// ============================================
function agregarMensaje(texto) {
  const msg = document.createElement('div');
  msg.className = 'message';
  msg.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-content">
      <p>${texto}</p>
    </div>
  `;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// ============================================
// AGREGAR ESPACIO
// ============================================
function agregarEspacio() {
  const space = document.createElement('div');
  space.style.height = '12px';
  chatBody.appendChild(space);
}

// ============================================
// EVENT LISTENERS
// ============================================
// Los botones ya no disparan el cambio de estado, solo muestran un recordatorio
btnVerde.addEventListener('click', () => {
  agregarRespuesta("Para cambiar a estado <strong>VERDE</strong>, escribe algo como: 'pásame a verde' o 'estamos bien'.");
});
btnAmarillo.addEventListener('click', () => {
  agregarRespuesta("Para cambiar a estado <strong>AMARILLO</strong>, escribe algo como: 'hay riesgo' o 'estado amarillo'.");
});
btnRojo.addEventListener('click', () => {
  agregarRespuesta("Para cambiar a estado <strong>ROJO</strong>, escribe algo como: 'cancela' o 'emergencia roja'.");
});

// Manejo de entrada de chat
function manejarEntradaUsuario() {
  const textoOriginal = chatInput.value.trim();
  const texto = textoOriginal.toLowerCase();
  if (!texto) return;

  // Mostrar lo que el usuario escribió
  agregarPreguntaUsuario(textoOriginal);

  // Lógica de detección automática de color
  let colorDetectado = null;

  if (texto.includes('cancela') || texto.includes('perder') || texto.includes('crítico') || texto.includes('rojo') || texto.includes('detractor')) {
    colorDetectado = 'rojo';
  }
  else if (texto.includes('riesgo') || texto.includes('duda') || texto.includes('amarillo') || texto.includes('preventivo') || texto.includes('atención')) {
    colorDetectado = 'amarillo';
  }
  else if (texto.includes('bueno') || texto.includes('estable') || texto.includes('verde') || texto.includes('óptimo') || texto.includes('felicita')) {
    colorDetectado = 'verde';
  }

  // Si se detectó un color por palabras clave, cambiar el estado
  if (colorDetectado) {
    setTimeout(() => cambiarEstado(colorDetectado), 500);
  } else {
    // Si no hay cambio de estado, buscar respuesta específica
    setTimeout(() => buscarRespuestaManual(texto), 800);
  }

  chatInput.value = '';
}

function agregarPreguntaUsuario(texto) {
  const msg = document.createElement('div');
  msg.className = 'message user-message';
  msg.style.flexDirection = 'row-reverse';
  msg.innerHTML = `
    <div class="msg-avatar" style="background: var(--primary)">👤</div>
    <div class="msg-content" style="border-left: none; border-right: 3px solid var(--primary); text-align: right;">
      <p><strong>${texto}</strong></p>
    </div>
  `;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function buscarRespuestaManual(texto) {
  if (!estadoActual) {
    agregarRespuesta("Primero indícame el estado del cliente (ej. 'estado verde', 'hay riesgo', 'crítico').");
    return;
  }

  const items = preguntasRespuestas[estadoActual];

  // Buscar coincidencia simple por palabras clave
  const coincidencia = items.find(item => {
    const p = item.pregunta.toLowerCase();
    const palabrasClave = texto.split(' ').filter(w => w.length > 3);
    return palabrasClave.some(pc => p.includes(pc)) || p.includes(texto);
  });

  if (coincidencia) {
    agregarRespuesta(coincidencia.respuesta);
  } else {
    agregarRespuesta("No tengo información específica sobre eso en este estado. Prueba preguntando por 'NPS', 'servicio', 'quejas' o 'recomendación'.");
  }
}

// procesarPreguntaGeneral removida a favor de buscarRespuestaManual

btnSend.addEventListener('click', manejarEntradaUsuario);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') manejarEntradaUsuario();
});

// ============================================
// SMOOTH SCROLL PARA NAVEGACIÓN
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Customer Health AI cargado');

  // Limpiar chat inicial de HTML
  chatBody.innerHTML = '';

  // Bienvenida inicial
  setTimeout(async () => {
    await agregarRespuesta("¡Hola! Soy tu Agente de Análisis Predictivo.");
    await agregarRespuesta("¿Qué modelo de cliente deseas analizar hoy?");
    agregarMensaje(`
      1. <strong>Estable</strong> (Métricas óptimas)<br>
      2. <strong>Señal Temprana</strong> (Riesgo preventivo)<br>
      3. <strong>Intervención Urgente</strong> (Riesgo crítico)
    `);
  }, 1000);
});