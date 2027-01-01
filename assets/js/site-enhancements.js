(() => {
  const script = document.currentScript;
  const root = script?.dataset.root || './';
  const body = document.body;
  if (!body || body.dataset.difEnhanced === 'true') return;
  body.dataset.difEnhanced = 'true';
  body.classList.add('has-sidebar');

  const currentPath = location.pathname.replace(/\\/g, '/');
  // Navegación agrupada inspirada en DIF1-con-sidebar; las rutas apuntan
  // exclusivamente a páginas que existen en este proyecto principal.
  const sectors = [
    { id:'direccion-general', name:'Dirección General', icon:'fa-building-columns', links:[
      ['Dirección General','direccion-general/index.html','fa-landmark'],
      ['Misión y visión','direccion-general/mision-vision.html','fa-bullseye'],
      ['Objetivos estratégicos','direccion-general/objetivos.html','fa-list-check'],
      ['Organigrama','direccion-general/organigrama.html','fa-sitemap'],
      ['Directorio','direccion-general/directorio.html','fa-address-book'],
      ['Programas institucionales','direccion-general/programas.html','fa-hand-holding-heart'],
      ['Transparencia','direccion-general/transparencia.html','fa-scale-balanced']
    ]},
    { id:'secretaria', name:'Secretaría Particular', icon:'fa-folder-open', links:[
      ['Secretaría Particular de la Dirección General','secciones/secretaria-particular/SecretariaParticularDeLaDireccionGeneral.html','fa-user-tie'],
      ['Unidad de Información, Planeación, Programación y Evaluación','secciones/informacion-planeacion/UnidadDeInformacionPlaneacionProgramacionYEvaluacion.html','fa-chart-pie'],
      ['Unidad de Transparencia','secciones/transparencia/UnidadDeTranspariencia.html','fa-file-shield'],
      ['Unidad de Archivo y Oficialía de Partes','secciones/archivo-oficialia/UnidadDeArchivoYOficialiaDepartes.html','fa-folder'],
      ['Consejería de Apoyo a la Mujer y Grupos Vulnerables','secciones/consejeria-mujer/ConsejeriaDeApoyoALaMujerYGruposVulnerables.html','fa-hands-holding-child'],
      ['Unidad de Comunicación Social','secciones/comunicacion-social/UnidadDeComunicacionSocial.html','fa-bullhorn']
    ]},
    { id:'organo-control', name:'Órgano Interno de Control', icon:'fa-scale-balanced', links:[
      ['Órgano Interno de Control','secciones/informacion-planeacion/OrganoInternoDeControl.html','fa-scale-balanced'],
      ['Unidad Investigadora','secciones/informacion-planeacion/UnidadInvestigadora.html','fa-magnifying-glass'],
      ['Unidad Substanciadora y Resolutora','secciones/informacion-planeacion/UnidadSubstanciadoraYResolutora.html','fa-gavel'],
      ['Unidad de Auditoría y de Control Interno','secciones/informacion-planeacion/UnidadDeAuditoriaYDeControlInterno.html','fa-magnifying-glass-chart']
    ]},
    { id:'asuntos-historicos', name:'Dirección de Asuntos Históricos', icon:'fa-landmark', links:[
      ['Dirección de Asuntos Históricos','secciones/archivo-oficialia/index.html','fa-landmark'],
      ['Unidad Contenciosa Laboral','secciones/archivo-oficialia/UnidadContenciosaLaboral.html','fa-briefcase']
    ]},
    { id:'procuraduria', name:'Procuraduría de Protección Municipal', icon:'fa-shield-halved', links:[
      ['Procuraduría de Protección Municipal de Niñas, Niños y Adolescentes','secciones/transparencia/ProcuraduriaDeProteccionMunicipalNinasNinosYAdolescentes.html','fa-people-group'],
      ['Unidad de Asistencia Jurídica Familiar','secciones/transparencia/UnidadDeAsistenciaJuridicaFamiliar.html','fa-scale-balanced'],
      ['Unidad de Protección de Derechos Vulnerados','secciones/transparencia/UnidadDeProteccionDeDerechosVulnerados.html','fa-hand']
    ]},
    { id:'administracion', name:'Dirección de Administración y Finanzas', icon:'fa-coins', links:[
      ['Dirección de Administración y Finanzas','secciones/consejeria-mujer/DireccionDeAdministracionYFinanzas.html','fa-coins'],
      ['Unidad de Contabilidad','secciones/consejeria-mujer/UnodadDeContabilidad.html','fa-calculator'],
      ['Unidad de Recursos Humanos','secciones/consejeria-mujer/UnidadDeRecursosHumanos.html','fa-users'],
      ['Unidad de Recursos Materiales','secciones/consejeria-mujer/UnidadDeRecursosMateriales.html','fa-boxes-stacked'],
      ['Unidad de Patrimonio','secciones/consejeria-mujer/UnidadPatrimonio.html','fa-building'],
      ['Unidad de Informática','secciones/consejeria-mujer/UnidadDeInformatica.html','fa-computer'],
      ['Unidad de Servicios Generales','secciones/consejeria-mujer/UnidadDeServiciosGenerales.html','fa-screwdriver-wrench']
    ]},
    { id:'servicios-educativos', name:'Dirección de Servicios Educativos, Asistencia Social', icon:'fa-house-medical', links:[
      ['Dirección de Servicios Educativos, Asistencia Social','secciones/comunicacion-social/DireccionDeServiciosDeSaludEducativosYAsistenciaSocial.html','fa-house-medical'],
      ['Unidad de Rehabilitación e Integración Social','secciones/comunicacion-social/UnidadDeRehabilitacionEIntegracionSocial.html','fa-wheelchair'],
      ['Unidad del Centro de Diabetes Cuautitlán','secciones/comunicacion-social/UnidadDeCentroDeDiabetesCuautitlan.html','fa-heart-pulse'],
      ['Unidad de Prevención y Bienestar Familiar','secciones/comunicacion-social/UnidadPrevencionYBienestarFamiliar.html','fa-people-roof'],
      ['Unidad de Servicios Nutricionales','secciones/comunicacion-social/UnidadDeServiciosNutricionales.html','fa-apple-whole'],
      ['Unidad de Adultos Mayores','secciones/comunicacion-social/UnidadDeAdultosMayores.html','fa-person-cane'],
      ['Unidad de Centros Educativos','secciones/comunicacion-social/UnidadDeCentrosEducativos.html','fa-school']
    ]}
  ];
  const escapeHTML = value => String(value).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  const normalize = value => String(value).toLocaleLowerCase('es-MX').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const aside = document.createElement('aside');
  aside.className = 'dif-sidebar';
  aside.id = 'dif-sidebar';
  aside.setAttribute('aria-label', 'Sectores y unidades del DIF');
  const sectorHTML = sectors.map(sector => {
    const active = sector.links.some(([label,path]) => new URL(root + path, location.href).pathname === currentPath);
    return `<section class="dif-sector${active?' is-open':''}" data-sector="${sector.id}">
      <button class="dif-sector-button" type="button" aria-expanded="${active}" aria-controls="dif-sector-${sector.id}" title="${escapeHTML(sector.name)}">
        <i class="fa-solid ${sector.icon}" aria-hidden="true"></i><span class="dif-sector-name">${escapeHTML(sector.name)}</span>
        <span class="dif-sector-count">${sector.links.length}</span><i class="fa-solid fa-chevron-right dif-sector-chevron" aria-hidden="true"></i>
      </button>
      <ul class="dif-sector-links" id="dif-sector-${sector.id}">${sector.links.map(([label,path,icon]) => {
        const activeLink = new URL(root + path, location.href).pathname === currentPath;
        return `<li><a href="${escapeHTML(root + path)}" class="dif-side-link${activeLink?' is-current':''}"${activeLink?' aria-current="page"':''}><i class="fa-solid ${icon}" aria-hidden="true"></i><span>${escapeHTML(label)}</span></a></li>`;
      }).join('')}</ul></section>`;
  }).join('');
  aside.innerHTML = `
    <div class="dif-sidebar-brand">
      <a href="${root}index.html" aria-label="DIF Cuautitlán, inicio">
        <img src="${root}assets/logos/logo-dif-cuautitlan.jpg.jpeg" alt="Logotipo DIF Cuautitlán">
        <span><strong>DIF Cuautitlán</strong><small>Sistema Municipal DIF</small></span>
      </a>
      <button type="button" class="dif-sidebar-collapse" aria-label="Contraer barra lateral" aria-expanded="true" title="Contraer o expandir menú"><i class="fa-solid fa-angles-left" aria-hidden="true"></i></button>
    </div>
    <div class="dif-sidebar-search"><label class="visually-hidden" for="dif-sidebar-search-input">Buscar sector o unidad</label><input id="dif-sidebar-search-input" type="search" placeholder="Buscar sector o unidad…" autocomplete="off"></div>
    <nav class="dif-sidebar-nav" aria-label="Sectores y unidades"><p class="dif-sidebar-label">SECTORES Y UNIDADES</p>${sectorHTML}<p class="dif-sidebar-empty" hidden>No se encontraron resultados.</p></nav>
    <div class="dif-sidebar-bottom"><a href="${root}aviso-privacidad.html"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>Aviso de privacidad</span></a><small>Gobierno Municipal 2025–2027</small></div>`;
  body.prepend(aside);

  const mobileToggle = document.createElement('button');
  mobileToggle.className = 'dif-mobile-menu';
  mobileToggle.type = 'button';
  mobileToggle.setAttribute('aria-label', 'Abrir menú de navegación');
  mobileToggle.setAttribute('aria-controls', 'dif-sidebar');
  mobileToggle.setAttribute('aria-expanded', 'false');
  mobileToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i><span>Menú</span>';
  body.append(mobileToggle);
  const backdrop = document.createElement('button');
  backdrop.className = 'dif-sidebar-backdrop';
  backdrop.type = 'button';
  backdrop.setAttribute('aria-label', 'Cerrar menú');
  body.append(backdrop);

  const collapse = aside.querySelector('.dif-sidebar-collapse');
  collapse.addEventListener('click', () => {
    body.classList.toggle('sidebar-collapsed');
    const collapsed = body.classList.contains('sidebar-collapsed');
    collapse.setAttribute('aria-expanded', String(!collapsed));
    collapse.setAttribute('aria-label', collapsed ? 'Expandir barra lateral' : 'Contraer barra lateral');
    collapse.innerHTML = `<i class="fa-solid ${collapsed ? 'fa-angles-right' : 'fa-angles-left'}" aria-hidden="true"></i>`;
  });
  aside.querySelectorAll('.dif-sector-button').forEach(button => button.addEventListener('click', () => {
    const section = button.closest('.dif-sector');
    const open = section.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));
  }));
  const openMobile = () => { body.classList.add('sidebar-mobile-open'); mobileToggle.setAttribute('aria-expanded','true'); mobileToggle.setAttribute('aria-label','Cerrar menú de navegación'); };
  const closeMobile = () => { body.classList.remove('sidebar-mobile-open'); mobileToggle.setAttribute('aria-expanded','false'); mobileToggle.setAttribute('aria-label','Abrir menú de navegación'); };
  mobileToggle.addEventListener('click', () => body.classList.contains('sidebar-mobile-open') ? closeMobile() : openMobile());
  backdrop.addEventListener('click', closeMobile);
  aside.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMobile(); const chat = document.getElementById('dif-chat-panel'); if(chat) chat.classList.remove('is-open'); } });
  const search = aside.querySelector('#dif-sidebar-search-input');
  const empty = aside.querySelector('.dif-sidebar-empty');
  search.addEventListener('input', () => {
    const query = normalize(search.value.trim());
    let found = false;
    aside.querySelectorAll('.dif-sector').forEach(section => {
      const sectorMatch = normalize(section.querySelector('.dif-sector-name').textContent).includes(query);
      let visible = 0;
      section.querySelectorAll('li').forEach(li => {
        const match = !query || sectorMatch || normalize(li.textContent).includes(query);
        li.hidden = !match;
        if (match) visible++;
      });
      section.hidden = visible === 0;
      if (query && visible) {
        section.classList.add('is-open');
        section.querySelector('.dif-sector-button').setAttribute('aria-expanded','true');
      }
      if (visible) found = true;
    });
    empty.hidden = found;
  });
  // Flip cards: hover on pointer devices; click/tap and keyboard toggle everywhere.
  const flipCards = Array.from(document.querySelectorAll('.flip-card'));
  const sizeFlipCards = () => flipCards.forEach(card => {
    const inner = card.querySelector('.flip-card-inner');
    const faces = card.querySelectorAll('.flip-card-face');
    if (!inner || faces.length < 2) return;
    // La altura se adapta a la cara con más contenido, evitando recortes.
    const required = Math.max(...Array.from(faces, face => face.scrollHeight));
    inner.style.minHeight = Math.max(260, required) + 'px';
    card.style.minHeight = Math.max(260, required) + 'px';
  });
  flipCards.forEach(card => {
    card.setAttribute('aria-label', (card.querySelector('.flip-card-front h3')?.textContent || 'Tarjeta') + '. Activar para ver detalles.');
    if (!card.hasAttribute('aria-pressed')) card.setAttribute('aria-pressed','false');
    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      card.addEventListener('mouseleave', () => card.setAttribute('aria-pressed', 'false'));
    }
  });
  sizeFlipCards();
  window.addEventListener('load', sizeFlipCards);
  window.addEventListener('resize', sizeFlipCards);

  // Extend the existing FAQ widget with a real text input and deterministic local answers.
  const panel = document.getElementById('dif-chat-panel');
  if (panel && !panel.querySelector('.dif-chat-composer')) {
    const form = document.createElement('form');
    form.className = 'dif-chat-composer';
    form.innerHTML = '<label class="visually-hidden" for="dif-chat-input">Escribe tu pregunta</label><input id="dif-chat-input" name="pregunta" type="text" maxlength="400" placeholder="Escribe tu pregunta…" autocomplete="off" required><button type="submit" aria-label="Enviar pregunta"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i></button>';
    const foot = panel.querySelector('.dif-chat-foot');
    if (foot) panel.insertBefore(form, foot); else panel.append(form);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const input = form.querySelector('input');
      const question = input.value.trim();
      if (!question) return;
      const messages = panel.querySelector('.dif-chat-messages');
      const add = (text, cls='bot') => { const node=document.createElement('div'); node.className='dif-chat-message '+cls; node.textContent=text; messages.appendChild(node); messages.scrollTop=messages.scrollHeight; };
      add(question, 'user');
      const q = question.toLocaleLowerCase('es-MX');
      let answer = 'Puedo orientar sobre el directorio, organigrama, privacidad, servicios o contacto. Prueba con una de esas palabras o consulta la navegación del sitio.';
      if (/directorio|titular|departamento|área/.test(q)) answer = 'Consulta el apartado Directorio para ver las áreas del DIF. Los nombres y cargos deben confirmarse con la información institucional vigente.';
      else if (/organigrama|estructura/.test(q)) answer = 'Abre Dirección General > Organigrama para consultar la estructura institucional o abrir su versión PDF.';
      else if (/privacidad|datos personales/.test(q)) answer = 'Consulta el aviso y los avisos oficiales aplicables en https://difcuautitlan.gob.mx/avisosde-privacidad/.';
      else if (/correo|contacto|teléfono|telefono|comunicar/.test(q)) answer = 'El portal muestra el correo institucional comunicacion@difcuautitlan.gob.mx. Puedes seleccionarlo para abrir tu aplicación de correo.';
      else if (/informática|informatica|computadora|soporte|sistema|red/.test(q)) answer = 'La Unidad de Informática brinda información sobre soporte tecnológico. Abre la página de Unidad de Informática para consultar sus funciones y preparar una solicitud por correo.';
      else if (/horario|abierto|atención|atencion/.test(q)) answer = 'No tengo un horario verificado en esta página. Confirma los horarios vigentes en los canales oficiales del DIF Cuautitlán.';
      add(answer);
      input.value = '';
      input.focus();
    });
  }

  // Chat Vox (voz + texto): carga su CSS y JS en todas las páginas.
  if (!document.getElementById('vox-css')) {
    const css = document.createElement('link');
    css.id = 'vox-css'; css.rel = 'stylesheet'; css.href = root + 'assets/css/chat-vox.css';
    document.head.appendChild(css);
    const js = document.createElement('script');
    js.src = root + 'assets/js/chat-vox.js'; js.dataset.root = root; js.defer = true;
    document.body.appendChild(js);
  }

  // Modo presentación global: acceso mediante Ctrl + Shift + P.
  const setPresentationMode = (enabled) => {
    body.classList.toggle('dif-presentation-mode', enabled);
    try { sessionStorage.setItem('difPresentationMode', enabled ? '1' : '0'); } catch (_) {}
    if (enabled) {
      body.classList.add('sidebar-collapsed');
      const collapseButton = aside.querySelector('.dif-sidebar-collapse');
      if (collapseButton) {
        collapseButton.setAttribute('aria-expanded', 'false');
        collapseButton.setAttribute('aria-label', 'Expandir barra lateral');
        collapseButton.innerHTML = '<i class="fa-solid fa-angles-right" aria-hidden="true"></i>';
      }
    }
  };

  let presentationEnabled = false;
  try { presentationEnabled = sessionStorage.getItem('difPresentationMode') === '1'; } catch (_) {}
  if (presentationEnabled) setPresentationMode(true);

  document.addEventListener('keydown', async (event) => {
    if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'p') {
      event.preventDefault();
      const enable = !body.classList.contains('dif-presentation-mode');
      setPresentationMode(enable);
      if (enable && !document.fullscreenElement && document.documentElement.requestFullscreen) {
        try { await document.documentElement.requestFullscreen(); } catch (_) {}
      }
    }
  });

})();
