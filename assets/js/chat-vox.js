/* =====================================================================
   CHAT VOX · DIF Cuautitlán
   Chat de voz 100 % frontend: sin servidor ni base de datos.
   - Entrada por voz (Web Speech API: SpeechRecognition) o por texto.
   - Respuesta en texto y en voz (SpeechSynthesis).
   - 20 preguntas frecuentes hardcodeadas (FAQ) con palabras clave.
   Se carga desde site-enhancements.js en todas las páginas.
   ===================================================================== */
(() => {
  'use strict';
  if (document.getElementById('vox-launcher')) return;

  const script = document.currentScript;
  const root = script?.dataset.root || './';
  const LOGO = root + 'assets/img/chat-vox-logo.png';   // <- logo del jaguar y el corazón

  /* ---------- 1. Preguntas frecuentes (exactamente 20) ----------
     q: pregunta mostrada · k: palabras clave (sin acentos) · a: respuesta.
     Solo información que aparece en este sitio; lo no verificado se indica. */
  const FAQ = [
    { q: '¿Qué es el DIF Cuautitlán?', k: ['que es', 'dif cuautitlan', 'quienes son', 'sistema municipal'],
      a: 'El DIF Cuautitlán es el Sistema Municipal para el Desarrollo Integral de la Familia. Este portal reúne información institucional y facilita el acceso a las áreas que integran su estructura.' },
    { q: '¿Cuál es la misión del DIF?', k: ['mision'],
      a: 'Brindar asistencia social de calidad a los cuautitlenses más vulnerables, promoviendo su bienestar y dignidad a través de un gobierno humanista y transformador.' },
    { q: '¿Cuál es la visión del DIF?', k: ['vision'],
      a: 'Ser la institución líder en Cuautitlán, reconocida por su compromiso con los valores de la familia, la justicia social y el respeto a los derechos humanos.' },
    { q: '¿Cuáles son los valores del DIF?', k: ['valores', 'principios'],
      a: 'Humanismo, cercanía, dignidad, inclusión, transparencia y trabajo en equipo.' },
    { q: '¿A quién atiende el DIF?', k: ['a quien atiende', 'grupos prioritarios', 'grupos vulnerables', 'beneficiarios', 'quien puede'],
      a: 'Atiende a grupos prioritarios: niñas, niños, adolescentes, mujeres, adultos mayores y personas con discapacidad.' },
    { q: '¿Cuáles son los objetivos estratégicos?', k: ['objetivos'],
      a: 'Fortalecer a las familias, atender a grupos vulnerables, garantizar servicios de calidad, promover la inclusión y los derechos, y mantener transparencia y cercanía. Los detalles están en Dirección General, Objetivos estratégicos.' },
    { q: '¿Qué programas institucionales existen?', k: ['programas', 'servicios', 'acciones'],
      a: 'El portal lista seis líneas: salud y atención médica, desarrollo infantil, bienestar familiar, protección de niñas, niños y adolescentes, inclusión y discapacidad, y capacitación y autoempleo.' },
    { q: '¿Qué servicios de salud ofrece el DIF?', k: ['salud', 'medic', 'consulta', 'nutricion'],
      a: 'Según el portal, hay consultas, nutrición, rehabilitación y prevención en las unidades médicas del DIF. También existe el Centro de Diabetes Cuautitlán y la Unidad de Servicios Nutricionales.' },
    { q: '¿Hay atención para adultos mayores?', k: ['adultos mayores', 'abuelos', 'tercera edad', 'adulto mayor'],
      a: 'Sí, existe la Unidad de Adultos Mayores, dentro de Servicios educativos y asistencia social. Consulta su página en la barra lateral.' },
    { q: '¿Qué apoyo hay para personas con discapacidad?', k: ['discapacidad', 'rehabilitacion', 'integracion social', 'certificado'],
      a: 'La Unidad de Rehabilitación e Integración Social ofrece servicios de rehabilitación, integración social y certificados de discapacidad con enfoque de derechos.' },
    { q: '¿Qué hace la Procuraduría de Protección de Niñas, Niños y Adolescentes?', k: ['procuraduria', 'proteccion de ninas', 'maltrato', 'derechos de ninos', 'denuncia'],
      a: 'Brinda defensa de derechos y atención prioritaria a niñas, niños y adolescentes. Consulta su página en el sector Transparencia y protección.' },
    { q: '¿Hay talleres o capacitación?', k: ['taller', 'capacitacion', 'autoempleo', 'panaderia', 'reposteria', 'curso'],
      a: 'Sí. Se mencionan talleres de panadería, repostería y formación para el trabajo que impulsan el autoconsumo y el autoempleo, además de talleres, terapias y escuela para padres en bienestar familiar.' },
    { q: '¿Hay estancias infantiles o escuelas del DIF?', k: ['estancia', 'guarderia', 'jardin de ninos', 'escuela', 'centros educativos', 'infantil'],
      a: 'El portal indica estancias infantiles y jardines de niños con atención integral, nutrición y desarrollo de habilidades. Revisa la Unidad de Centros Educativos.' },
    { q: '¿Qué es la Consejería de Apoyo a la Mujer?', k: ['consejeria', 'mujer', 'mujeres'],
      a: 'Es la Consejería de Apoyo a la Mujer y Grupos Vulnerables, que forma parte del sector Administración y finanzas. Su página tiene más información.' },
    { q: '¿Dónde está el organigrama?', k: ['organigrama', 'estructura'],
      a: 'En Dirección General, Organigrama. Puedes verlo en pantalla, abrir la versión PDF o imprimirlo.' },
    { q: '¿Cuáles son las áreas adscritas a la Dirección General?', k: ['areas', 'directorio', 'unidades', 'departamentos'],
      a: 'Son seis: Secretaría Particular, Órgano Interno de Control, Dirección de Asuntos Históricos, Procuraduría de Protección Municipal de Niñas, Niños y Adolescentes, Dirección de Administración y Finanzas, y Dirección de Servicios Educativos, Asistencia Social.' },
    { q: '¿Cómo me comunico con el DIF?', k: ['contacto', 'telefono', 'correo', 'comunicar', 'llamar', 'email'],
      a: 'El portal publica el teléfono 55 7701 7894 y el correo comunicacion@difcuautitlan.gob.mx. Son datos de referencia pendientes de validación, confírmalos en los canales oficiales.' },
    { q: '¿Dónde se encuentra el DIF?', k: ['donde', 'direccion', 'ubicacion', 'domicilio', 'oficinas', 'llegar'],
      a: 'El directorio del portal indica Av. 16 de Septiembre 328, Int. 42, Centro, 54800 Cuautitlán, Estado de México. Es un dato de referencia pendiente de validación.' },
    { q: '¿Cuál es el horario de atención?', k: ['horario', 'abierto', 'abren', 'hora'],
      a: 'No tengo un horario verificado. Confírmalo en los canales oficiales del DIF Cuautitlán.' },
    { q: '¿Dónde consulto el aviso de privacidad y las redes sociales?', k: ['privacidad', 'datos personales', 'redes', 'facebook', 'instagram', 'tiktok'],
      a: 'El aviso de privacidad está en el pie de página del sitio. El DIF tiene perfiles en Facebook, Instagram y TikTok, enlazados en el pie de página.' }
  ];
  const FALLBACK = 'Lo siento, solo puedo contestar temas del DIF Cuautitlán, como misión, programas, servicios, áreas, contacto o aviso de privacidad. ¿Quieres probar con alguna de las preguntas frecuentes?';
  const WELCOME = 'Hola, soy el asistente de voz del DIF Cuautitlán. Puedes escribirme o presionar el micrófono y hablar. Elige una pregunta frecuente o pregunta lo que necesites.';

  /* ---------- 2. Utilidades ---------- */
  // Minúsculas y sin acentos para comparar texto.
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ\s]/g, ' ');

  // Busca la pregunta más parecida por palabras clave; devuelve null si no hay coincidencia.
  function findAnswer(text) {
    const t = ' ' + norm(text) + ' ';
    let best = null, bestScore = 0;
    FAQ.forEach(item => {
      const score = item.k.reduce((n, kw) => n + (t.includes(kw.length < 5 ? ' ' + kw + ' ' : kw) ? kw.length : 0), 0);
      if (score > bestScore) { best = item; bestScore = score; }
    });
    return best ? best.a : null;
  }

  /* ---------- 3. Interfaz ---------- */
  const micSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11z"/></svg>';
  const logoImg = alt => `<img src="${LOGO}" alt="${alt}">`;

  const launcher = document.createElement('button');
  launcher.id = 'vox-launcher'; launcher.className = 'vox-launcher'; launcher.type = 'button';
  launcher.setAttribute('aria-label', 'Abrir Chat Vox del DIF Cuautitlán');
  launcher.setAttribute('aria-expanded', 'false');
  launcher.innerHTML = logoImg('Chat Vox DIF Cuautitlán');

  const panel = document.createElement('section');
  panel.className = 'vox-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Chat Vox DIF Cuautitlán');
  panel.innerHTML = `
    <header class="vox-head">
      <div class="vox-head-logo">${logoImg('')}</div>
      <div class="vox-head-text"><strong>Chat Vox</strong><small>DIF Cuautitlán · pregunta por voz o texto</small></div>
      <button type="button" class="vox-close" aria-label="Cerrar chat">&times;</button>
    </header>
    <div class="vox-messages" aria-live="polite"></div>
    <button type="button" class="vox-faq-toggle" aria-expanded="false">Ver 20 preguntas frecuentes</button>
    <ul class="vox-faq"></ul>
    <form class="vox-form">
      <label class="visually-hidden" for="vox-input">Escribe tu pregunta</label>
      <input id="vox-input" type="text" maxlength="300" placeholder="Escribe tu pregunta…" autocomplete="off">
      <button type="button" class="vox-mic" aria-label="Hablar" title="Hablar">${micSVG.replace('<svg', '<svg style="width:20px;height:20px;fill:currentColor"')}</button>
      <button type="submit" aria-label="Enviar">&#10148;</button>
    </form>
    <p class="vox-note">Asistente automatizado: no sustituye la atención oficial.</p>`;
  document.body.append(launcher, panel);

  // Si la imagen del logo no existe, se muestra un micrófono en su lugar.
  [launcher, panel.querySelector('.vox-head-logo')].forEach(box => {
    const img = box.querySelector('img');
    img.addEventListener('error', () => { box.innerHTML = '<span class="vox-logo-fallback">' + micSVG + '</span>'; });
  });

  const $ = s => panel.querySelector(s);
  const messages = $('.vox-messages'), input = $('#vox-input'), mic = $('.vox-mic');
  const faqList = $('.vox-faq'), faqToggle = $('.vox-faq-toggle');

  FAQ.forEach(item => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = item.q;
    b.addEventListener('click', () => ask(item.q, item.a));   // pregunta de la lista: respuesta exacta
    li.append(b); faqList.append(li);
  });
  faqToggle.addEventListener('click', () => {
    const open = faqList.classList.toggle('is-open');
    faqToggle.setAttribute('aria-expanded', open);
  });

  function addMsg(text, who) {
    const el = document.createElement('div');
    el.className = 'vox-msg ' + who; el.textContent = text;
    messages.append(el); messages.scrollTop = messages.scrollHeight;
  }

  /* ---------- 4. Voz: síntesis ---------- */
  const synth = window.speechSynthesis;
  function speak(text) {
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-MX'; u.rate = 1;
    const voice = synth.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith('es'));
    if (voice) u.voice = voice;
    synth.speak(u);
  }

  /* ---------- 5. Voz: reconocimiento ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  if (SR) {
    rec = new SR();
    rec.lang = 'es-MX'; rec.interimResults = false; rec.maxAlternatives = 1;
    rec.onresult = e => { const t = e.results[0][0].transcript; input.value = t; ask(t); };
    rec.onend = () => mic.classList.remove('is-listening');
    rec.onerror = e => {
      mic.classList.remove('is-listening');
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') addMsg('No tengo permiso para usar el micrófono. Actívalo en tu navegador o escribe tu pregunta.', 'bot');
      else if (e.error === 'no-speech') addMsg('No escuché nada. Intenta de nuevo o escribe tu pregunta.', 'bot');
    };
  }
  mic.addEventListener('click', () => {
    if (!rec) { addMsg('Tu navegador no admite reconocimiento de voz. Puedes escribir tu pregunta (Chrome o Edge lo admiten).', 'bot'); return; }
    if (mic.classList.contains('is-listening')) { rec.stop(); return; }
    synth && synth.cancel();
    try { rec.start(); mic.classList.add('is-listening'); } catch (_) { /* ya estaba escuchando */ }
  });

  /* ---------- 6. Flujo de pregunta y respuesta ---------- */
  function ask(text, exactAnswer) {
    text = text.trim(); if (!text) return;
    addMsg(text, 'user');
    const answer = exactAnswer || findAnswer(text) || FALLBACK;
    addMsg(answer, 'bot'); speak(answer);
    input.value = '';
  }
  $('.vox-form').addEventListener('submit', e => { e.preventDefault(); ask(input.value); });

  /* ---------- 7. Abrir y cerrar ---------- */
  let greeted = false;
  function setOpen(open) {
    panel.classList.toggle('is-open', open);
    launcher.setAttribute('aria-expanded', open);
    if (open) {
      if (!greeted) { addMsg(WELCOME, 'bot'); greeted = true; }
      input.focus();
    } else {
      synth && synth.cancel(); rec && mic.classList.contains('is-listening') && rec.stop();
      launcher.focus();
    }
  }
  launcher.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
  $('.vox-close').addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false); });
})();
