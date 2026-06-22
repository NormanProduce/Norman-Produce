/* sidebar.js — Norman Produce shared sidebar injected in all module pages */
(function () {
  /* Si estamos dentro de un iframe (cargado por dashboard.html), solo quitamos el margen */
  if (window.self !== window.top) {
    const fix = () => {
      document.body.style.setProperty('margin-left', '0', 'important');
      document.body.style.setProperty('padding-left', '0', 'important');
    };
    if (document.body) fix();
    else document.addEventListener('DOMContentLoaded', fix);
    return;
  }
  /* ── Helpers ── */
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

  function icon(name, size) {
    size = size || 14;
    const paths = {
      'trending-up':  '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/>',
      'file-plus':    '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="14 3 14 9 20 9"/><line x1="12" y1="13" x2="12" y2="19"/><line x1="9" y1="16" x2="15" y2="16"/>',
      'dollar':       '<line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
      'layout':       '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
      'users':        '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      'package':      '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
      'leaf':         '<path d="M11 20A7 7 0 0 1 4 13c0-4 3-7.5 7-9 4 1.5 7 5 7 9a7 7 0 0 1-7 7z"/><path d="M11 20v-9"/>',
      'settings':     '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
      'fuel':         '<line x1="3" y1="22" x2="3" y2="3"/><line x1="3" y1="8" x2="13" y2="8"/><path d="M13 3v7h4l2 2v6a2 2 0 0 1-2 2h-1"/><path d="M3 22h10"/><path d="M13 22V3"/>',
      'logout':       '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
      'home':         '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
      'chevron-up':   '<polyline points="18 15 12 9 6 15"/>',
    };
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0">${paths[name] || ''}</svg>`;
  }

  /* ── State ── */
  const THEME_KEY = 'np_theme';
  let activeCycle = sessionStorage.getItem('np_current_ciclo') || sessionStorage.getItem('np_cycle') || 'Ciclo 26-27';
  let theme = localStorage.getItem(THEME_KEY) || 'dark';

  /* ── Apply theme immediately (before DOM ready) ── */
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');

  /* ── Module catalog ── */
  const MOD_CATALOG = {
    'Ciclo 26-27': {
      'ingresos':         { label: 'Ingresos',          icon: 'trending-up', href: 'INGRESOS_2627.html' },
      'captura_ingresos': { label: 'Captura Ingresos',  icon: 'file-plus',   href: 'CapturaIngresos_2627.html' },
      'gastos':           { label: 'Gastos',            icon: 'dollar',      href: 'Gastos_2627.html' },
      'datos':            { label: 'Captura Gastos',    icon: 'layout',      href: 'Datos_2627.html' },
      'nomina':           { label: 'Nómina Campo',      icon: 'users',       href: 'NominaC.html' },
      'insumos':          { label: 'Insumos',           icon: 'package',     href: 'Insumos.html' },
      'diesel':           { label: 'Control Diésel',    icon: 'fuel',        href: 'Diesel.html' },
      'resa':             { label: 'RESA',              icon: 'leaf',        href: 'RESA.html' },
    },
    'Ciclo 25-26': {
      'ingresos': { label: 'Ingresos',       icon: 'trending-up', href: 'INGRESOS.html' },
      'gastos':   { label: 'Gastos',         icon: 'dollar',      href: 'Gastos.html' },
      'insumos':  { label: 'Insumos',        icon: 'package',     href: 'Insumos.html' },
      'diesel':   { label: 'Control Diésel', icon: 'fuel',        href: 'Diesel.html' },
    },
  };

  /* ── Page title mapping ── */
  const PAGE_TITLES = {
    'datos_2627.html':            'Captura de Gastos',
    'gastos_2627.html':           'Gastos',
    'capturaingresos_2627.html':  'Captura de Ingresos',
    'ingresos_2627.html':         'Ingresos',
    'nominac.html':               'Nómina Campo',
    'insumos.html':               'Insumos',
    'diesel.html':                'Control Diésel',
    'resa.html':                  'RESA',
  };

  function getCycles() {
    try {
      const cfg = JSON.parse(localStorage.getItem('np_config')) || {};
      const keys = Object.keys(cfg.ciclos || {});
      return keys.length ? keys : ['Ciclo 25-26', 'Ciclo 26-27'];
    } catch { return ['Ciclo 25-26', 'Ciclo 26-27']; }
  }

  function getMods() {
    try {
      const cfg = JSON.parse(localStorage.getItem('np_config')) || {};
      const activos = ((cfg.ciclos || {})[activeCycle] || {}).modulosActivos || [];
      const catalog = MOD_CATALOG[activeCycle] || MOD_CATALOG['Ciclo 26-27'];
      if (!activos.length) return Object.values(catalog);
      return activos.map(id => catalog[id]).filter(Boolean);
    } catch { return []; }
  }

  function getUser() {
    try { return JSON.parse(sessionStorage.getItem('np_current_user')); } catch { return null; }
  }

  function currentPage() {
    return location.pathname.split('/').pop().toLowerCase();
  }

  /* ── Build sidebar HTML ── */
  function buildSidebar() {
    const user    = getUser();
    const name    = user ? (user.nombre || user.name || 'Usuario') : 'Usuario';
    const init    = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const cycleShort = activeCycle.replace('Ciclo ', '');
    const page    = currentPage();
    const mods    = getMods();

    const modsHtml = mods.map(m => {
      const isActive = page === m.href.toLowerCase();
      return `<a class="np-mod${isActive ? ' active' : ''}" href="${esc(m.href)}">
        ${icon(m.icon)}<span class="np-mod-label">${esc(m.label)}</span>
        ${m.pending ? '<span class="np-mod-dot"></span>' : '<span></span>'}
      </a>`;
    }).join('');

    return `
      <div class="np-brand">
        <img src="Imagenes/norman_logo.png" alt="Norman" class="np-brand-logo" onerror="this.style.display='none'">
        <div>
          <div class="np-brand-name">Norman</div>
          <div class="np-brand-sub">Produce</div>
        </div>
      </div>

      <div>
        <div class="np-side-h">Operación</div>
        <a class="np-mod" href="dashboard.html">${icon('home')}<span class="np-mod-label">Resumen</span><span></span></a>
        ${modsHtml}
      </div>

      <div>
        <div class="np-side-h">Sistema</div>
        <div class="np-mod" id="np-btn-config">${icon('settings')}<span class="np-mod-label">Configuración</span><span></span></div>
        <div class="np-mod" id="np-btn-logout">${icon('logout')}<span class="np-mod-label">Cerrar sesión</span><span></span></div>
      </div>

      <div class="np-foot">
        <div class="np-theme-toggle">
          <button class="${theme === 'dark' ? 'on' : ''}" data-np-theme="dark">Oscuro</button>
          <button class="${theme === 'light' ? 'on' : ''}" data-np-theme="light">Claro</button>
        </div>
        <div class="np-cycle-pill" id="np-cycle-pill">
          <div>
            <div class="np-cycle-l">Ciclo activo</div>
            <div class="np-cycle-v">${esc(cycleShort)}</div>
          </div>
          ${icon('chevron-up', 12)}
        </div>
        <div class="np-user-row">
          <div class="np-avatar">${esc(init)}</div>
          <div>
            <div class="np-user-name">${esc(name)}</div>
            <div class="np-user-sub">● Activo</div>
          </div>
        </div>
        <div class="np-server-status" id="np-server-status">
          <span class="np-server-dot" id="np-server-dot"></span>
          <span id="np-server-label">Verificando servidor…</span>
        </div>
      </div>`;
  }

  /* ── Mobile sidebar helpers ── */
  function isMobile() { return window.innerWidth <= 768; }

  function openSidebar(side, backdrop, btn) {
    side.classList.add('np-open');
    backdrop.classList.add('open');
    btn.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar(side, backdrop, btn) {
    side.classList.remove('np-open');
    backdrop.classList.remove('open');
    btn.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── Inject sidebar & update title ── */
  function mount() {
    /* Title */
    const page = currentPage();
    const modName = PAGE_TITLES[page] || document.title;
    document.title = `${modName} · ${activeCycle} — Norman Produce`;

    /* Sidebar element */
    const side = document.createElement('aside');
    side.id = 'np-sidebar';
    side.innerHTML = buildSidebar();
    document.body.appendChild(side);

    /* Backdrop */
    let backdrop = document.getElementById('np-sidebar-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'np-sidebar-backdrop';
      document.body.appendChild(backdrop);
    }

    /* Hamburger button */
    let btn = document.getElementById('np-hamburger');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'np-hamburger';
      btn.setAttribute('aria-label', 'Menú');
      btn.innerHTML = '<span></span><span></span><span></span>';
      document.body.appendChild(btn);
    }

    btn.onclick = () => {
      if (side.classList.contains('np-open')) closeSidebar(side, backdrop, btn);
      else openSidebar(side, backdrop, btn);
    };

    backdrop.onclick = () => closeSidebar(side, backdrop, btn);

    /* Close sidebar on nav link click (mobile) */
    side.querySelectorAll('a.np-mod').forEach(a => {
      a.addEventListener('click', () => {
        if (isMobile()) closeSidebar(side, backdrop, btn);
      });
    });

    /* Resize: if goes from mobile to desktop, reset overflow */
    window.addEventListener('resize', () => {
      if (!isMobile()) {
        document.body.style.overflow = '';
        backdrop.classList.remove('open');
        btn.classList.remove('open');
      }
    }, { passive: true });

    /* Wire theme buttons */
    side.querySelectorAll('[data-np-theme]').forEach(themeBtn => {
      themeBtn.addEventListener('click', e => {
        e.stopPropagation();
        theme = themeBtn.dataset.npTheme;
        localStorage.setItem(THEME_KEY, theme);
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.classList.toggle('dark', theme === 'dark');
        side.remove();
        mount();
      });
    });

    /* Wire config button */
    const cfgBtn = side.querySelector('#np-btn-config');
    if (cfgBtn) cfgBtn.onclick = () => {
      if (typeof window.npOpenConfigModal === 'function') window.npOpenConfigModal();
    };

    /* Wire logout */
    const logoutBtn = side.querySelector('#np-btn-logout');
    if (logoutBtn) logoutBtn.onclick = () => {
      sessionStorage.removeItem('np_logged');
      sessionStorage.removeItem('np_current_user');
      location.href = 'index.html';
    };

    /* Wire cycle pill */
    const pill = side.querySelector('#np-cycle-pill');
    if (pill) pill.onclick = e => {
      e.stopPropagation();
      const existing = document.getElementById('np-cycle-dd');
      if (existing) { existing.remove(); return; }
      const rect = pill.getBoundingClientRect();
      const dd = document.createElement('div');
      dd.className = 'np-cycle-dropdown'; dd.id = 'np-cycle-dd';
      dd.style.left  = rect.left + 'px';
      dd.style.width = rect.width + 'px';
      dd.style.top   = (rect.top - 4) + 'px';
      dd.style.transform = 'translateY(-100%)';
      dd.innerHTML = getCycles().map(cy =>
        `<div class="np-cycle-option${cy === activeCycle ? ' active' : ''}" data-cy="${esc(cy)}">${esc(cy)}</div>`
      ).join('');
      dd.querySelectorAll('.np-cycle-option').forEach(opt => {
        opt.addEventListener('click', ev => {
          ev.stopPropagation();
          activeCycle = opt.dataset.cy;
          sessionStorage.setItem('np_current_ciclo', activeCycle);
          sessionStorage.setItem('np_cycle', activeCycle);
          dd.remove();
          side.remove();
          mount();
        });
      });
      document.body.appendChild(dd);
    };

    /* Close cycle dropdown on outside click */
    document.addEventListener('click', e => {
      const dd = document.getElementById('np-cycle-dd');
      if (dd && !e.target.closest('#np-cycle-pill') && !e.target.closest('#np-cycle-dd')) dd.remove();
    });

    /* Listen for config save to refresh sidebar */
    window.addEventListener('np_config_saved', () => {
      side.remove();
      mount();
    });

    /* Server connection indicator */
    async function checkServer() {
      const dot   = document.getElementById('np-server-dot');
      const label = document.getElementById('np-server-label');
      if (!dot || !label) return;
      try {
        const r = await fetch('http://localhost:3000/api/health', { signal: AbortSignal.timeout(2500) });
        if (r.ok) {
          dot.className   = 'np-server-dot online';
          label.textContent = 'Servidor conectado';
        } else { throw new Error(); }
      } catch {
        dot.className   = 'np-server-dot offline';
        label.textContent = 'Servidor desconectado';
      }
    }
    checkServer();
    if (!window._npServerInterval) {
      window._npServerInterval = setInterval(checkServer, 30000);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
