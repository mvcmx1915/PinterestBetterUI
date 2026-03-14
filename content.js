(function () {

    const PATHS = ['_pins', '_boards', '_collages'];
    const isTarget = () => PATHS.some(p => location.pathname.includes(p));

    if (!document.getElementById('pch-styles')) {
      const s = document.createElement('style');
      s.id = 'pch-styles';
      s.textContent = `
        .pch-compact {
          display: flex !important;
          flex-direction: row !important;
          align-items: center !important;
          gap: 10px !important;
          height: 52px !important;
          min-height: unset !important;
          padding: 0 16px !important;
          box-sizing: border-box !important;
          overflow: visible !important;
          white-space: nowrap !important;
        }
        .pch-compact > * {
          display: flex !important;
          flex-direction: row !important;
          align-items: center !important;
          gap: 8px !important;
          height: 100% !important;
          flex-shrink: 0 !important;
        }
        .pch-compact [role="tab"] {
          height: 36px !important;
          min-height: 36px !important;
          padding: 0 16px !important;
          font-size: 14px !important;
          border-radius: 20px !important;
          display: flex !important;
          align-items: center !important;
          white-space: nowrap !important;
          flex-shrink: 0 !important;
        }
        .pch-compact .oRZ5_s {
          height: 36px !important;
          min-height: 36px !important;
          padding: 0 12px !important;
          font-size: 13px !important;
          display: flex !important;
          align-items: center !important;
          flex-shrink: 0 !important;
        }
        .pch-compact .pch-create {
          margin-left: auto !important;
          height: 36px !important;
          padding: 0 16px !important;
          font-size: 14px !important;
          display: flex !important;
          align-items: center !important;
          flex-shrink: 0 !important;
          border-radius: 20px !important;
        }
        #pch-btn {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 99999;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          background: #e60023;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          display: none;
          align-items: center;
          justify-content: center;
          padding: 0;
          transition: background 0.15s, transform 0.15s;
        }
        #pch-btn:hover { background: #c0001e; transform: scale(1.08); }
        #pch-btn svg { display: block; }
      `;
      document.head.appendChild(s);
    }

    const SVG_UP   = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`;
    const SVG_DOWN = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

    let btn = document.getElementById('pch-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'pch-btn';
      btn.innerHTML = SVG_UP;
      document.body.appendChild(btn);
    }

    let compact = true;

    const getPanel = () => document.querySelector('.KvKvqR');

    const applyCompact = () => {
      const panel = getPanel();
      if (!panel) return;
      compact = true;
      btn.innerHTML = SVG_UP;

      panel.classList.add('pch-compact');

      const title = Array.from(panel.querySelectorAll('div,h1,h2')).find(
        el => el.children.length === 0 &&
              (el.textContent.includes('сохран') || el.textContent.includes('Saved'))
      );
      if (title) title.style.setProperty('display', 'none', 'important');

      const hide = panel.querySelector('.ADXRXN, .DwbjAm, ._yHzFs, .dSlwuX');
      if (hide) hide.style.setProperty('display', 'none', 'important');

      const createBtn = Array.from(panel.querySelectorAll('button,a')).find(
        el => /^(Создать|Create)/.test(el.textContent.trim())
      );
      if (createBtn) createBtn.classList.add('pch-create');
    };

    const applyOriginal = () => {
      const panel = getPanel();
      if (!panel) return;
      compact = false;
      btn.innerHTML = SVG_DOWN;

      panel.classList.remove('pch-compact');

      panel.querySelectorAll('[style]').forEach(el => el.style.removeProperty('display'));

      const createBtn = Array.from(panel.querySelectorAll('button,a')).find(
        el => /^(Создать|Create)/.test(el.textContent.trim())
      );
      if (createBtn) createBtn.classList.remove('pch-create');
    };

    btn.onclick = () => compact ? applyOriginal() : applyCompact();

    document.addEventListener('click', e => {
      if (compact) return;
      const panel = getPanel();
      if (!panel || !panel.contains(e.target)) return;
      if (!e.target.closest('button, a, input, [role="tab"], .oRZ5_s')) {
        applyCompact();
      }
    });

    const run = () => {
      if (isTarget()) {
        btn.style.display = 'flex';
        const panel = getPanel();
        if (panel) {
          applyCompact();
        } else {
          const obs = new MutationObserver(() => {
            if (document.querySelector('.KvKvqR')) {
              obs.disconnect();
              setTimeout(applyCompact, 100);
            }
          });
          obs.observe(document.body, { childList: true, subtree: true });
          setTimeout(() => obs.disconnect(), 10000);
        }
      } else {
        btn.style.display = 'none';
      }
    };

    const _push = history.pushState.bind(history);
    history.pushState = function (...a) {
      _push(...a);
      setTimeout(run, 300);
    };
    window.addEventListener('popstate', () => setTimeout(run, 300));

    run();

  })();