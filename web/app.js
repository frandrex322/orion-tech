// ==========================================================================
// ORION TECH — Cinta Continua con Física de Arrastre (Drag & Inertia)
// + Expansión Horizontal Suave In-Situ (Cero saltos bruscos, cero barras de carga)
// ==========================================================================

(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  // 1. Tema Claro / Oscuro
  if (localStorage.getItem('orion-theme') === 'dark') {
    root.setAttribute('data-theme', 'dark');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.removeAttribute('data-theme');
        localStorage.setItem('orion-theme', 'light');
      } else {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('orion-theme', 'dark');
      }
    });
  }

  // 2. Menú móvil accesible (cierra al tocar un enlace, tocar fuera o pasar a escritorio)
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileMenu.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', (e) => {
      if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && e.target !== mobileBtn) {
        mobileMenu.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. Datos de las 4 Bases de Orion Tech
  const bases = [
    {
      key: 'development',
      badge: '01 · ORION DEVELOPMENT',
      sub: 'Desarrollo de software',
      title: 'Orion Development',
      accent: '#1258eb',
      soft: 'rgba(18, 88, 235, 0.1)',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1258EB" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line><polyline points="8 8 6 10 8 12"></polyline><polyline points="16 8 18 10 16 12"></polyline><line x1="13" y1="7" x2="11" y2="13"></line></svg>`,
      pitch: 'Construimos aplicaciones, plataformas y sistemas que resuelven problemas reales de personas y empresas.',
      tags: ['Web & Móvil', 'APIs & Backend', 'Automatización', 'MVPs'],
      items: [
        'Desarrollo de aplicaciones web y móviles.',
        'Backend, APIs y bases de datos.',
        'Sistemas empresariales y automatizaciones.',
        'Desarrollo de MVP y productos digitales.'
      ]
    },
    {
      key: 'design',
      badge: '02 · ORION DESIGN',
      sub: 'Diseño digital',
      title: 'Orion Design',
      accent: '#0ea5e9',
      soft: 'rgba(14, 165, 233, 0.12)',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><circle cx="17.5" cy="17.5" r="3.5"></circle></svg>`,
      pitch: 'Convertimos ideas y necesidades en experiencias digitales claras, funcionales y visualmente atractivas.',
      tags: ['UI / UX', 'Interfaces', 'Prototipos', 'Identidad Digital'],
      items: [
        'Diseño UI/UX.',
        'Diseño de interfaces web y móviles.',
        'Prototipos interactivos.',
        'Identidad visual para productos digitales.',
        'Investigación y mejora de experiencia de usuario.'
      ]
    },
    {
      key: 'academy',
      badge: '03 · ORION ACADEMY',
      sub: 'Educación tecnológica',
      title: 'Orion Academy',
      accent: '#d97706',
      soft: 'rgba(245, 158, 11, 0.14)',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`,
      pitch: 'Acompañamos a jóvenes y nuevos desarrolladores para que desarrollen habilidades y aprendan a construir software resolviendo problemas.',
      tags: ['Niños', 'Jóvenes', 'Adultos', '✦ Plus: IA'],
      items: [
        'Formación en lógica de programación.',
        'Fundamentos de desarrollo web y backend.',
        'Mentorías y acompañamiento en proyectos.',
        'Desarrollo de aplicaciones guiado.',
        'Talleres y comunidades de aprendizaje.'
      ]
    },
    {
      key: 'products',
      badge: '04 · ORION PRODUCTS',
      sub: 'Productos e innovación',
      title: 'Orion Products',
      accent: '#059669',
      soft: 'rgba(5, 150, 105, 0.12)',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z"></path><path d="M12 22V12"></path><path d="M20 6.5L12 12 4 6.5"></path></svg>`,
      pitch: 'Creamos y desarrollamos productos tecnológicos propios que puedan convertirse en soluciones escalables y generar valor a largo plazo.',
      tags: ['Plataformas SaaS', 'Apps Propias', 'Herramientas', 'IA Aplicada'],
      items: [
        'Plataformas SaaS.',
        'Aplicaciones propias.',
        'Herramientas digitales.',
        'Soluciones con inteligencia artificial.',
        'Productos para necesidades específicas del mercado.'
      ]
    }
  ];

  // 4. Construcción de la Cinta Infinita (3 bloques de 4 = bucle infinito fluido en ambas direcciones)
  const stage = document.getElementById('streamStage');
  const track = document.getElementById('streamTrack');

  if (stage && track) {
    const GAP = 24;
    const totalCopies = 12; // 3 sets de las 4 bases
    let cards = [];

    const htmlItems = [];
    for (let i = 0; i < totalCopies; i++) {
      const b = bases[i % 4];
      htmlItems.push(`
        <article class="stream-card" data-dom-idx="${i}" data-base-idx="${i % 4}" style="--card-accent:${b.accent}; --card-soft:${b.soft}">
          <div class="stream-card-main">
            <div>
              <div class="stream-card-head">
                <span class="stream-badge">${b.badge}</span>
                <div class="stream-icon" aria-hidden="true">${b.icon}</div>
              </div>
              <div class="stream-sub" style="margin-top:1.1rem">${b.sub}</div>
              <h3 class="stream-title">${b.title}</h3>
              <p class="stream-pitch">${b.pitch}</p>
            </div>
            <div class="stream-trigger">
              <span class="trigger-plus">+</span>
              <span class="trigger-text">Ver información completa</span>
            </div>
          </div>

          <div class="stream-card-details">
            <div>
              <div class="details-label">Capacidades de ${b.title}</div>
              <ul class="details-list">
                ${b.items.map((it) => `<li><span class="details-dot">✦</span><span>${it}</span></li>`).join('')}
              </ul>
            </div>
            <div class="details-tags">
              ${b.tags.map((t) => `<span class="details-tag">${t}</span>`).join('')}
            </div>
          </div>
        </article>
      `);
    }
    track.innerHTML = htmlItems.join('');
    cards = Array.from(track.querySelectorAll('.stream-card'));

    let expandedDomIdx = -1;

    function syncStageWidthVar() {
      stage.style.setProperty('--stage-w', `${stage.clientWidth}px`);
    }
    syncStageWidthVar();

    function getGap() {
      return window.innerWidth <= 720 ? 16 : 24;
    }
    function getBaseCardWidth() {
      const sample = cards.find((c, idx) => idx !== expandedDomIdx);
      if (sample && sample.offsetWidth > 0) return sample.offsetWidth;
      if (window.innerWidth <= 720) return Math.min(295, Math.round(stage.clientWidth * 0.82));
      if (window.innerWidth <= 860) return 325;
      return 360;
    }
    function getExpandedCardWidth() {
      const sw = stage.clientWidth || window.innerWidth;
      if (window.innerWidth <= 720) return sw - 28;
      if (window.innerWidth <= 860) return Math.min(670, sw - 36);
      return 720;
    }

    let setWidth = 4 * (getBaseCardWidth() + getGap());
    let offset = setWidth;
    let autoSpeed = 0.5;
    let currentAutoSpeed = 0.5;
    let dragVelocity = 0;
    let isHovering = false;
    let pointerDown = false;
    let isDragging = false;
    let verticalAbort = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let dragDistance = 0;
    let targetCenterOffset = null;
    let cooldownUntil = 0;

    function setExpandedCard(domIdx) {
      if (expandedDomIdx === domIdx) {
        cards[expandedDomIdx].classList.remove('is-expanded');
        const txt = cards[expandedDomIdx].querySelector('.trigger-text');
        if (txt) txt.textContent = 'Ver información completa';
        expandedDomIdx = -1;
        targetCenterOffset = null;
        cooldownUntil = performance.now() + 600;
      } else {
        if (expandedDomIdx !== -1 && cards[expandedDomIdx]) {
          cards[expandedDomIdx].classList.remove('is-expanded');
          const oldTxt = cards[expandedDomIdx].querySelector('.trigger-text');
          if (oldTxt) oldTxt.textContent = 'Ver información completa';
        }
        expandedDomIdx = domIdx;
        const cardEl = cards[domIdx];
        cardEl.classList.add('is-expanded');
        const newTxt = cardEl.querySelector('.trigger-text');
        if (newTxt) newTxt.textContent = 'Cerrar detalle';

        const baseW = getBaseCardWidth();
        const expW = getExpandedCardWidth();
        const cardLeft = domIdx * (baseW + getGap());
        const vw = stage.offsetWidth;
        targetCenterOffset = cardLeft - Math.max(14, (vw - expW) / 2);
      }
    }

    // Eventos de Arrastre con detección inteligente de dirección (no interfiere con el scroll vertical en celular)
    stage.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') isHovering = true;
    });
    stage.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') isHovering = false;
    });

    stage.addEventListener('pointerdown', (e) => {
      pointerDown = true;
      isDragging = false;
      verticalAbort = false;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      dragDistance = 0;
      dragVelocity = 0;
      if (e.pointerType === 'mouse') {
        stage.classList.add('is-dragging');
      }
    });

    stage.addEventListener('pointermove', (e) => {
      if (!pointerDown || verticalAbort) return;

      const totalDx = e.clientX - startX;
      const totalDy = e.clientY - startY;

      // Decidir intención en los primeros píxeles de movimiento táctil
      if (!isDragging) {
        if (Math.abs(totalDy) > 8 && Math.abs(totalDy) > Math.abs(totalDx)) {
          // El usuario está haciendo scroll vertical hacia arriba/abajo en su celular o tablet
          verticalAbort = true;
          pointerDown = false;
          stage.classList.remove('is-dragging');
          return;
        }
        if (Math.abs(totalDx) > 6) {
          isDragging = true;
          targetCenterOffset = null;
          stage.classList.add('is-dragging');
          if (stage.setPointerCapture) {
            try { stage.setPointerCapture(e.pointerId); } catch (_) {}
          }
        } else {
          return;
        }
      }

      const dx = e.clientX - lastX;
      lastX = e.clientX;
      dragDistance += Math.abs(dx);
      offset -= dx;
      dragVelocity = -dx * 0.85;
    });

    function endDrag(e) {
      if (!pointerDown && !isDragging) return;
      const wasDragging = isDragging;
      const wasAborted = verticalAbort;
      pointerDown = false;
      isDragging = false;
      verticalAbort = false;
      stage.classList.remove('is-dragging');

      if (e && stage.hasPointerCapture && stage.hasPointerCapture(e.pointerId)) {
        try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
      }

      if (wasAborted) return;

      // Clic o toque limpio sobre una tarjeta
      if (!wasDragging && dragDistance < 7) {
        const targetEl = document.elementFromPoint(e.clientX, e.clientY);
        const clickedCard = targetEl && targetEl.closest('.stream-card');
        if (clickedCard) {
          const domIdx = Number(clickedCard.getAttribute('data-dom-idx'));
          setExpandedCard(domIdx);
        }
      } else if (wasDragging && dragDistance > 14 && expandedDomIdx !== -1) {
        cards[expandedDomIdx].classList.remove('is-expanded');
        const txt = cards[expandedDomIdx].querySelector('.trigger-text');
        if (txt) txt.textContent = 'Ver información completa';
        expandedDomIdx = -1;
        cooldownUntil = performance.now() + 600;
      }
    }

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    stage.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        targetCenterOffset = null;
        offset += e.deltaX;
      }
    }, { passive: false });

    window.addEventListener('resize', () => {
      syncStageWidthVar();
      const prevSetW = setWidth;
      setWidth = 4 * (getBaseCardWidth() + getGap());
      if (prevSetW > 0 && expandedDomIdx === -1) {
        offset = (offset / prevSetW) * setWidth;
      } else if (expandedDomIdx !== -1) {
        const baseW = getBaseCardWidth();
        const expW = getExpandedCardWidth();
        const cardLeft = expandedDomIdx * (baseW + getGap());
        targetCenterOffset = cardLeft - Math.max(14, (stage.offsetWidth - expW) / 2);
      }
    });

    // Bucle fluido a 60fps con interpolación sedosa
    function animate(now) {
      if (!isDragging) {
        if (targetCenterOffset !== null) {
          // Deslizamiento orgánico hacia la tarjeta recién abierta
          offset += (targetCenterOffset - offset) * 0.1;
          if (Math.abs(targetCenterOffset - offset) < 0.4) {
            offset = targetCenterOffset;
          }
        } else {
          const desiredAuto = expandedDomIdx !== -1 ? 0 : (isHovering ? 0.16 : autoSpeed);
          currentAutoSpeed += (desiredAuto - currentAutoSpeed) * 0.06;
          dragVelocity *= 0.93;
          if (Math.abs(dragVelocity) < 0.02) dragVelocity = 0;
          offset += currentAutoSpeed + dragVelocity;
        }
      }

      // Envoltura infinita invisible cuando todas las tarjetas tienen ancho uniforme
      if (expandedDomIdx === -1 && now > cooldownUntil) {
        if (offset >= setWidth * 2) offset -= setWidth;
        if (offset < setWidth) offset += setWidth;
      }

      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  // 5. Asistente Instructivo e Inteligente de Contacto Directo
  const guidePaths = {
    idea: {
      route: '✦ Área sugerida: 01 · Orion Development',
      caseLabel: 'Tengo una idea o negocio y quiero crear algo',
      tip: '💡 No necesitas usar términos técnicos: elige qué quieres lograr y nosotros te guiamos para aterrizarlo desde cero.',
      goals: [
        'Crear una página web o plataforma',
        'Hacer una app o sistema para mi negocio',
        'Automatizar tareas manuales',
        'Empezar con una primera versión (prototipo)'
      ],
      placeholder: 'Ej: Tengo un negocio y llevo todo en Excel/WhatsApp, quisiera ordenarlo (o escribe cualquier duda)...'
    },
    mejorar: {
      route: '✦ Área sugerida: 02 · Orion Design',
      caseLabel: 'Quiero diseñar o mejorar cómo se ve y funciona mi proyecto',
      tip: '💡 Primero diseñamos pantallas claras e interactivas para que veas exactamente cómo quedará tu idea antes de programarla.',
      goals: [
        'Diseñar pantallas de una app o web',
        'Ver mi idea en un prototipo interactivo',
        'Rediseñar una web o sistema que ya tengo',
        'Crear identidad visual digital'
      ],
      placeholder: 'Ej: Tengo bocetos de una aplicación y quiero convertirlos en un diseño claro y moderno...'
    },
    aprender: {
      route: '✦ Área sugerida: 03 · Orion Academy',
      caseLabel: 'Quiero aprender programación o Inteligencia Artificial',
      tip: '💡 No hace falta experiencia previa: adaptamos la ruta para niños, jóvenes o adultos aprendiendo con proyectos prácticos.',
      goals: [
        'Clases para niños (lógica y creatividad)',
        'Formación para jóvenes (apps y proyectos)',
        'Adultos (aprender desde cero o usar IA)',
        'Mentoría guiada en un proyecto propio'
      ],
      placeholder: 'Ej: Es para mi hijo de 12 años / Es para mí, quiero aprender desarrollo web e IA desde cero...'
    },
    productos: {
      route: '✦ Área sugerida: 04 · Orion Products',
      caseLabel: 'Busco una herramienta lista o solución con IA',
      tip: '💡 Dinos qué proceso quieres agilizar y te indicamos si uno de nuestros productos propios o soluciones IA se adapta a ti.',
      goals: [
        'Conocer plataformas SaaS de Orion',
        'Aplicar Inteligencia Artificial en mi área',
        'Ver demostración de herramientas disponibles'
      ],
      placeholder: 'Ej: Quiero saber qué herramientas digitales o soluciones con IA tienen listas actualmente...'
    },
    pregunta: {
      route: '✦ Orientación Abierta · Orion Tech',
      caseLabel: 'Aún no estoy seguro por dónde empezar / Tengo una consulta',
      tip: '💡 ¡Totalmente normal! Elige tu duda principal o escríbela abajo con tus propias palabras; te orientamos sin compromiso.',
      goals: [
        'No sé qué necesito exactamente y busco guía',
        'Quiero saber tiempos o costos aproximados',
        'Tengo una pregunta puntual',
        'Prefiero contarlo en una llamada breve'
      ],
      placeholder: 'Escribe aquí tu pregunta con total confianza (ej: ¿cómo es el proceso de trabajo o cuánto tarda?)...'
    }
  };

  let activeIntent = 'idea';
  let activeGoal = guidePaths.idea.goals[0];

  const WA_NUMBER = '573148292960';
  const CONTACT_EMAIL = 'frankwoker35@gmail.com';

  const intentBtns = Array.from(document.querySelectorAll('[data-intent]'));
  const tipBox = document.getElementById('instructiveTip');
  const goalsContainer = document.getElementById('goalChipsContainer');
  const noteInput = document.getElementById('guideNoteInput');
  const routeBadge = document.getElementById('smartRouteBadge');
  const msgPreview = document.getElementById('smartMessagePreview');
  const whatsappLink = document.getElementById('contactWhatsappBtn');
  const emailLink = document.getElementById('contactEmailBtn');
  const copyBtn = document.getElementById('copySmartMsgBtn');

  function buildSmartMessage() {
    const cfg = guidePaths[activeIntent] || guidePaths.idea;
    const customNote = noteInput ? noteInput.value.trim() : '';
    const lines = [
      'Hola Orion Tech 👋, vengo desde su página web:',
      `• Mi situación: ${cfg.caseLabel}.`,
      `• Lo que busco: ${activeGoal}.`
    ];
    if (customNote) {
      lines.push(`• Mi comentario / pregunta: "${customNote}"`);
    } else {
      lines.push('• ¿Me podrían orientar sobre los siguientes pasos?');
    }
    return lines.join('\n');
  }

  function updateSmartPreview() {
    const cfg = guidePaths[activeIntent] || guidePaths.idea;
    const text = buildSmartMessage();
    if (routeBadge) routeBadge.textContent = cfg.route;
    if (msgPreview) msgPreview.textContent = text;
    if (whatsappLink) {
      whatsappLink.href = `https://wa.me/${WA_NUMBER}?text=` + encodeURIComponent(text);
    }
    if (emailLink) {
      const subject = encodeURIComponent(`Consulta Orion Tech — ${activeGoal}`);
      emailLink.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=` + encodeURIComponent(text);
    }
  }

  function renderGoals() {
    const cfg = guidePaths[activeIntent] || guidePaths.idea;
    if (!goalsContainer) return;
    goalsContainer.innerHTML = cfg.goals.map((g) => `
      <button type="button" class="goal-chip ${g === activeGoal ? 'selected' : ''}" data-goal="${g}">
        ${g}
      </button>
    `).join('');

    goalsContainer.querySelectorAll('[data-goal]').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeGoal = chip.getAttribute('data-goal');
        renderGoals();
        updateSmartPreview();
      });
    });
  }

  function selectIntent(key) {
    activeIntent = guidePaths[key] ? key : 'idea';
    const cfg = guidePaths[activeIntent];
    activeGoal = cfg.goals[0];

    intentBtns.forEach((btn) => {
      btn.classList.toggle('selected', btn.getAttribute('data-intent') === activeIntent);
    });
    if (tipBox) tipBox.textContent = cfg.tip;
    if (noteInput) noteInput.placeholder = cfg.placeholder;
    renderGoals();
    updateSmartPreview();
  }

  intentBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectIntent(btn.getAttribute('data-intent')));
  });

  if (noteInput) {
    noteInput.addEventListener('input', updateSmartPreview);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const msg = buildSmartMessage();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg);
      }
      const prev = copyBtn.textContent;
      copyBtn.textContent = '✓ ¡Resumen copiado! Listo para pegar';
      setTimeout(() => { copyBtn.textContent = prev; }, 2200);
    });
  }

  selectIntent('idea');
})();
