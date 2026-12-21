(() => {
  'use strict';

  const settings = window.legacyPreferences;
  if (!settings || document.getElementById('legacy-prefs')) return;

  const ui = {
    heading: 'Preferencia de Visualizacion',
    mode: 'Apariencia',
    light: 'Claro',
    dark: 'Oscuro',
    close: 'Cerrar',
  };

  const paths = {
    display: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 4h4v6H7zM13 14h4v6h-4z',
    close: 'M6 6l12 12M6 18L18 6',
    light: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
    dark: 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
  };

  function add(tag, host, className) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    host.append(element);
    return element;
  }

  function icon(parent, name) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');

    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', paths[name]);

    svg.append(path);
    parent.append(svg);
  }

  const trigger = add('button', document.body, 'legacy-trigger');
  trigger.translate = false;
  trigger.type = 'button';
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-controls', 'legacy-prefs');
  trigger.title = ui.heading;
  trigger.setAttribute('aria-label', ui.heading);
  icon(trigger, 'display');

  const panel = add('section', document.body);
  panel.id = 'legacy-prefs';
  panel.translate = false;
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'legacy-prefs-name');

  const title = add('div', panel, 'lp-head');
  const heading = add('span', title);
  heading.id = 'legacy-prefs-name';
  heading.textContent = ui.heading;

  const close = add('button', title);
  close.type = 'button';
  close.setAttribute('aria-label', ui.close);
  icon(close, 'close');

  const group = add('fieldset', panel);
  const legend = add('legend', group);
  legend.textContent = ui.mode;

  const choices = add('div', group, 'lp-options');
  const controls = [];

  for (const value of ['light', 'dark']) {
    const label = add('label', choices);
    const input = add('input', label);

    input.name = 'legacy-mode';
    input.type = 'radio';
    input.value = value;

    icon(label, value);

    const caption = add('span', label);
    caption.textContent = ui[value];

    controls.push({ value, input });

    input.addEventListener('change', () => {
      if (!input.checked) return;
      settings.setMode(value);
    });
  }

  function render() {
    for (const { value, input } of controls) {
      input.checked = value === settings.mode;
    }
  }

  function toggle(open, restore = true) {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));

    if (open) {
      panel.querySelector('input:checked')?.focus({ preventScroll: true });
    } else if (restore) {
      trigger.focus({ preventScroll: true });
    }
  }

  trigger.addEventListener('click', () => toggle(panel.hidden));
  close.addEventListener('click', () => toggle(false));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      toggle(false);
    }
  });

  function dismiss(event) {
    if (
      !panel.hidden &&
      !panel.contains(event.target) &&
      !trigger.contains(event.target)
    ) {
      toggle(false, false);
    }
  }

  document.addEventListener('pointerdown', dismiss, true);
  document.addEventListener('focusin', dismiss);

  window.addEventListener('legacychange', render);
  render();
})();

// Load the native dashboard tools only when a view or saved layout needs them.
(() => {
  const script = document.currentScript;
  const home = new URL('../index.html', script.src);

  if (![home.pathname, home.pathname.replace(/index[.]html$/, '')].includes(location.pathname)) return;

  let saved = false;

  try {
    saved = Boolean(localStorage.getItem('kiaalap-tools-v1:dashboard'));
  } catch {
    /* Optional local preference. */
  }

  if (!saved && !new URLSearchParams(location.search).has('tool')) return;

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('tools/tools.css', script.src).href;
  document.head.append(css);

  const extensions = document.createElement('link');
  extensions.rel = 'stylesheet';
  extensions.href = new URL('tools/extensions.css', script.src).href;
  document.head.append(extensions);

  const moduleUrl = new URL('tools/main.js', script.src).href;
  const start = () => import(moduleUrl).then(tools => tools.start());

  document.addEventListener('DOMContentLoaded', start, { once: true });
})();

// Load search on demand and hydrate only the message and calendar hosts on this page.
(() => {
  const script = document.currentScript;
  const home = new URL('../index.html', script.src).href;
  const moduleUrl = name => new URL('tools/' + name, script.src).href;
  const hosts = '[data-flow-message],[data-flow-agenda],[data-flow-board]';

  let style;

  function styles() {
    if (style) return style;

    const href = moduleUrl('tools.css');

    if ([...document.styleSheets].some(sheet => sheet.href === href)) {
      return Promise.resolve();
    }

    style = new Promise(resolve => {
      const link = [...document.querySelectorAll('link[rel=stylesheet]')]
        .find(item => item.href === href) || document.createElement('link');

      link.addEventListener('load', resolve, { once: true });
      link.addEventListener('error', resolve, { once: true });

      if (!link.isConnected) {
        link.rel = 'stylesheet';
        link.href = href;
        document.head.append(link);
      }
    });

    return style;
  }

  async function open(query = '') {
    const [finder] = await Promise.all([
      import(moduleUrl('finder.js')),
      styles()
    ]);

    finder.openFinder(String(query));
  }

  window.dashboardFlows = Object.freeze({ home, open });

  const entry = new URL(location.href);

  if (entry.searchParams.get('finder') === '1') {
    entry.searchParams.delete('finder');
    history.replaceState(history.state, '', entry);

    window.addEventListener('load', () => open(), { once: true });
  }

  window.addEventListener('keydown', event => {
    if (
      event.isComposing ||
      event.repeat ||
      event.defaultPrevented ||
      event.altKey ||
      event.shiftKey
    ) return;

    const shortcut =
      (event.metaKey || event.ctrlKey) &&
      event.key.toLowerCase() === 'k';

    const slash =
      event.key === '/' &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.target.closest?.('input,textarea,select,[contenteditable],[role=textbox]');

    if (!shortcut && !slash) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    if (!document.querySelector('dialog[open]')) open();
  }, true);

  const panel = document.getElementById('legacy-prefs');

  if (panel) {
    const search = document.createElement('button');
    search.type = 'button';
    search.className = 'lp-search';
    search.setAttribute('aria-keyshortcuts', 'Control+k Meta+k');

    const label = () => {
      search.textContent = 'Search records and pins';
    };

    search.addEventListener('click', () => {
      if (!panel.hidden) {
        document.querySelector('.legacy-trigger')?.click();
      }

      open();
    });

    label();
    window.addEventListener('legacychange', label);

    // No se agrega el botón de búsqueda al panel de preferencias.

    const notifications = document.createElement('button');
    notifications.type = 'button';
    notifications.className = 'lp-notifications';

    const trigger = document.querySelector('.legacy-trigger');
    const badge = document.createElement('span');

    badge.className = 'lp-unread';
    badge.setAttribute('aria-hidden', 'true');

    trigger.append(badge);

    const activityKey = 'kiaalap-desk-activity-v1';

    function caption() {
      const title = 'Activity notifications';
      let count = 0;

      try {
        const items = JSON.parse(localStorage.getItem(activityKey));

        if (Array.isArray(items)) {
          count = items.slice(0, 40).filter(item => item?.read === false).length;
        }
      } catch {
        /* No badge if browser storage is unavailable. */
      }

      const number = count.toLocaleString();

      badge.hidden = !count;
      badge.textContent = count ? number : '';

      notifications.textContent = count
        ? `${title} (${number})`
        : title;

      if (count) {
        trigger.setAttribute('aria-description', notifications.textContent);
      } else {
        trigger.removeAttribute('aria-description');
      }
    }

    window.addEventListener('dashboardactivity', caption);

    window.addEventListener('storage', event => {
      if (!event.key || event.key === activityKey) caption();
    });

    window.addEventListener('pageshow', caption);

    notifications.addEventListener('click', async () => {
      if (!panel.hidden) {
        document.querySelector('.legacy-trigger')?.click();
      }

      const [module] = await Promise.all([
        import(moduleUrl('notifications.js')),
        styles()
      ]);

      module.openNotifications();
    });

    caption();
    window.addEventListener('legacychange', caption);

    // No se agrega el botón de notificaciones al panel de preferencias.
  }

  let pending = false;

  function hydrate() {
    if (pending) return;

    pending = true;

    queueMicrotask(async () => {
      try {
        const [flows] = await Promise.all([
          import(moduleUrl('flows.js')),
          styles()
        ]);

        flows.mount();
      } finally {
        pending = false;
      }
    });
  }

  if (document.querySelector(hosts)) hydrate();

  new MutationObserver(records => {
    for (const change of records) {
      if (
        change.type === 'attributes' ||
        [...change.addedNodes].some(node =>
          node.nodeType === 1 &&
          (node.matches(hosts) || node.querySelector(hosts))
        )
      ) {
        hydrate();
        break;
      }
    }
  }).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['data-flow-message']
  });
})();
