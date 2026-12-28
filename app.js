(() => {
  'use strict';

  const PRESETS = {
    fit5pro: { w: 408, h: 480, scale: 2, shape: 'rect', sidePad: 26, defaultTop: 46, clockRatio: 0.275 },
    fit3:    { w: 408, h: 480, scale: 2, shape: 'rect', sidePad: 26, defaultTop: 44, clockRatio: 0.275 },
    gt5:     { w: 466, h: 466, scale: 2, shape: 'round', sidePad: 54, defaultTop: 64, clockRatio: 0.27 },
  };

  const ACCENT_PALETTE = [
    '#7DD3FC', // Sky
    '#FDE047', // Yellow
    '#6EE7B7', // Mint
    '#E9D5FF', // Lavender
    '#FDA4AF', // Rose
    '#5EEAD4', // Teal
    '#FDBA74', // Orange
  ];

  const I18N = {
    en: {
      subtitle: 'Text → crisp AMOLED PNG cards for Huawei Watch Gallery',
      inputTitle: 'Your Text',
      demoBtn: 'Demo',
      clearBtn: 'Clear',
      syntaxHint: 'Tip: <code>---</code> = new card · <code># Title</code> · <code>- bullet</code> · <code>&gt; callout</code> · <code>**bold**</code>',
      presetLabel: 'Watch Model',
      splitLabel: 'Split Mode',
      splitAuto: 'Auto-fit into cards',
      splitManual: 'Manual (--- separator)',
      clockLabel: 'Clock Safe Zone',
      clockBottom: 'Bottom 28% (Gallery clock)',
      clockTop: 'Top 28%',
      clockNone: 'None (full screen)',
      accentLabel: 'Accent Color',
      accentCycle: 'Auto-cycle bright AMOLED',
      fontLabel: 'Max Font Size:',
      topPadLabel: 'Top Safe Margin:',
      pageNumLabel: 'Bottom-right numbering (01/16)',
      overlayLabel: 'Preview watch bezel & clock guide',
      highlightLabel: 'Auto-highlight lead terms',
      previewTitle: 'Preview',
      shareAllBtn: 'Save to Photos',
      downloadZipBtn: 'Download ZIP',
      downloadOne: 'PNG',
      limitWarn: 'More than 20 cards — Huawei Health Gallery watch face accepts up to 20 photos at once.',
      footerNote: '100% client-side in your browser — your notes never leave your device.',
      emptyHint: 'Paste any text on the left to generate watch cards.',
      demoText: `# Quick Start
Watch Fit Cards — turns any notes into bright, readable PNG images sized for Huawei Watch AMOLED screens.

> Tip: Bottom 28% stays pure black so the Gallery watch face clock never covers your text.

---
# How to Upload to Watch
- Tap Download ZIP or Save to Photos on your phone.
- Open Huawei Health → Devices → Watch Faces → Gallery.
- Select up to 20 generated images and tap Save.
- Tap the watch screen to flip through cards anytime.

---
Formatting — use simple shortcuts:
- **# Title** adds a colored card header.
- **- item** creates a crisp bullet list.
- **> note** wraps text in an accent box.
- **---** forces a manual card break.`,
    },
    ru: {
      subtitle: 'Текст → чёткие AMOLED PNG-карточки для циферблата «Галерея» Huawei Watch',
      inputTitle: 'Ваш текст',
      demoBtn: 'Пример',
      clearBtn: 'Очистить',
      syntaxHint: 'Подсказка: <code>---</code> новая карточка · <code># Заголовок</code> · <code>- пункт</code> · <code>&gt; рамка</code> · <code>**жирный**</code>',
      presetLabel: 'Модель часов',
      splitLabel: 'Разбиение на карточки',
      splitAuto: 'Автоматически по размеру',
      splitManual: 'Вручную (через ---)',
      clockLabel: 'Зона под часы',
      clockBottom: 'Снизу 28% (циферблат Галерея)',
      clockTop: 'Сверху 28%',
      clockNone: 'Нет (весь экран)',
      accentLabel: 'Цвет акцента',
      accentCycle: 'Чередовать яркие AMOLED-цвета',
      fontLabel: 'Макс. шрифт:',
      topPadLabel: 'Отступ сверху:',
      pageNumLabel: 'Нумерация внизу справа (01/16)',
      overlayLabel: 'Показать контур экрана и часов',
      highlightLabel: 'Подсвечивать ключевые термины',
      previewTitle: 'Предпросмотр',
      shareAllBtn: 'Сохранить в Фото',
      downloadZipBtn: 'Скачать ZIP',
      downloadOne: 'PNG',
      limitWarn: 'Больше 20 карточек — циферблат «Галерея» в Huawei Health поддерживает до 20 фото.',
      footerNote: 'Работает полностью в браузере — ваши тексты никуда не отправляются.',
      emptyHint: 'Вставьте текст слева, чтобы сразу получить карточки для часов.',
      demoText: `# Быстрый старт
Watch Fit Cards — превращает любой текст в яркие PNG-карточки под AMOLED-экран часов Huawei.

> Важно: нижние 28% экрана остаются чисто чёрными, чтобы цифры времени не перекрывали текст.

---
# Как загрузить на часы
- Нажмите «Сохранить в Фото» (на телефоне) или «Скачать ZIP».
- Откройте Huawei Health → Устройства → Циферблаты → Галерея.
- Выберите до 20 карточек и нажмите «Сохранить».
- Касайтесь экрана часов, чтобы листать карточки.

---
Форматирование — простые метки:
- **# Заголовок** добавляет цветной заголовок карточки.
- **- пункт** создаёт аккуратный маркированный список.
- **> текст** выделяет важный блок рамкой.
- **---** вручную начинает новую карточку.`,
    },
  };

  let lang = /^ru|^kk/i.test(navigator.language || '') ? 'ru' : 'en';
  let renderedCanvases = [];

  const el = {
    langToggle: document.getElementById('langToggle'),
    textInput: document.getElementById('textInput'),
    loadDemoBtn: document.getElementById('loadDemoBtn'),
    clearBtn: document.getElementById('clearBtn'),
    presetSelect: document.getElementById('presetSelect'),
    splitSelect: document.getElementById('splitSelect'),
    clockSelect: document.getElementById('clockSelect'),
    accentSelect: document.getElementById('accentSelect'),
    fontSlider: document.getElementById('fontSlider'),
    fontVal: document.getElementById('fontVal'),
    topPadSlider: document.getElementById('topPadSlider'),
    topPadVal: document.getElementById('topPadVal'),
    pageNumCheck: document.getElementById('pageNumCheck'),
    overlayCheck: document.getElementById('overlayCheck'),
    autoHighlightCheck: document.getElementById('autoHighlightCheck'),
    cardsGrid: document.getElementById('cardsGrid'),
    cardCountBadge: document.getElementById('cardCountBadge'),
    limitWarn: document.getElementById('limitWarn'),
    downloadZipBtn: document.getElementById('downloadZipBtn'),
    shareBtn: document.getElementById('shareBtn'),
  };

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyTranslations() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.getAttribute('data-i18n');
      if (!key) return;
      if (key === 'syntaxHint') {
        node.innerHTML = t(key);
      } else if (key === 'fontLabel') {
        node.innerHTML = `${t(key)} <strong id="fontVal">${el.fontSlider.value}px</strong>`;
        el.fontVal = document.getElementById('fontVal');
      } else if (key === 'topPadLabel') {
        node.innerHTML = `${t(key)} <strong id="topPadVal">${el.topPadSlider.value}px</strong>`;
        el.topPadVal = document.getElementById('topPadVal');
      } else {
        node.textContent = t(key);
      }
    });
    el.langToggle.textContent = lang === 'ru' ? 'EN' : 'RU';
  }

  // Parse a raw text block into structured elements
  function parseBlocks(rawText) {
    const lines = rawText.replace(/\r\n/g, '\n').split('\n');
    const blocks = [];
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('# ')) {
        blocks.push({ type: 'title', text: line.slice(2).trim() });
      } else if (line.startsWith('> ')) {
        blocks.push({ type: 'box', text: line.slice(2).trim() });
      } else if (/^[-•*]\s+/.test(line)) {
        blocks.push({ type: 'bullet', text: line.replace(/^[-•*]\s+/, '').trim() });
      } else {
        blocks.push({ type: 'para', text: line });
      }
    }
    return blocks;
  }

  // Tokenize inline **bold** and optional lead term highlight
  function tokenizeInline(text, accentColor, autoHighlight) {
    let lead = '';
    let rest = text;

    if (autoHighlight && !text.startsWith('**')) {
      const m = text.match(/^([^—:\n]{2,36}?)(\s+—\s+|:\s+)(.+)$/);
      if (m) {
        lead = m[1] + (m[2].includes(':') ? ':' : '');
        rest = (m[2].includes(':') ? ' ' : ' — ') + m[3];
      }
    }

    const runs = [];
    if (lead) {
      runs.push({ text: lead, bold: true, color: accentColor });
    }

    const parts = rest.split(/(\*\*[^*]+\*\*)/g);
    for (const part of parts) {
      if (!part) continue;
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        runs.push({ text: part.slice(2, -2), bold: true, color: '#FFFFFF' });
      } else {
        runs.push({ text: part, bold: false, color: '#FFFFFF' });
      }
    }
    return runs;
  }

  const FONT_STACK = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", "Segoe UI", Roboto, Arial, sans-serif';

  function setCanvasFont(ctx, size, bold) {
    ctx.font = `${bold ? 700 : 500} ${size}px ${FONT_STACK}`;
  }

  // Word-wrap inline styled runs into lines fitting maxWidth
  function wrapRuns(ctx, runs, fontSize, maxWidth) {
    const words = [];
    for (const run of runs) {
      const tokens = run.text.split(/(\s+)/);
      for (const tok of tokens) {
        if (!tok) continue;
        words.push({ text: tok, bold: run.bold, color: run.color });
      }
    }

    const lines = [];
    let current = [];
    let lineWidth = 0;

    for (const w of words) {
      const isSpace = /^\s+$/.test(w.text);
      if (isSpace && current.length === 0) continue;

      setCanvasFont(ctx, fontSize, w.bold);
      const wWidth = ctx.measureText(w.text).width;

      if (current.length > 0 && lineWidth + wWidth > maxWidth && !isSpace) {
        // Trim trailing space
        while (current.length && /^\s+$/.test(current[current.length - 1].text)) {
          current.pop();
        }
        lines.push(current);
        current = [w];
        lineWidth = wWidth;
      } else if (current.length === 0 && wWidth > maxWidth && !isSpace) {
        // Hard-break ultra-long token
        let chunk = '';
        for (const ch of w.text) {
          if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
            lines.push([{ text: chunk, bold: w.bold, color: w.color }]);
            chunk = ch;
          } else {
            chunk += ch;
          }
        }
        if (chunk) {
          current = [{ text: chunk, bold: w.bold, color: w.color }];
          lineWidth = ctx.measureText(chunk).width;
        }
      } else {
        current.push(w);
        lineWidth += wWidth;
      }
    }

    if (current.length) {
      while (current.length && /^\s+$/.test(current[current.length - 1].text)) {
        current.pop();
      }
      if (current.length) lines.push(current);
    }

    return lines;
  }

  // Measure height of blocks at given fontSize
  function layoutBlocks(ctx, blocks, opts, fontSize) {
    const { contentW, accent, autoHighlight } = opts;
    const lineH = fontSize * 1.29;
    const gap = Math.max(6, fontSize * 0.45);
    const items = [];
    let y = 0;

    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (i > 0) y += b.type === 'bullet' && blocks[i - 1].type === 'bullet' ? gap * 0.65 : gap;

      if (b.type === 'title') {
        const titleSize = Math.min(18.5, fontSize + 1.2);
        const titleLineH = titleSize * 1.22;
        const runs = [{ text: b.text, bold: true, color: accent }];
        const lines = wrapRuns(ctx, runs, titleSize, contentW);
        const h = lines.length * titleLineH + 9;
        items.push({ type: 'title', y, h, lines, fontSize: titleSize, lineH: titleLineH });
        y += h;
      } else if (b.type === 'box') {
        const padX = 10;
        const padY = 7;
        const runs = tokenizeInline(b.text, accent, autoHighlight);
        const lines = wrapRuns(ctx, runs, fontSize, contentW - padX * 2 - 4);
        const h = lines.length * lineH + padY * 2;
        items.push({ type: 'box', y, h, lines, fontSize, lineH, padX, padY });
        y += h;
      } else if (b.type === 'bullet') {
        const indent = 13;
        const runs = tokenizeInline(b.text, accent, autoHighlight);
        const lines = wrapRuns(ctx, runs, fontSize, contentW - indent);
        const h = lines.length * lineH;
        items.push({ type: 'bullet', y, h, lines, fontSize, lineH, indent });
        y += h;
      } else {
        const runs = tokenizeInline(b.text, accent, autoHighlight);
        const lines = wrapRuns(ctx, runs, fontSize, contentW);
        const h = lines.length * lineH;
        items.push({ type: 'para', y, h, lines, fontSize, lineH });
        y += h;
      }
    }

    return { items, totalHeight: y };
  }

  // Auto-split blocks into multiple cards so each card stays comfortably legible above clock zone
  function paginateBlocks(ctx, allBlocks, opts, targetFs) {
    const { maxContentH } = opts;
    const cards = [];
    let current = [];

    for (const block of allBlocks) {
      // Explicit # Title starts a fresh card if current card already has content
      if (block.type === 'title' && current.length > 0) {
        cards.push(current);
        current = [block];
        continue;
      }

      const candidate = [...current, block];
      const layout = layoutBlocks(ctx, candidate, opts, targetFs);
      if (layout.totalHeight <= maxContentH || current.length === 0) {
        current = candidate;
      } else {
        cards.push(current);
        current = [block];
      }
    }
    if (current.length) cards.push(current);
    return cards;
  }

  function getAccentForCard(index) {
    const val = el.accentSelect.value;
    if (val === 'cycle') {
      return ACCENT_PALETTE[index % ACCENT_PALETTE.length];
    }
    return val;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = typeof r === 'number' ? { tl: r, tr: r, br: r, bl: r } : r;
    ctx.beginPath();
    ctx.moveTo(x + rad.tl, y);
    ctx.lineTo(x + w - rad.tr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad.tr);
    ctx.lineTo(x + w, y + h - rad.br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad.br, y + h);
    ctx.lineTo(x + rad.bl, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad.bl);
    ctx.lineTo(x, y + rad.tl);
    ctx.quadraticCurveTo(x, y, x + rad.tl, y);
    ctx.closePath();
  }

  function renderCardCanvas(blocks, cardIdx, totalCards, preset, config) {
    const canvas = document.createElement('canvas');
    canvas.width = preset.w * preset.scale;
    canvas.height = preset.h * preset.scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(preset.scale, preset.scale);

    // Pure black AMOLED canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, preset.w, preset.h);

    const accent = getAccentForCard(cardIdx);
    const padX = preset.sidePad;
    const contentW = preset.w - padX * 2;
    const clockH = Math.round(preset.h * preset.clockRatio);

    let startY = config.topPad;
    let maxBottom = preset.h - 28;
    if (config.clockMode === 'bottom') {
      maxBottom = preset.h - clockH;
    } else if (config.clockMode === 'top') {
      startY = Math.max(config.topPad, clockH + 8);
      maxBottom = preset.h - (config.showPageNum ? 46 : 28);
    } else if (config.showPageNum) {
      maxBottom = preset.h - 46;
    }

    const maxContentH = Math.max(120, maxBottom - startY);
    const opts = { contentW, accent, autoHighlight: config.autoHighlight };

    // Auto-shrink font if needed so content never touches clock zone
    let fs = config.maxFs;
    let layout = layoutBlocks(ctx, blocks, opts, fs);
    while (layout.totalHeight > maxContentH && fs > 11.2) {
      fs = +(fs - 0.25).toFixed(2);
      layout = layoutBlocks(ctx, blocks, opts, fs);
    }

    ctx.textBaseline = 'top';

    for (const item of layout.items) {
      const iy = startY + item.y;

      if (item.type === 'title') {
        item.lines.forEach((line, li) => {
          let x = padX;
          for (const seg of line) {
            setCanvasFont(ctx, item.fontSize, true);
            ctx.fillStyle = seg.color;
            ctx.fillText(seg.text, x, iy + li * item.lineH);
            x += ctx.measureText(seg.text).width;
          }
        });
        ctx.fillStyle = accent + '99';
        ctx.fillRect(padX, iy + item.h - 3, contentW, 1.5);
      } else if (item.type === 'box') {
        roundRectPath(ctx, padX, iy, contentW, item.h, { tl: 2, tr: 8, br: 8, bl: 2 });
        ctx.fillStyle = '#141923';
        ctx.fill();

        ctx.fillStyle = accent;
        ctx.fillRect(padX, iy, 3, item.h);

        item.lines.forEach((line, li) => {
          let x = padX + item.padX + 2;
          for (const seg of line) {
            setCanvasFont(ctx, item.fontSize, seg.bold);
            ctx.fillStyle = seg.color;
            ctx.fillText(seg.text, x, iy + item.padY + li * item.lineH);
            x += ctx.measureText(seg.text).width;
          }
        });
      } else if (item.type === 'bullet') {
        setCanvasFont(ctx, item.fontSize, true);
        ctx.fillStyle = accent;
        ctx.fillText('•', padX, iy);

        item.lines.forEach((line, li) => {
          let x = padX + item.indent;
          for (const seg of line) {
            setCanvasFont(ctx, item.fontSize, seg.bold);
            ctx.fillStyle = seg.color;
            ctx.fillText(seg.text, x, iy + li * item.lineH);
            x += ctx.measureText(seg.text).width;
          }
        });
      } else {
        item.lines.forEach((line, li) => {
          let x = padX;
          for (const seg of line) {
            setCanvasFont(ctx, item.fontSize, seg.bold);
            ctx.fillStyle = seg.color;
            ctx.fillText(seg.text, x, iy + li * item.lineH);
            x += ctx.measureText(seg.text).width;
          }
        });
      }
    }

    if (config.showPageNum) {
      const label = `${String(cardIdx + 1).padStart(2, '0')}/${String(totalCards).padStart(2, '0')}`;
      setCanvasFont(ctx, 14, true);
      ctx.fillStyle = '#FFFFFF';
      const tw = ctx.measureText(label).width;
      if (preset.shape === 'round') {
        ctx.fillText(label, (preset.w - tw) / 2, preset.h - 38);
      } else {
        ctx.fillText(label, preset.w - 38 - tw, preset.h - 38);
      }
    }

    return { canvas, fs, endY: Math.round(startY + layout.totalHeight) };
  }

  function buildAllCards() {
    const raw = el.textInput.value.trim();
    const preset = PRESETS[el.presetSelect.value] || PRESETS.fit5pro;
    const config = {
      splitMode: el.splitSelect.value,
      clockMode: el.clockSelect.value,
      maxFs: parseFloat(el.fontSlider.value),
      topPad: parseInt(el.topPadSlider.value, 10),
      showPageNum: el.pageNumCheck.checked,
      showOverlay: el.overlayCheck.checked,
      autoHighlight: el.autoHighlightCheck.checked,
    };

    el.cardsGrid.innerHTML = '';
    renderedCanvases = [];

    if (!raw) {
      el.cardCountBadge.textContent = '0 / 20';
      el.cardCountBadge.classList.remove('warn');
      el.limitWarn.classList.add('hidden');
      el.cardsGrid.innerHTML = `<p style="color:#94A3B8;font-size:0.9rem;grid-column:1/-1;">${t('emptyHint')}</p>`;
      return;
    }

    // Offscreen measure context
    const measureCanvas = document.createElement('canvas');
    const mctx = measureCanvas.getContext('2d');
    const contentW = preset.w - preset.sidePad * 2;
    const clockH = Math.round(preset.h * preset.clockRatio);
    const startY = config.clockMode === 'top' ? Math.max(config.topPad, clockH + 8) : config.topPad;
    const maxBottom = config.clockMode === 'bottom'
      ? preset.h - clockH
      : preset.h - (config.showPageNum ? 46 : 28);
    const maxContentH = Math.max(120, maxBottom - startY);

    // Split by explicit --- first
    const manualSections = raw
      .replace(/\r\n/g, '\n')
      .split(/^\s*---+\s*$/m)
      .map(s => s.trim())
      .filter(Boolean);

    const cardBlockLists = [];
    for (const sec of manualSections) {
      const blocks = parseBlocks(sec);
      if (!blocks.length) continue;
      if (config.splitMode === 'manual') {
        cardBlockLists.push(blocks);
      } else {
        // Auto-paginate at slightly comfortable font size so blocks breathe well
        const targetFs = Math.max(13.5, config.maxFs - 1.0);
        const pages = paginateBlocks(
          mctx,
          blocks,
          { contentW, maxContentH, accent: '#7DD3FC', autoHighlight: config.autoHighlight },
          targetFs
        );
        cardBlockLists.push(...pages);
      }
    }

    const total = cardBlockLists.length;
    el.cardCountBadge.textContent = `${total} / 20`;
    el.cardCountBadge.classList.toggle('warn', total > 20);
    el.limitWarn.classList.toggle('hidden', total <= 20);

    cardBlockLists.forEach((blocks, idx) => {
      const { canvas, fs } = renderCardCanvas(blocks, idx, total, preset, config);
      const fileName = `${String(idx + 1).padStart(2, '0')}_watch_card.png`;
      renderedCanvases.push({ canvas, fileName });

      const item = document.createElement('div');
      item.className = 'card-item';

      const stage = document.createElement('div');
      stage.className = `watch-stage ${preset.shape}`;
      stage.appendChild(canvas);

      if (config.showOverlay && config.clockMode !== 'none') {
        const guide = document.createElement('div');
        guide.className = `bezel-guide ${config.clockMode}`;
        guide.innerHTML = '<div class="clock-ghost">10:08</div>';
        stage.appendChild(guide);
      }

      const foot = document.createElement('div');
      foot.className = 'card-foot';
      foot.innerHTML = `<span>#${String(idx + 1).padStart(2, '0')} · ${fs}px</span>`;

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'btn-small';
      dlBtn.textContent = t('downloadOne');
      dlBtn.addEventListener('click', () => downloadSingle(canvas, fileName));
      foot.appendChild(dlBtn);

      item.appendChild(stage);
      item.appendChild(foot);
      el.cardsGrid.appendChild(item);
    });
  }

  function canvasToBlob(canvas) {
    return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  }

  async function downloadSingle(canvas, fileName) {
    const blob = await canvasToBlob(canvas);
    triggerDownload(blob, fileName);
  }

  function triggerDownload(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  // Zero-dependency uncompressed ZIP builder (STORE + standard CRC32)
  const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    }
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function buildZipBlob(files) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const f of files) {
      const nameBytes = enc.encode(f.name);
      const data = f.bytes;
      const crc = crc32(data);

      const lh = new ArrayBuffer(30 + nameBytes.length);
      const lv = new DataView(lh);
      lv.setUint32(0, 0x04034B50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true); // STORE
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      new Uint8Array(lh, 30).set(nameBytes);

      const ch = new ArrayBuffer(46 + nameBytes.length);
      const cv = new DataView(ch);
      cv.setUint32(0, 0x02014B50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      new Uint8Array(ch, 46).set(nameBytes);

      localParts.push(new Uint8Array(lh), data);
      centralParts.push(new Uint8Array(ch));
      offset += 30 + nameBytes.length + data.length;
    }

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new ArrayBuffer(22);
    const ev = new DataView(eocd);
    ev.setUint32(0, 0x06054B50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);

    return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], { type: 'application/zip' });
  }

  async function downloadAllZip() {
    if (!renderedCanvases.length) return;
    const files = [];
    for (const item of renderedCanvases) {
      const blob = await canvasToBlob(item.canvas);
      const bytes = new Uint8Array(await blob.arrayBuffer());
      files.push({ name: item.fileName, bytes });
    }
    const zipBlob = buildZipBlob(files);
    triggerDownload(zipBlob, 'huawei_watch_cards.zip');
  }

  async function shareAllPhotos() {
    if (!renderedCanvases.length || !navigator.share) return;
    const files = [];
    for (const item of renderedCanvases) {
      const blob = await canvasToBlob(item.canvas);
      files.push(new File([blob], item.fileName, { type: 'image/png' }));
    }
    if (navigator.canShare && navigator.canShare({ files })) {
      try {
        await navigator.share({ files, title: 'Huawei Watch Cards' });
      } catch (_) {
        // User dismissed share sheet
      }
    }
  }

  function detectShareSupport() {
    if (!navigator.share || !navigator.canShare) return;
    try {
      const probe = new File([new Uint8Array([0])], 'test.png', { type: 'image/png' });
      if (navigator.canShare({ files: [probe] })) {
        el.shareBtn.classList.remove('hidden');
      }
    } catch (_) {}
  }

  // Wire up events
  let debounceTimer = null;
  function scheduleBuild() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(buildAllCards, 80);
  }

  el.textInput.addEventListener('input', scheduleBuild);
  el.presetSelect.addEventListener('change', () => {
    const p = PRESETS[el.presetSelect.value];
    if (p) {
      el.topPadSlider.value = p.defaultTop;
      if (el.topPadVal) el.topPadVal.textContent = `${p.defaultTop}px`;
    }
    buildAllCards();
  });
  el.splitSelect.addEventListener('change', buildAllCards);
  el.clockSelect.addEventListener('change', buildAllCards);
  el.accentSelect.addEventListener('change', buildAllCards);
  el.pageNumCheck.addEventListener('change', buildAllCards);
  el.overlayCheck.addEventListener('change', buildAllCards);
  el.autoHighlightCheck.addEventListener('change', buildAllCards);

  el.fontSlider.addEventListener('input', () => {
    if (el.fontVal) el.fontVal.textContent = `${el.fontSlider.value}px`;
    scheduleBuild();
  });
  el.topPadSlider.addEventListener('input', () => {
    if (el.topPadVal) el.topPadVal.textContent = `${el.topPadSlider.value}px`;
    scheduleBuild();
  });

  el.loadDemoBtn.addEventListener('click', () => {
    el.textInput.value = t('demoText');
    buildAllCards();
  });

  el.clearBtn.addEventListener('click', () => {
    el.textInput.value = '';
    buildAllCards();
  });

  el.langToggle.addEventListener('click', () => {
    const wasDemo = el.textInput.value.trim() === I18N[lang].demoText.trim();
    lang = lang === 'ru' ? 'en' : 'ru';
    applyTranslations();
    if (wasDemo) el.textInput.value = t('demoText');
    buildAllCards();
  });

  el.downloadZipBtn.addEventListener('click', downloadAllZip);
  el.shareBtn.addEventListener('click', shareAllPhotos);

  // Init
  applyTranslations();
  detectShareSupport();
  el.textInput.value = t('demoText');
  buildAllCards();
})();
