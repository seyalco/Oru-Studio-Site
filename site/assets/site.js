// Oru Studio Site — Theme Sync (with Oru Viewer postMessage), Copy Buttons & Interactive Tabs.
(() => {
  const THEME_KEY = 'oru-site-theme';
  const applyTheme = (theme) => {
    const t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch {}
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.textContent = t === 'dark' ? '☀️' : '🌙';
      btn.title = t === 'dark' ? 'Switch to Warm Paper Light' : 'Switch to Dark Theme';
    });
  };

  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  } catch {}
  applyTheme(savedTheme);

  // Sync automatically when opened inside Oru Studio's Built-in .oru Book Viewer!
  window.addEventListener('message', (ev) => {
    if (ev.data && ev.data.type === 'oru:theme' && (ev.data.theme === 'dark' || ev.data.theme === 'light')) {
      applyTheme(ev.data.theme);
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'dark';
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    });

    // 1-click Copy buttons on AI prompts and code blocks
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sel = btn.getAttribute('data-copy-target');
        const target = sel ? document.querySelector(sel) : null;
        if (!target) return;
        const text = target.textContent || '';
        try {
          await navigator.clipboard.writeText(text);
          const old = btn.textContent;
          btn.textContent = btn.dataset.copiedLabel || '✓ Copied';
          setTimeout(() => { btn.textContent = old; }, 1600);
        } catch {
          btn.textContent = 'Copy manually';
        }
      });
    });

    // Interactive feature/guide tabs
    document.querySelectorAll('[data-tabs]').forEach((root) => {
      const btns = Array.from(root.querySelectorAll('.tab-btn'));
      const panels = Array.from(root.querySelectorAll('.tab-panel'));
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-tab');
          btns.forEach((b) => b.classList.toggle('active', b === btn));
          panels.forEach((p) => { p.hidden = p.getAttribute('data-panel') !== id; });
        });
      });
    });
  });
})();
