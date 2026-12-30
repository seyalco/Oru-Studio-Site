// Oru Studio Documentation Handbook — Left Sidebar TOC, Chapter Routing, Filter, FAQ Search & Screenshot Lightbox.
(() => {
  document.documentElement.classList.add('docs-js');

  document.addEventListener('DOMContentLoaded', () => {
    const chapters = Array.from(document.querySelectorAll('.doc-chapter[data-chapter]'));
    const navLinks = Array.from(document.querySelectorAll('.docs-nav-link[data-chapter-link]'));
    const sidebar = document.getElementById('docsSidebar');
    const mobileToggle = document.getElementById('docsMobileToggle');
    const mobileCurrentLabel = document.getElementById('docsMobileCurrent');
    const sidebarSearch = document.getElementById('docsSidebarSearch');
    const sidebarEmpty = document.getElementById('docsSidebarEmpty');
    const navGroups = Array.from(document.querySelectorAll('.docs-nav-group'));

    if (!chapters.length) return;
    const chapterIds = chapters.map((c) => c.id);

    const activateChapter = (id, { scrollTop = true, updateHash = true } = {}) => {
      const targetId = chapterIds.includes(id) ? id : chapterIds[0];
      chapters.forEach((sec) => sec.classList.toggle('active', sec.id === targetId));
      let activeTitle = '';
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute('data-chapter-link') === targetId;
        link.classList.toggle('active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'page');
          activeTitle = link.textContent.trim();
        } else {
          link.removeAttribute('aria-current');
        }
      });
      if (mobileCurrentLabel && activeTitle) {
        mobileCurrentLabel.textContent = activeTitle;
      }
      if (updateHash && window.location.hash !== `#${targetId}`) {
        try { history.replaceState(null, '', `#${targetId}`); } catch {}
      }
      if (sidebar) sidebar.classList.remove('open');
      if (scrollTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    // Wire sidebar links and inline cross-chapter links
    document.querySelectorAll('[data-chapter-link]').forEach((el) => {
      el.addEventListener('click', (ev) => {
        const id = el.getAttribute('data-chapter-link');
        if (!id || !chapterIds.includes(id)) return;
        ev.preventDefault();
        activateChapter(id, { scrollTop: true, updateHash: true });
      });
    });

    // Mobile drawer toggle
    if (mobileToggle && sidebar) {
      mobileToggle.addEventListener('click', () => {
        const open = sidebar.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    // Sidebar filter search (matches TOC labels AND chapter text)
    if (sidebarSearch) {
      const chapterTextMap = new Map(
        chapters.map((c) => [c.id, (c.textContent || '').toLowerCase()])
      );
      sidebarSearch.addEventListener('input', () => {
        const q = sidebarSearch.value.trim().toLowerCase();
        let visibleCount = 0;
        navGroups.forEach((group) => {
          let groupVisible = 0;
          group.querySelectorAll('.docs-nav-link').forEach((link) => {
            const cid = link.getAttribute('data-chapter-link') || '';
            const hay = `${link.textContent.toLowerCase()} ${chapterTextMap.get(cid) || ''}`;
            const match = !q || hay.includes(q);
            link.parentElement.hidden = !match;
            if (match) { groupVisible++; visibleCount++; }
          });
          group.hidden = groupVisible === 0;
        });
        if (sidebarEmpty) sidebarEmpty.hidden = visibleCount > 0;
      });
    }

    // Live FAQ search inside #faq chapter
    const faqInput = document.getElementById('faqSearchInput');
    const faqItems = Array.from(document.querySelectorAll('#faq details.faq-item'));
    const faqEmpty = document.getElementById('faqEmptyMsg');
    if (faqInput && faqItems.length) {
      faqInput.addEventListener('input', () => {
        const q = faqInput.value.trim().toLowerCase();
        let shown = 0;
        faqItems.forEach((item) => {
          const match = !q || (item.textContent || '').toLowerCase().includes(q);
          item.hidden = !match;
          if (match) {
            shown++;
            if (q) item.open = true;
          }
        });
        if (faqEmpty) faqEmpty.hidden = shown > 0;
      });
    }

    // Click-to-zoom screenshot lightbox
    const lightbox = document.getElementById('docLightbox');
    const lightboxImg = document.getElementById('docLightboxImg');
    const lightboxCap = document.getElementById('docLightboxCap');
    const lightboxClose = document.getElementById('docLightboxClose');
    const closeLightbox = () => {
      if (lightbox) lightbox.hidden = true;
    };
    if (lightbox && lightboxImg) {
      document.querySelectorAll('.doc-figure img').forEach((img) => {
        img.addEventListener('click', () => {
          lightboxImg.src = img.currentSrc || img.src;
          lightboxImg.alt = img.alt || '';
          const figcap = img.closest('figure')?.querySelector('figcaption');
          if (lightboxCap) lightboxCap.textContent = figcap ? figcap.textContent : img.alt || '';
          lightbox.hidden = false;
        });
      });
      lightbox.addEventListener('click', (ev) => {
        if (ev.target === lightbox) closeLightbox();
      });
      lightboxClose?.addEventListener('click', closeLightbox);
      document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape' && !lightbox.hidden) closeLightbox();
      });
    }

    // Initial route from URL hash
    const initial = (window.location.hash || '').replace(/^#/, '');
    activateChapter(initial || chapterIds[0], { scrollTop: false, updateHash: false });
    window.addEventListener('hashchange', () => {
      const h = (window.location.hash || '').replace(/^#/, '');
      if (h && chapterIds.includes(h)) {
        activateChapter(h, { scrollTop: true, updateHash: false });
      }
    });
  });
})();
