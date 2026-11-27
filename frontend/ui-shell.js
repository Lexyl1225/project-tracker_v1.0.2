/**
 * ui-shell.js
 *
 * Persistent collapsible sidebar navigation, unified page shell,
 * and subtle precision interlocking gear animation across every page.
 */
(function (global) {
  const SIDEBAR_COLLAPSE_KEY = 'ptSidebarCollapsed';
  const DISCIPLINES_COLLAPSE_KEY = 'ptSidebarDisciplinesCollapsed';

  const STANDALONE_PAGES = ['login.html', '404.html', 'homepage_unavailable.html'];

  const ICONS = {
    dashboard: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>',
    activity: '<svg viewBox="0 0 24 24"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',
    gantt: '<svg viewBox="0 0 24 24"><path d="M3 5v14"/><rect x="6" y="6" width="8" height="3.5" rx="1"/><rect x="10" y="11" width="10" height="3.5" rx="1"/><rect x="7" y="16" width="7" height="3.5" rx="1"/></svg>',
    timeline: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M8 2v4M16 2v4M8 14h4M11 17h5"/></svg>',
    layers: '<svg viewBox="0 0 24 24"><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>',
    folderEdit: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path d="m10 14 4-4m-4 0 4 4"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    users: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-2 2 2 2m-4 0 2 2"/></svg>',
    logout: '<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    helpCircle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  };

  /**
   * Mathematically balanced interlocking dual-gear SVG.
   * Primary 10-tooth gear centered at (22, 24) meshing with
   * secondary 7-tooth gear centered at (42.5, 38.5).
   */
  const createDualGearSvg = (size = 24, className = '') => `
    <svg class="pt-gear-svg ${className}" width="${size}" height="${size}" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <g class="pt-gear-primary">
        <path d="M22 9.5L23.9 12.6C25 12.8 26 13.1 26.9 13.5L30.2 12L32.3 14.1L30.8 17.4C31.3 18.3 31.6 19.3 31.8 20.4L35 22.3V25.7L31.8 27.6C31.6 28.7 31.3 29.7 30.8 30.6L32.3 33.9L30.2 36L26.9 34.5C26 34.9 25 35.2 23.9 35.4L22 38.5H18.6L16.7 35.4C15.6 35.2 14.6 34.9 13.7 34.5L10.4 36L8.3 33.9L9.8 30.6C9.3 29.7 9 28.7 8.8 27.6L5.6 25.7V22.3L8.8 20.4C9 19.3 9.3 18.3 9.8 17.4L8.3 14.1L10.4 12L13.7 13.5C14.6 13.1 15.6 12.8 16.7 12.6L18.6 9.5H22Z"
          transform="translate(1.7 0)"
          stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" fill="rgba(56,189,248,0.12)" />
        <circle cx="22" cy="24" r="5.2" stroke="currentColor" stroke-width="2.1" fill="rgba(8,13,25,0.85)" />
        <circle cx="22" cy="24" r="1.8" fill="currentColor" />
      </g>
      <g class="pt-gear-secondary">
        <path d="M42.5 28.5L44 30.9C44.9 31.1 45.7 31.5 46.4 32L49 31L50.8 32.8L49.8 35.4C50.3 36.1 50.7 36.9 50.9 37.8L53.3 39.3V41.7L50.9 43.2C50.7 44.1 50.3 44.9 49.8 45.6L50.8 48.2L49 50L46.4 49C45.7 49.5 44.9 49.9 44 50.1L42.5 52.5H40.1L38.6 50.1C37.7 49.9 36.9 49.5 36.2 49L33.6 50L31.8 48.2L32.8 45.6C32.3 44.9 31.9 44.1 31.7 43.2L29.3 41.7V39.3L31.7 37.8C31.9 36.9 32.3 36.1 32.8 35.4L31.8 32.8L33.6 31L36.2 32C36.9 31.5 37.7 31.1 38.6 30.9L40.1 28.5H42.5Z"
          transform="translate(1.2 -2)"
          stroke="#818cf8" stroke-width="2" stroke-linejoin="round" fill="rgba(129,140,248,0.14)" />
        <circle cx="42.5" cy="38.5" r="3.4" stroke="#818cf8" stroke-width="2" fill="rgba(8,13,25,0.85)" />
      </g>
    </svg>
  `;

  const getCurrentPageFile = () => {
    const pathname = (global.location && global.location.pathname) || '';
    const file = pathname.split('/').pop() || 'index.html';
    return file.toLowerCase();
  };

  const getInitials = (name = '') => {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'PT';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const escapeHtml = (str = '') =>
    String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c));

  // ──────────────────────────────────────────────────
  // Live Activity / Loading Gear State Manager
  // ──────────────────────────────────────────────────
  let pendingRequests = 0;
  let syncReleaseTimer = null;
  let pageLoaderTimer = null;

  const setSyncingState = (active) => {
    const doc = global.document;
    if (!doc) return;

    const topBar = doc.getElementById('ptTopProgress');
    const pill = doc.getElementById('ptGearStatusPill');
    const sbBrand = doc.querySelector('.pt-sb-logo-wrap');
    const sbSync = doc.querySelector('.pt-sb-sync-row');
    const sbSyncText = doc.getElementById('ptSbSyncText');
    const pillText = doc.getElementById('ptGearStatusText');

    if (topBar) topBar.classList.toggle('is-active', active);
    if (pill) pill.classList.toggle('is-syncing', active);
    if (sbBrand) sbBrand.classList.toggle('is-syncing', active);
    if (sbSync) sbSync.classList.toggle('is-syncing', active);

    if (sbSyncText) sbSyncText.textContent = active ? 'Syncing live data…' : 'System operational';
    if (pillText) pillText.textContent = active ? 'Syncing…' : 'Ready';
  };

  const beginRequest = () => {
    pendingRequests += 1;
    clearTimeout(syncReleaseTimer);
    setSyncingState(true);
  };

  const endRequest = () => {
    pendingRequests = Math.max(0, pendingRequests - 1);
    if (pendingRequests === 0) {
      clearTimeout(syncReleaseTimer);
      syncReleaseTimer = setTimeout(() => {
        if (pendingRequests === 0) setSyncingState(false);
      }, 280);
    }
  };

  const showPageLoader = (title = 'Loading workspace', subtitle = 'Preparing view…') => {
    const loader = global.document && global.document.getElementById('ptPageLoader');
    if (!loader) return;
    const tEl = loader.querySelector('.pt-loader-title');
    const sEl = loader.querySelector('.pt-loader-sub');
    if (tEl) tEl.textContent = title;
    if (sEl) sEl.textContent = subtitle;
    loader.classList.add('is-visible');
    setSyncingState(true);
  };

  const hidePageLoader = () => {
    const loader = global.document && global.document.getElementById('ptPageLoader');
    if (loader) loader.classList.remove('is-visible');
    if (pendingRequests === 0) setSyncingState(false);
  };

  // Hook window.fetch gently so every API request drives the subtle gear sync animation
  if (typeof global.fetch === 'function' && !global.__ptFetchWrapped) {
    global.__ptFetchWrapped = true;
    const nativeFetch = global.fetch.bind(global);
    global.fetch = function (input, init) {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      const isApi = /(?:^|\/)api\//.test(url);
      if (!isApi) return nativeFetch(input, init);
      beginRequest();
      return nativeFetch(input, init).finally(endRequest);
    };
  }

  // ──────────────────────────────────────────────────
  // Mount Global Gear Overlay, Progress Bar & Status Pill (Every Page)
  // ──────────────────────────────────────────────────
  const mountGearSystem = (isStandalone) => {
    const doc = global.document;
    if (!doc || !doc.body) return;

    if (!doc.getElementById('ptTopProgress')) {
      const bar = doc.createElement('div');
      bar.id = 'ptTopProgress';
      bar.setAttribute('aria-hidden', 'true');
      doc.body.appendChild(bar);
    }

    if (!doc.getElementById('ptPageLoader')) {
      const loader = doc.createElement('div');
      loader.id = 'ptPageLoader';
      loader.setAttribute('role', 'status');
      loader.setAttribute('aria-live', 'polite');
      loader.innerHTML = `
        <div class="pt-loader-card pt-gear-active">
          <div style="color:var(--pt-accent);flex-shrink:0;">${createDualGearSvg(36)}</div>
          <div class="pt-loader-text">
            <span class="pt-loader-title">Loading workspace</span>
            <span class="pt-loader-sub">Synchronizing project data…</span>
          </div>
        </div>
      `;
      doc.body.appendChild(loader);
    }

    if (!doc.getElementById('ptGearStatusPill')) {
      const pill = doc.createElement('div');
      pill.id = 'ptGearStatusPill';
      pill.setAttribute('aria-hidden', 'true');
      pill.innerHTML = `
        <span style="color:var(--pt-accent);display:inline-flex;">${createDualGearSvg(20)}</span>
        <span id="ptGearStatusText">Ready</span>
      `;
      doc.body.appendChild(pill);
    }

    if (isStandalone && !doc.querySelector('.pt-gear-watermark')) {
      const wm = doc.createElement('div');
      wm.className = 'pt-gear-watermark';
      wm.setAttribute('aria-hidden', 'true');
      wm.innerHTML = createDualGearSvg(320);
      doc.body.appendChild(wm);
    }

    // Subtle page transition on internal navigation links
    if (!doc.__ptNavWired) {
      doc.__ptNavWired = true;
      doc.addEventListener('click', (event) => {
        const anchor = event.target.closest('a[href]');
        if (!anchor) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        if (anchor.target && anchor.target !== '_self') return;
        const href = anchor.getAttribute('href') || '';
        if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('javascript:') || /^https?:\/\//i.test(href)) return;
        if (anchor.hasAttribute('download')) return;

        showPageLoader('Switching view', 'Loading destination page…');
        clearTimeout(pageLoaderTimer);
        pageLoaderTimer = setTimeout(hidePageLoader, 2400);
      });

      // Ensure bfcache restores cleanly without stuck loader
      global.addEventListener('pageshow', () => {
        clearTimeout(pageLoaderTimer);
        hidePageLoader();
      });
    }
  };

  // ──────────────────────────────────────────────────
  // Mount Persistent Collapsible Sidebar (Authenticated Pages)
  // ──────────────────────────────────────────────────
  const buildDisciplineLinks = (currentFile, currentSearch) => {
    const PD = global.ProjectData;
    const builtins = [
      { key: 'electrical', label: 'Electrical', href: 'e_manage_subitems.html', color: '#fbbf24' },
      { key: 'architectural', label: 'Architectural', href: 'a_manage_subitems.html', color: '#a78bfa' },
      { key: 'mechanical', label: 'Mechanical', href: 'm_manage_subitems.html', color: '#34d399' },
      { key: 'plumbing', label: 'Plumbing', href: 'p_manage_subitems.html', color: '#38bdf8' },
      { key: 'electronics', label: 'Electronics', href: 'el_manage_subitems.html', color: '#fb7185' },
      { key: 'general', label: 'General', href: 'g_manage_subitems.html', color: '#fb923c' },
      { key: 'others', label: 'Others', href: 'o_manage_subitems.html', color: '#2dd4bf' },
    ];

    const customList = (PD && typeof PD.listCustomSections === 'function')
      ? PD.listCustomSections().map((sec) => {
          const colorObj = PD.getSectionColor ? PD.getSectionColor(sec.key) : { light: '#38bdf8' };
          return {
            key: sec.key,
            label: sec.title || sec.key,
            href: `c_manage_subitems.html?key=${encodeURIComponent(sec.key)}`,
            color: colorObj.light || colorObj.solid || '#38bdf8',
          };
        })
      : [];

    return [...builtins, ...customList].map((item) => {
      const isCustomMatch = currentFile === 'c_manage_subitems.html' && currentSearch.includes(`key=${encodeURIComponent(item.key)}`);
      const active = item.href.toLowerCase() === currentFile || isCustomMatch;
      return `
        <a class="pt-sb-link ${active ? 'is-active' : ''}" href="${item.href}" data-tooltip="${escapeHtml(item.label)}">
          <span class="pt-sb-dot" style="background:${item.color};box-shadow:0 0 8px ${item.color}66;"></span>
          <span class="pt-sb-link-label">${escapeHtml(item.label)}</span>
        </a>
      `;
    }).join('');
  };

  const mountSidebar = () => {
    const doc = global.document;
    const PD = global.ProjectData;
    if (!doc || !doc.body || !PD || !PD.isAuthenticated || !PD.isAuthenticated()) return;

    const currentFile = getCurrentPageFile();
    if (STANDALONE_PAGES.includes(currentFile)) return;
    if (doc.getElementById('ptSidebar')) return;

    const currentSearch = (global.location && global.location.search) || '';
    const user = PD.getCurrentUser ? PD.getCurrentUser() : { username: 'user', fullName: 'User', role: 'regular' };
    const isAdmin = PD.isAdmin ? PD.isAdmin() : false;
    const displayName = user.fullName || user.username || 'User';
    const username = user.username || 'user';
    const initials = getInitials(displayName);

    const isActive = (file) => currentFile === file.toLowerCase();
    const isOnDisciplinePage = currentFile.endsWith('_manage_subitems.html');

    // Restore collapse preferences
    let isCollapsed = false;
    let isDisciplinesCollapsed = !isOnDisciplinePage;
    try {
      isCollapsed = global.localStorage.getItem(SIDEBAR_COLLAPSE_KEY) === '1';
      const savedDisc = global.localStorage.getItem(DISCIPLINES_COLLAPSE_KEY);
      if (savedDisc !== null && !isOnDisciplinePage) {
        isDisciplinesCollapsed = savedDisc === '1';
      }
    } catch (_) {}

    doc.body.classList.add('pt-has-sidebar');
    if (isCollapsed) doc.body.classList.add('pt-sidebar-collapsed');

    // Mobile Bar
    const mobileBar = doc.createElement('div');
    mobileBar.id = 'ptMobileBar';
    mobileBar.className = 'no-print';
    const cleanTitle = (doc.title || 'Project Tracker').split('—')[0].trim();
    mobileBar.innerHTML = `
      <div class="pt-mb-left">
        <button type="button" class="pt-mb-menu-btn" id="ptMobileMenuBtn" aria-label="Open navigation menu" aria-expanded="false">
          ${ICONS.menu}
        </button>
        <span style="color:var(--pt-accent);display:inline-flex;">${createDualGearSvg(24)}</span>
        <span class="pt-mb-title">${escapeHtml(cleanTitle)}</span>
      </div>
      <div class="pt-mb-right">
        <span class="pt-sb-role-pill ${isAdmin ? 'is-admin' : 'is-user'}">${isAdmin ? 'Admin' : 'User'}</span>
        <div class="pt-sb-avatar" style="width:32px;height:32px;font-size:0.74rem;" title="${escapeHtml(displayName)}">${escapeHtml(initials)}</div>
      </div>
    `;

    // Backdrop
    const backdrop = doc.createElement('div');
    backdrop.id = 'ptSidebarBackdrop';
    backdrop.className = 'no-print';

    // Persistent Sidebar
    const sidebar = doc.createElement('aside');
    sidebar.id = 'ptSidebar';
    sidebar.className = 'no-print';
    sidebar.setAttribute('aria-label', 'Primary sidebar navigation');
    sidebar.innerHTML = `
      <div class="pt-sb-header">
        <a class="pt-sb-brand" href="${isAdmin ? 'admin_dashboard.html' : 'user_index.html'}">
          <div class="pt-sb-logo-wrap" style="color:var(--pt-accent);">
            ${createDualGearSvg(24)}
          </div>
          <div class="pt-sb-brand-text">
            <span class="pt-sb-brand-name">Project Tracker</span>
            <span class="pt-sb-brand-sub">Workspace v1.0.2</span>
          </div>
        </a>
        <button type="button" class="pt-sb-collapse-btn" id="ptSidebarCollapseBtn" title="Toggle sidebar" aria-label="Collapse or expand sidebar">
          ${ICONS.chevronLeft}
        </button>
      </div>

      <nav class="pt-sb-scroll">
        <div class="pt-sb-group">
          <div class="pt-sb-group-label">Workspace</div>
          <a class="pt-sb-link ${isActive('user_index.html') ? 'is-active' : ''}" href="user_index.html" data-tooltip="Dashboard">
            ${ICONS.dashboard}
            <span class="pt-sb-link-label">Dashboard</span>
          </a>
          <a class="pt-sb-link ${isActive('index.html') ? 'is-active' : ''}" href="index.html" id="ptNavPublicOverview" data-tooltip="Public Overview">
            ${ICONS.globe}
            <span class="pt-sb-link-label">Public Overview</span>
          </a>
          <a class="pt-sb-link ${isActive('completed_project.html') ? 'is-active' : ''}" href="completed_project.html" data-tooltip="Completed Projects">
            ${ICONS.checkCircle}
            <span class="pt-sb-link-label">Completed Projects</span>
          </a>
          <a class="pt-sb-link ${isActive('user_update_logs.html') ? 'is-active' : ''}" href="user_update_logs.html" data-tooltip="Activity Logs">
            ${ICONS.activity}
            <span class="pt-sb-link-label">Activity Logs</span>
          </a>
        </div>

        <div class="pt-sb-group">
          <div class="pt-sb-group-label">Planning &amp; Tools</div>
          <a class="pt-sb-link ${isActive('gantt_chart_creator.html') ? 'is-active' : ''}" href="gantt_chart_creator.html" data-tooltip="Gantt Studio">
            ${ICONS.gantt}
            <span class="pt-sb-link-label">Gantt Studio</span>
          </a>
          <a class="pt-sb-link ${isActive('gantt_chart.html') ? 'is-active' : ''}" href="gantt_chart.html" data-tooltip="Timeline Viewer">
            ${ICONS.timeline}
            <span class="pt-sb-link-label">Timeline Viewer</span>
          </a>
          <a class="pt-sb-link ${isActive('custom_sections.html') ? 'is-active' : ''}" href="custom_sections.html" data-tooltip="Custom Sections">
            ${ICONS.layers}
            <span class="pt-sb-link-label">Custom Sections</span>
          </a>
          <a class="pt-sb-link ${isActive('delete_project.html') ? 'is-active' : ''}" href="delete_project.html" data-tooltip="Manage Projects">
            ${ICONS.folderEdit}
            <span class="pt-sb-link-label">Manage Projects</span>
          </a>
        </div>

        <div class="pt-sb-group ${isDisciplinesCollapsed ? 'is-collapsed' : ''}" id="ptDisciplinesGroup">
          <button type="button" class="pt-sb-group-toggle" id="ptDisciplinesToggle" aria-expanded="${!isDisciplinesCollapsed}">
            <span>Disciplines</span>
            ${ICONS.chevronDown}
          </button>
          <div class="pt-sb-sublist" id="ptDisciplinesList">
            ${buildDisciplineLinks(currentFile, currentSearch)}
          </div>
        </div>

        ${isAdmin ? `
        <div class="pt-sb-group">
          <div class="pt-sb-group-label">Administration</div>
          <a class="pt-sb-link ${isActive('admin_dashboard.html') ? 'is-active' : ''}" href="admin_dashboard.html" data-tooltip="Admin Console">
            ${ICONS.shield}
            <span class="pt-sb-link-label">Admin Console</span>
          </a>
        </div>
        ` : ''}

        <div class="pt-sb-group">
          <div class="pt-sb-group-label">Support</div>
          <a class="pt-sb-link ${isActive('user_manual.html') ? 'is-active' : ''}" href="user_manual.html" data-tooltip="Help & User Manual">
            ${ICONS.helpCircle}
            <span class="pt-sb-link-label">Help &amp; Manual</span>
          </a>
        </div>
      </nav>

      <div class="pt-sb-footer">
        <div class="pt-sb-sync-row" title="Live sync status">
          <span style="color:var(--pt-accent);display:inline-flex;flex-shrink:0;">${createDualGearSvg(18)}</span>
          <span class="pt-sb-sync-text" id="ptSbSyncText">System operational</span>
        </div>

        <div class="pt-sb-user">
          <div class="pt-sb-avatar" aria-hidden="true">${escapeHtml(initials)}</div>
          <div class="pt-sb-user-meta">
            <div class="pt-sb-user-name" title="${escapeHtml(displayName)}">${escapeHtml(displayName)}</div>
            <div class="pt-sb-user-sub">
              <span>@${escapeHtml(username)}</span>
              <span class="pt-sb-role-pill ${isAdmin ? 'is-admin' : 'is-user'}">${isAdmin ? 'Admin' : 'User'}</span>
            </div>
          </div>
        </div>

        <div class="pt-sb-footer-actions">
          <button type="button" class="pt-sb-action-btn" id="ptSbChangePwdBtn" title="Change password">
            ${ICONS.key}
            <span>Password</span>
          </button>
          <button type="button" class="pt-sb-action-btn is-danger" id="ptSbLogoutBtn" title="Sign out">
            ${ICONS.logout}
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    `;

    doc.body.insertBefore(backdrop, doc.body.firstChild);
    doc.body.insertBefore(mobileBar, doc.body.firstChild);
    doc.body.insertBefore(sidebar, doc.body.firstChild);

    // Wire desktop collapse toggle
    const collapseBtn = doc.getElementById('ptSidebarCollapseBtn');
    if (collapseBtn) {
      collapseBtn.addEventListener('click', () => {
        const next = !doc.body.classList.contains('pt-sidebar-collapsed');
        doc.body.classList.toggle('pt-sidebar-collapsed', next);
        try { global.localStorage.setItem(SIDEBAR_COLLAPSE_KEY, next ? '1' : '0'); } catch (_) {}
      });
    }

    // Wire disciplines accordion
    const discToggle = doc.getElementById('ptDisciplinesToggle');
    const discGroup = doc.getElementById('ptDisciplinesGroup');
    if (discToggle && discGroup) {
      discToggle.addEventListener('click', () => {
        const collapsed = discGroup.classList.toggle('is-collapsed');
        discToggle.setAttribute('aria-expanded', String(!collapsed));
        try { global.localStorage.setItem(DISCIPLINES_COLLAPSE_KEY, collapsed ? '1' : '0'); } catch (_) {}
      });
    }

    // Wire mobile drawer
    const mobileMenuBtn = doc.getElementById('ptMobileMenuBtn');
    const setMobileNav = (open) => {
      doc.body.classList.toggle('pt-mobile-nav-open', open);
      backdrop.classList.toggle('is-visible', open);
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', String(open));
    };

    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        setMobileNav(!doc.body.classList.contains('pt-mobile-nav-open'));
      });
    }
    backdrop.addEventListener('click', () => setMobileNav(false));
    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && doc.body.classList.contains('pt-mobile-nav-open')) {
        setMobileNav(false);
      }
    });

    // Wire account actions
    const pwdBtn = doc.getElementById('ptSbChangePwdBtn');
    if (pwdBtn) {
      pwdBtn.addEventListener('click', () => {
        setMobileNav(false);
        if (PD.openChangePasswordModal) PD.openChangePasswordModal();
      });
    }
    const logoutBtn = doc.getElementById('ptSbLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        showPageLoader('Signing out', 'Ending your session…');
        if (PD.logout) PD.logout();
        setTimeout(() => { global.location.replace('login.html'); }, 120);
      });
    }

    // Hide Public Overview link if homepage is disabled (unless admin)
    if (!isAdmin) {
      fetch('api/settings/homepage', { cache: 'no-store' })
        .then((r) => r.json())
        .then((data) => {
          const link = doc.getElementById('ptNavPublicOverview');
          if (link && data && data.visible === false) link.hidden = true;
        })
        .catch(() => {});
    }

    // Hide the standalone floating gear pill when sidebar is visible on desktop
    // (the sidebar footer already displays the live rotating gear status row)
    const syncPillVisibility = () => {
      const pill = doc.getElementById('ptGearStatusPill');
      if (!pill) return;
      pill.style.display = global.innerWidth > 1024 ? 'none' : 'inline-flex';
    };
    syncPillVisibility();
    global.addEventListener('resize', syncPillVisibility);

    // Refresh custom discipline links after custom sections load
    if (PD.loadCustomSections) {
      setTimeout(() => {
        const listEl = doc.getElementById('ptDisciplinesList');
        if (listEl) listEl.innerHTML = buildDisciplineLinks(currentFile, currentSearch);
      }, 650);
    }
  };

  // ──────────────────────────────────────────────────
  // Initialization
  // ──────────────────────────────────────────────────
  const initShell = () => {
    const currentFile = getCurrentPageFile();
    const isStandalone = STANDALONE_PAGES.includes(currentFile);
    mountGearSystem(isStandalone);
    mountSidebar();
  };

  global.ProjectTrackerUI = {
    createDualGearSvg,
    showPageLoader,
    hidePageLoader,
    beginRequest,
    endRequest,
    mountSidebar,
  };

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', initShell);
    } else {
      initShell();
    }
  }
})(window);
