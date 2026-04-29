/* main.js — wires up navigation, character selection, the creator, and input. */

(() => {
  'use strict';

  const STORAGE = {
    custom: 'pixelrunner.customChars',
    selected: 'pixelrunner.selected',
    hiscore: 'pixelrunner.hiscore'
  };

  let customChars = loadCustomChars();
  let selectedId = localStorage.getItem(STORAGE.selected) || 'akbayan';
  let hiScore = parseInt(localStorage.getItem(STORAGE.hiscore) || '0', 10);

  // creator working state
  let draftChar = freshDraft();

  function freshDraft() {
    return {
      name: 'HERO',
      template: 'classic',
      skin:    '#e8b48a',
      hair:    '#1a0d0a',
      top:     '#ff3864',
      bottom:  '#2a4d8c',
      shoes:   '#1a1a1a',
      accent:  '#ffffff'
    };
  }

  function loadCustomChars() {
    try {
      const raw = localStorage.getItem(STORAGE.custom);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }
  function saveCustomChars() {
    try {
      localStorage.setItem(STORAGE.custom, JSON.stringify(customChars));
    } catch (e) {
      console.warn('Could not save custom characters:', e);
    }
  }
  function safeSetItem(key, value) {
    try { localStorage.setItem(key, value); }
    catch (e) { /* incognito Safari, storage full, etc. */ }
  }
  function getAllChars() {
    return [...PRESET_CHARACTERS, ...customChars];
  }
  function getCharById(id) {
    return getAllChars().find(c => c.id === id) || PRESET_CHARACTERS[0];
  }
  function pad(n, len) { return String(n).padStart(len, '0'); }

  function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + name).classList.add('active');

    if (name === 'menu')   onShowMenu();
    if (name === 'select') onShowSelect();
    if (name === 'create') onShowCreate();
    if (name === 'game')   onShowGame();
  }

  // -------- MENU --------
  function onShowMenu() {
    document.getElementById('menu-hiscore').textContent = pad(hiScore, 5);
  }

  // -------- SELECT --------
  function onShowSelect() {
    const grid = document.getElementById('character-grid');
    grid.innerHTML = '';

    getAllChars().forEach(char => {
      const card = document.createElement('div');
      card.className = 'char-card' + (char.id === selectedId ? ' selected' : '');
      if (char.custom) card.classList.add('custom');

      card.innerHTML = `
        <div class="char-portrait">
          <canvas width="80" height="110"></canvas>
        </div>
        <div class="char-name">${escapeHtml(char.name)}</div>
        <div class="char-tag">${escapeHtml(char.tag || (char.custom ? 'CUSTOM' : ''))}</div>
        ${char.custom ? `<button class="del-btn" data-id="${char.id}" title="Delete">✕</button>` : ''}
      `;

      const cv = card.querySelector('canvas');
      const cctx = cv.getContext('2d');
      cctx.imageSmoothingEnabled = false;
      drawSprite(cctx, char, 'idle', 0, 0, 5);

      card.addEventListener('click', e => {
        if (e.target.closest('.del-btn')) return;
        selectedId = char.id;
        safeSetItem(STORAGE.selected, selectedId);
        onShowSelect();
      });

      const delBtn = card.querySelector('.del-btn');
      if (delBtn) {
        delBtn.addEventListener('click', e => {
          e.stopPropagation();
          if (confirm(`Delete ${char.name}?`)) {
            customChars = customChars.filter(c => c.id !== char.id);
            saveCustomChars();
            if (selectedId === char.id) selectedId = 'akbayan';
            onShowSelect();
          }
        });
      }

      grid.appendChild(card);
    });

    if (!document.getElementById('del-btn-style')) {
      const style = document.createElement('style');
      style.id = 'del-btn-style';
      style.textContent = `
        .char-card { position: relative; }
        .del-btn {
          position: absolute; top: 6px; right: 6px;
          width: 24px; height: 24px;
          background: var(--accent); color: #fff;
          border: 2px solid #000;
          font-family: var(--font-display); font-size: 10px;
          cursor: pointer; z-index: 5;
        }
        .del-btn:hover { background: #ff5478; }
      `;
      document.head.appendChild(style);
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, ch => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }[ch]));
  }

  // -------- CREATE --------
  function onShowCreate() {
    // build palette swatches for each color slot
    document.querySelectorAll('.color-palette').forEach(pal => {
      const target = pal.dataset.target;
      const colors = PALETTE[target] || [];
      pal.innerHTML = '';
      colors.forEach(color => {
        const sw = document.createElement('div');
        sw.className = 'swatch';
        sw.style.background = color;
        if (draftChar[target] === color) sw.classList.add('active');
        sw.addEventListener('click', () => {
          draftChar[target] = color;
          pal.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
          sw.classList.add('active');
          renderCreatorPreview();
        });
        pal.appendChild(sw);
      });
    });

    // template (silhouette) buttons
    const shapeRow = document.getElementById('shape-row');
    shapeRow.innerHTML = '';
    CREATOR_TEMPLATES.forEach(t => {
      const btn = document.createElement('button');
      btn.className = 'shape-btn' + (t.id === draftChar.template ? ' active' : '');
      btn.dataset.shape = t.id;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        draftChar.template = t.id;
        shapeRow.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCreatorPreview();
      });
      shapeRow.appendChild(btn);
    });

    document.getElementById('hero-name').value = draftChar.name;

    renderCreatorPreview();
  }

  function renderCreatorPreview() {
    const cv = document.getElementById('creator-preview');
    const c = cv.getContext('2d');
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, cv.width, cv.height);
    // sprite is 16x22 logical; preview canvas is 160x220 (10x scale)
    drawSprite(c, draftChar, 'idle', 0, 0, 10);
  }

  function saveDraftAndPlay() {
    const nameInput = document.getElementById('hero-name');
    const name = (nameInput.value || 'HERO').toUpperCase().trim().slice(0, 10) || 'HERO';

    const newChar = {
      ...draftChar,
      name,
      id: 'custom-' + Date.now(),
      tag: 'CUSTOM',
      custom: true
    };
    customChars.push(newChar);
    saveCustomChars();
    selectedId = newChar.id;
    safeSetItem(STORAGE.selected, selectedId);

    draftChar = freshDraft();

    showScreen('select');
  }

  // -------- GAME --------
  function onShowGame() {
    const canvas = document.getElementById('game-canvas');
    Game.init(canvas);
    document.getElementById('hud-hiscore').textContent = pad(hiScore, 5);
    document.getElementById('hud-score').textContent = pad(0, 5);
    hideOverlay('overlay-pause');
    hideOverlay('overlay-gameover');

    const character = getCharById(selectedId);
    Game.start(character, onGameOver);

    function tick() {
      const s = Game.getState();
      if (s === 'idle' || s === 'dead' || s === 'dying') return;
      if (s === 'running') {
        document.getElementById('hud-score').textContent = pad(Game.getScore(), 5);
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  function onGameOver(displayScore) {
    document.getElementById('final-score').textContent = pad(displayScore, 5);
    const isNew = displayScore > hiScore;
    if (isNew) {
      hiScore = displayScore;
      safeSetItem(STORAGE.hiscore, String(hiScore));
    }
    document.getElementById('new-hi-msg').style.display = isNew ? 'block' : 'none';
    document.getElementById('hud-hiscore').textContent = pad(hiScore, 5);
    setTimeout(() => showOverlay('overlay-gameover'), 200);
  }

  function showOverlay(id) { document.getElementById(id).classList.add('active'); }
  function hideOverlay(id) { document.getElementById(id).classList.remove('active'); }

  // -------- input --------
  function bindInput() {
    window.addEventListener('keydown', e => {
      if (document.getElementById('screen-game').classList.contains('active')) {
        if (e.code === 'Space' || e.code === 'ArrowUp') {
          e.preventDefault();
          Game.jump();
          Game.setJumpHeld(true);
        }
        if (e.code === 'ArrowDown') {
          e.preventDefault();
          Game.setDuck(true);
        }
        if (e.code === 'KeyP') {
          if (Game.getState() === 'running') {
            Game.pause();
            showOverlay('overlay-pause');
          } else if (Game.getState() === 'paused') {
            hideOverlay('overlay-pause');
            Game.resume();
          }
        }
      }
    });

    window.addEventListener('keyup', e => {
      if (e.code === 'Space' || e.code === 'ArrowUp') Game.setJumpHeld(false);
      if (e.code === 'ArrowDown') Game.setDuck(false);
    });

    const mobJump = document.getElementById('mob-jump');
    const mobDuck = document.getElementById('mob-duck');
    const touchJump = e => { e.preventDefault(); Game.jump(); Game.setJumpHeld(true); };
    const releaseJump = e => { e.preventDefault(); Game.setJumpHeld(false); };
    mobJump.addEventListener('touchstart', touchJump);
    mobJump.addEventListener('touchend',   releaseJump);
    mobJump.addEventListener('mousedown',  touchJump);
    mobJump.addEventListener('mouseup',    releaseJump);
    mobJump.addEventListener('mouseleave', releaseJump);

    mobDuck.addEventListener('touchstart', e => { e.preventDefault(); Game.setDuck(true); });
    mobDuck.addEventListener('touchend',   e => { e.preventDefault(); Game.setDuck(false); });
    mobDuck.addEventListener('mousedown',  e => { e.preventDefault(); Game.setDuck(true); });
    mobDuck.addEventListener('mouseup',    e => { e.preventDefault(); Game.setDuck(false); });
    mobDuck.addEventListener('mouseleave', e => { Game.setDuck(false); });

    const canvas = document.getElementById('game-canvas');
    canvas.addEventListener('touchstart', e => {
      if (Game.getState() !== 'running') return;
      e.preventDefault();
      Game.jump();
    });
    canvas.addEventListener('mousedown', () => {
      if (Game.getState() === 'running') Game.jump();
    });

    // Fix #2 — clear sticky keys & auto-pause when the tab loses focus
    window.addEventListener('blur', () => {
      Game.setJumpHeld(false);
      Game.setDuck(false);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        Game.setJumpHeld(false);
        Game.setDuck(false);
        if (Game.getState() === 'running') {
          Game.pause();
          showOverlay('overlay-pause');
        }
      }
    });
  }

  function bindButtons() {
    document.querySelectorAll('[data-goto]').forEach(btn => {
      btn.addEventListener('click', () => showScreen(btn.dataset.goto));
    });

    document.getElementById('btn-start-game').addEventListener('click', () => {
      showScreen('game');
    });

    document.getElementById('btn-save-hero').addEventListener('click', saveDraftAndPlay);

    document.getElementById('btn-pause').addEventListener('click', () => {
      if (Game.getState() === 'running') {
        Game.pause();
        showOverlay('overlay-pause');
      }
    });
    document.getElementById('btn-resume').addEventListener('click', () => {
      hideOverlay('overlay-pause');
      Game.resume();
    });
    document.getElementById('btn-pause-quit').addEventListener('click', () => {
      Game.stop();
      showScreen('menu');
    });
    document.getElementById('btn-quit').addEventListener('click', () => {
      Game.stop();
      showScreen('menu');
    });
    document.getElementById('btn-retry').addEventListener('click', () => {
      hideOverlay('overlay-gameover');
      onShowGame();
    });
    document.getElementById('btn-go-menu').addEventListener('click', () => {
      Game.stop();
      showScreen('menu');
    });
  }

  function boot() {
    bindButtons();
    bindInput();
    showScreen('menu');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
