// Load before the first paint. Tools share the dashboard’s native settings.
(() => {
  'use strict';

  if (window.legacyPreferences) return;

  const root = document.documentElement;
  const prefix = 'kiaalap-desk-';
  const modes = ['light', 'dark'];

  let mode;
  let theme;

  function read(name) {
    try {
      return localStorage.getItem(prefix + name);
    } catch {
      return null;
    }
  }

  function write(name, value) {
    try {
      if (value === null) {
        localStorage.removeItem(prefix + name);
      } else {
        localStorage.setItem(prefix + name, value);
      }
      return true;
    } catch {
      return false;
    }
  }

  function sync() {
    const urlMode = new URLSearchParams(location.search).get('mode');
    const savedMode = modes.includes(urlMode) ? urlMode : read('theme');

    mode = modes.includes(savedMode) ? savedMode : 'dark';
    apply();
  }

  function apply() {
    theme = mode;

    root.lang = 'en';
    root.dir = 'ltr';

    root.dataset.legacyTheme = theme;
    root.dataset.legacyMode = mode;
    root.dataset.bsTheme = theme;

    window.dispatchEvent(
      new CustomEvent('legacychange', {
        detail: {
          lang: 'en',
          mode,
          theme,
          preview: false,
        },
      })
    );
  }

  window.legacyPreferences = Object.freeze({
    get mode() {
      return mode;
    },

    get theme() {
      return theme;
    },

    setMode(value) {
      if (!modes.includes(value)) return false;

      const url = new URL(location.href);
      url.searchParams.delete('mode');

      try {
        history.replaceState(history.state, '', url.href);
      } catch {
        // Ignore navigation errors.
      }

      const saved = write('theme', value);

      if (mode !== value) {
        mode = value;
        apply();
      }

      return saved;
    },
  });

  sync();

  window.addEventListener('storage', event => {
    if (!event.key || event.key === prefix + 'theme') {
      sync();
    }
  });

  window.addEventListener('pageshow', event => {
    if (event.persisted) sync();
  });
})();
