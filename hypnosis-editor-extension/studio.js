let selectedElement = null;
const backups = new Map();
const allElements = [];
const STORAGE_KEY = 'hypnosis-studio-styles';

window.addEventListener('DOMContentLoaded', initStudio);
if (document.readyState !== 'loading') initStudio();

function initStudio() {
  if (document.getElementById('hypnosis-studio')) return;

  const studio = document.createElement('div');
  studio.id = 'hypnosis-studio';
  studio.innerHTML = `
    <div class="studio-header">
      <h2>🎨 Studio Global</h2>
      <button onclick="document.getElementById('hypnosis-studio').style.display='none'" style="background:none;border:none;color:#0066ff;cursor:pointer;font-size:16px;">✕</button>
    </div>

    <div class="studio-tabs">
      <button class="studio-tab active" data-tab="inspect">🔍 Inspetor</button>
      <button class="studio-tab" data-tab="styles">🎨 Estilos</button>
      <button class="studio-tab" data-tab="layout">📐 Layout</button>
      <button class="studio-tab" data-tab="content">📝 Conteúdo</button>
      <button class="studio-tab" data-tab="effects">⚡ Efeitos</button>
      <button class="studio-tab" data-tab="advanced">⚙️ Avançado</button>
    </div>

    <div class="studio-content">
      <!-- INSPECT TAB -->
      <div class="studio-tab-pane active" data-pane="inspect">
        <div class="studio-section">
          <div class="studio-section-title">🔍 Seletor de Elementos</div>
          <select class="studio-select" id="elementSelector" style="width: 100%;">
            <option value="">Carregando elementos...</option>
          </select>
        </div>

        <div class="studio-section">
          <div class="element-info" id="elementInfo">Clique em um elemento ou selecione acima</div>
        </div>

        <div class="studio-section">
          <button class="studio-button success" onclick="scanPageElements()">🔄 Atualizar</button>
          <button class="studio-button" onclick="toggleElementPicker()">👆 Mode Pick</button>
          <button class="studio-button danger" onclick="clearAllStyles()">🗑️ Limpar</button>
        </div>
      </div>

      <!-- STYLES TAB -->
      <div class="studio-tab-pane" data-pane="styles">
        <div class="studio-section">
          <div class="studio-section-title">🎨 Cores & Texto</div>
          <div class="studio-row">
            <label class="studio-label">Texto</label>
            <input type="color" class="studio-color" id="textColor" value="#ffffff">
            <input type="range" class="studio-slider" id="textOpacity" min="0" max="1" step="0.05">
            <span class="studio-value" id="textOpacityVal">100%</span>
          </div>
          <div class="studio-row">
            <label class="studio-label">Fundo</label>
            <input type="color" class="studio-color" id="bgColor" value="#000000">
            <input type="range" class="studio-slider" id="bgOpacity" min="0" max="1" step="0.05">
            <span class="studio-value" id="bgOpacityVal">100%</span>
          </div>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">📝 Tipografia</div>
          <div class="studio-row">
            <label class="studio-label">Font Size</label>
            <input type="range" class="studio-slider" id="fontSize" min="8" max="96">
            <span class="studio-value" id="fontSizeVal">16px</span>
          </div>
          <div class="studio-row">
            <label class="studio-label">Fonte</label>
            <select class="studio-select" id="fontFamily">
              <option value="">Padrão</option>
              <option value="'IBM Plex Sans'">IBM Plex Sans</option>
              <option value="'Roboto Mono'">Roboto Mono</option>
              <option value="Arial">Arial</option>
              <option value="Georgia">Georgia</option>
              <option value="monospace">Monospace</option>
            </select>
          </div>
          <div class="studio-row">
            <label class="studio-label">Line Height</label>
            <input type="range" class="studio-slider" id="lineHeight" min="0.5" max="3" step="0.1">
            <span class="studio-value" id="lineHeightVal">1.5</span>
          </div>
          <div class="studio-row">
            <label class="studio-label">Letter Sp.</label>
            <input type="range" class="studio-slider" id="letterSpacing" min="-2" max="5" step="0.1">
            <span class="studio-value" id="letterSpacingVal">0px</span>
          </div>
          <div class="studio-row">
            <label class="studio-label">Font Weight</label>
            <input type="number" class="studio-input" id="fontWeight" min="100" max="900" step="100" placeholder="400">
          </div>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">👁️ Visibilidade</div>
          <div class="studio-row">
            <label class="studio-label">Opacity</label>
            <input type="range" class="studio-slider" id="opacity" min="0" max="1" step="0.05">
            <span class="studio-value" id="opacityVal">100%</span>
          </div>
          <div class="studio-row">
            <label class="studio-label">Blur</label>
            <input type="range" class="studio-slider" id="blur" min="0" max="20">
            <span class="studio-value" id="blurVal">0px</span>
          </div>
        </div>
      </div>

      <!-- LAYOUT TAB -->
      <div class="studio-tab-pane" data-pane="layout">
        <div class="studio-section">
          <div class="studio-section-title">📐 Espaçamento</div>
          <div class="studio-row">
            <label class="studio-label">Padding</label>
            <input type="range" class="studio-slider" id="padding" min="0" max="60">
            <span class="studio-value" id="paddingVal">0px</span>
          </div>
          <div class="studio-row">
            <label class="studio-label">Margin</label>
            <input type="range" class="studio-slider" id="margin" min="0" max="60">
            <span class="studio-value" id="marginVal">0px</span>
          </div>
          <div class="studio-row">
            <label class="studio-label">Gap (Flex)</label>
            <input type="range" class="studio-slider" id="gap" min="0" max="60">
            <span class="studio-value" id="gapVal">0px</span>
          </div>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">📦 Dimensões</div>
          <div class="studio-row">
            <label class="studio-label">Width</label>
            <input type="text" class="studio-input" id="width" placeholder="auto / 100% / 300px">
          </div>
          <div class="studio-row">
            <label class="studio-label">Height</label>
            <input type="text" class="studio-input" id="height" placeholder="auto / 100vh / 300px">
          </div>
          <div class="studio-row">
            <label class="studio-label">Max Width</label>
            <input type="text" class="studio-input" id="maxWidth" placeholder="100% / 1280px">
          </div>
          <div class="studio-row">
            <label class="studio-label">Min Height</label>
            <input type="text" class="studio-input" id="minHeight" placeholder="100vh / auto">
          </div>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">🎯 Posicionamento</div>
          <div class="studio-row">
            <label class="studio-label">Display</label>
            <select class="studio-select" id="display">
              <option value="">Auto</option>
              <option value="block">block</option>
              <option value="flex">flex</option>
              <option value="grid">grid</option>
              <option value="inline">inline</option>
              <option value="inline-block">inline-block</option>
              <option value="none">none</option>
            </select>
          </div>
          <div class="studio-row">
            <label class="studio-label">Position</label>
            <select class="studio-select" id="position">
              <option value="">Auto</option>
              <option value="static">static</option>
              <option value="relative">relative</option>
              <option value="absolute">absolute</option>
              <option value="fixed">fixed</option>
            </select>
          </div>
          <div class="studio-row">
            <label class="studio-label">Z-Index</label>
            <input type="number" class="studio-input" id="zIndex" placeholder="0">
          </div>
          <div class="studio-row">
            <label class="studio-label">Flex Direction</label>
            <select class="studio-select" id="flexDirection">
              <option value="">Auto</option>
              <option value="row">row</option>
              <option value="column">column</option>
              <option value="row-reverse">row-reverse</option>
              <option value="column-reverse">column-reverse</option>
            </select>
          </div>
          <div class="studio-row">
            <label class="studio-label">Align Items</label>
            <select class="studio-select" id="alignItems">
              <option value="">Auto</option>
              <option value="center">center</option>
              <option value="flex-start">flex-start</option>
              <option value="flex-end">flex-end</option>
              <option value="stretch">stretch</option>
            </select>
          </div>
          <div class="studio-row">
            <label class="studio-label">Justify Content</label>
            <select class="studio-select" id="justifyContent">
              <option value="">Auto</option>
              <option value="center">center</option>
              <option value="space-between">space-between</option>
              <option value="space-around">space-around</option>
              <option value="flex-start">flex-start</option>
              <option value="flex-end">flex-end</option>
            </select>
          </div>
        </div>
      </div>

      <!-- CONTENT TAB -->
      <div class="studio-tab-pane" data-pane="content">
        <div class="studio-section">
          <div class="studio-section-title">📝 Editar HTML (Tempo Real)</div>
          <textarea class="studio-textarea" id="contentEditor" placeholder="Edite o conteúdo..."></textarea>
          <span style="font-size:9px;color:#666;">Altera automaticamente</span>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">🖼️ Alt Text (Imagens)</div>
          <input type="text" class="studio-input" id="altText" placeholder="Descrição da imagem...">
          <span style="font-size:9px;color:#666;">Para tag img</span>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">➕ Adicionar Elemento</div>
          <select class="studio-select" id="newTag">
            <option value="div">div</option>
            <option value="p">p</option>
            <option value="span">span</option>
            <option value="h1">h1</option>
            <option value="h2">h2</option>
            <option value="h3">h3</option>
            <option value="h4">h4</option>
            <option value="h5">h5</option>
            <option value="h6">h6</option>
            <option value="section">section</option>
            <option value="article">article</option>
            <option value="button">button</option>
            <option value="img">img</option>
            <option value="a">a</option>
          </select>
          <input type="text" class="studio-input" id="newContent" placeholder="Conteúdo...">
          <button class="studio-button success" onclick="addElement()">➕ Adicionar</button>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">🔄 Alterar Tag</div>
          <select class="studio-select" id="changeTag">
            <option value="div">div</option>
            <option value="p">p</option>
            <option value="span">span</option>
            <option value="h1">h1</option>
            <option value="h2">h2</option>
            <option value="h3">h3</option>
            <option value="h4">h4</option>
            <option value="h5">h5</option>
            <option value="h6">h6</option>
            <option value="section">section</option>
            <option value="article">article</option>
            <option value="button">button</option>
          </select>
          <button class="studio-button" onclick="changeTag()">🔄 Mudar</button>
          <button class="studio-button danger" onclick="removeElement()">✕ Remover</button>
        </div>
      </div>

      <!-- EFFECTS TAB -->
      <div class="studio-tab-pane" data-pane="effects">
        <div class="studio-section">
          <div class="studio-section-title">⚡ Código GSAP do Elemento</div>
          <div style="background:#1a1a1a;padding:8px;border-radius:2px;font-size:9px;color:#00ff41;font-family:monospace;max-height:100px;overflow-y:auto;word-break:break-all;" id="gsapCode">Nenhum efeito GSAP</div>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">✏️ Editar/Criar GSAP</div>
          <textarea class="studio-textarea" id="effectCode" placeholder="gsap.to(element, { duration: 1, opacity: 1 })"></textarea>
          <button class="studio-button success" onclick="applyCustomEffect()">✓ Executar</button>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">⚡ Animações Globais</div>
          <button class="studio-button" onclick="pauseGSAP()">⏸ Pausar Tudo</button>
          <button class="studio-button" onclick="playGSAP()">▶ Play Tudo</button>
          <button class="studio-button danger" onclick="killGSAP()">✕ Matar Tweens</button>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">🔄 ScrollTrigger</div>
          <button class="studio-button" onclick="disableScrollTrigger()">🚫 Desativar</button>
          <button class="studio-button success" onclick="enableScrollTrigger()">✓ Ativar</button>
        </div>
      </div>

      <!-- ADVANCED TAB -->
      <div class="studio-tab-pane" data-pane="advanced">
        <div class="studio-section">
          <div class="studio-section-title">⚙️ Transformação</div>
          <div class="studio-row">
            <label class="studio-label">Rotate</label>
            <input type="range" class="studio-slider" id="rotate" min="0" max="360">
            <span class="studio-value" id="rotateVal">0°</span>
          </div>
          <div class="studio-row">
            <label class="studio-label">Scale</label>
            <input type="range" class="studio-slider" id="scale" min="0.5" max="3" step="0.1">
            <span class="studio-value" id="scaleVal">100%</span>
          </div>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">📋 Atributos HTML</div>
          <div class="studio-row">
            <label class="studio-label">Class</label>
            <input type="text" class="studio-input" id="classEditor" placeholder="class">
          </div>
          <div class="divider"></div>
          <div class="studio-row">
            <label class="studio-label">ID</label>
            <input type="text" class="studio-input" id="idEditor" placeholder="id">
          </div>
        </div>

        <div class="studio-section">
          <div class="studio-section-title">🔍 Inspecção</div>
          <button class="studio-button" onclick="inspectElement()">🔍 DevTools</button>
          <button class="studio-button" onclick="copyHTML()">📋 Copiar HTML</button>
        </div>

        <div class="divider"></div>

        <div class="studio-section">
          <button class="studio-button danger" onclick="resetStylesSelected()">↻ Reset Estilos</button>
          <button class="studio-button danger" onclick="resetAll()">✕ Reset TUDO</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(studio);
  setupEventListeners();
  scanPageElements();
  loadSavedStyles();
  console.log('✅ Studio Global v6 - TEMPO REAL 100%');
}

function setupEventListeners() {
  document.querySelectorAll('.studio-tab').forEach(tab => {
    tab.addEventListener('click', (e) => switchTab(e.target.dataset.tab));
  });

  // Sliders
  ['padding', 'margin', 'gap', 'fontSize', 'lineHeight', 'letterSpacing', 'opacity', 'blur', 'rotate', 'scale', 'textOpacity', 'bgOpacity'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', applySliderStyle);
  });

  // Inputs tempo real
  document.getElementById('textColor')?.addEventListener('input', applyColorStyle);
  document.getElementById('bgColor')?.addEventListener('input', applyColorStyle);
  document.getElementById('fontFamily')?.addEventListener('change', applyFontFamily);
  document.getElementById('fontWeight')?.addEventListener('change', applyFontWeight);
  document.getElementById('contentEditor')?.addEventListener('input', updateContentRealTime);
  document.getElementById('altText')?.addEventListener('input', updateAltText);
  document.getElementById('width')?.addEventListener('change', updateDimensionRT);
  document.getElementById('height')?.addEventListener('change', updateDimensionRT);
  document.getElementById('maxWidth')?.addEventListener('change', updateDimensionRT);
  document.getElementById('minHeight')?.addEventListener('change', updateDimensionRT);
  document.getElementById('display')?.addEventListener('change', updateStyleRT);
  document.getElementById('position')?.addEventListener('change', updateStyleRT);
  document.getElementById('zIndex')?.addEventListener('change', updateStyleRT);
  document.getElementById('flexDirection')?.addEventListener('change', updateStyleRT);
  document.getElementById('alignItems')?.addEventListener('change', updateStyleRT);
  document.getElementById('justifyContent')?.addEventListener('change', updateStyleRT);
  document.getElementById('classEditor')?.addEventListener('change', updateClassRT);
  document.getElementById('idEditor')?.addEventListener('change', updateIdRT);

  // Element selection
  document.addEventListener('click', (e) => {
    if (e.target.closest('#hypnosis-studio')) return;
    selectElement(e.target);
  }, true);
}

function scanPageElements() {
  allElements.length = 0;
  const selector = document.getElementById('elementSelector');
  selector.innerHTML = '<option value="">Selecione um elemento...</option>';

  document.querySelectorAll('div, p, span, h1, h2, h3, h4, h5, h6, section, article, button, a, img').forEach((el, idx) => {
    if (el.offsetParent !== null && !el.closest('#hypnosis-studio')) {
      allElements.push(el);
      const tag = el.tagName.toLowerCase();
      const text = el.textContent?.substring(0, 25) || '';
      const classes = el.className ? `.${el.className.split(' ')[0]}` : '';
      const id = el.id ? `#${el.id}` : '';
      const label = `${idx}: ${tag}${id}${classes} "${text}"`;
      const option = document.createElement('option');
      option.value = idx;
      option.textContent = label;
      selector.appendChild(option);
    }
  });

  selector.addEventListener('change', (e) => {
    if (e.target.value !== '') {
      selectElement(allElements[parseInt(e.target.value)]);
    }
  });
}

let pickMode = false;
function toggleElementPicker() {
  pickMode = !pickMode;
  const btn = document.querySelector('[onclick="toggleElementPicker()"]');
  btn.textContent = pickMode ? '✓ Pick ON' : '👆 Mode Pick';
  btn.style.background = pickMode ? '#00ff41' : '';
  btn.style.color = pickMode ? '#000' : '';
}

function switchTab(tabName) {
  document.querySelectorAll('.studio-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.studio-tab-pane').forEach(p => p.classList.remove('active'));
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
  document.querySelector(`[data-pane="${tabName}"]`).classList.add('active');
}

function selectElement(el) {
  if (el === selectedElement || el.closest('#hypnosis-studio')) return;

  if (selectedElement) selectedElement.classList.remove('hypnosis-selected');
  selectedElement = el;
  selectedElement.classList.add('hypnosis-selected');
  backup(selectedElement);
  updatePanelInfo();
  updateAllInputs();
  loadGSAPCode();
  document.getElementById('contentEditor').value = selectedElement.innerHTML;
  document.getElementById('classEditor').value = selectedElement.className;
  document.getElementById('idEditor').value = selectedElement.id;
  if (selectedElement.tagName === 'IMG') {
    document.getElementById('altText').value = selectedElement.alt || '';
  }
  switchTab('inspect');
}

function updatePanelInfo() {
  const info = `<strong>${selectedElement.tagName}</strong><br>
  class: ${selectedElement.className || 'none'}<br>
  id: ${selectedElement.id || 'none'}<br>
  ${selectedElement.offsetWidth}x${selectedElement.offsetHeight}px`;
  document.getElementById('elementInfo').innerHTML = info;
}

function updateAllInputs() {
  const style = window.getComputedStyle(selectedElement);

  const getValue = (prop) => {
    const inline = selectedElement.style[prop];
    return inline || style[prop] || '0';
  };

  document.getElementById('padding').value = parseInt(getValue('padding')) || 0;
  document.getElementById('margin').value = parseInt(getValue('margin')) || 0;
  document.getElementById('gap').value = parseInt(getValue('gap')) || 0;
  document.getElementById('fontSize').value = parseInt(getValue('fontSize')) || 16;
  document.getElementById('lineHeight').value = parseFloat(getValue('lineHeight')) || 1.5;
  document.getElementById('letterSpacing').value = parseFloat(getValue('letterSpacing')) || 0;
  document.getElementById('fontWeight').value = getValue('fontWeight') || '400';
  document.getElementById('opacity').value = parseFloat(getValue('opacity')) || 1;
  document.getElementById('blur').value = 0;
  document.getElementById('rotate').value = 0;
  document.getElementById('scale').value = 1;
  document.getElementById('textColor').value = rgbToHex(style.color) || '#ffffff';
  document.getElementById('bgColor').value = rgbToHex(style.backgroundColor) || '#000000';
  document.getElementById('textOpacity').value = 1;
  document.getElementById('bgOpacity').value = 1;
  document.getElementById('width').value = selectedElement.style.width || '';
  document.getElementById('height').value = selectedElement.style.height || '';
  document.getElementById('maxWidth').value = selectedElement.style.maxWidth || '';
  document.getElementById('minHeight').value = selectedElement.style.minHeight || '';
  document.getElementById('display').value = selectedElement.style.display || '';
  document.getElementById('position').value = selectedElement.style.position || '';
  document.getElementById('zIndex').value = selectedElement.style.zIndex || '';
  document.getElementById('flexDirection').value = selectedElement.style.flexDirection || '';
  document.getElementById('alignItems').value = selectedElement.style.alignItems || '';
  document.getElementById('justifyContent').value = selectedElement.style.justifyContent || '';

  updateDisplayValues();
}

function updateDisplayValues() {
  document.getElementById('paddingVal').textContent = document.getElementById('padding').value + 'px';
  document.getElementById('marginVal').textContent = document.getElementById('margin').value + 'px';
  document.getElementById('gapVal').textContent = document.getElementById('gap').value + 'px';
  document.getElementById('fontSizeVal').textContent = document.getElementById('fontSize').value + 'px';
  document.getElementById('lineHeightVal').textContent = document.getElementById('lineHeight').value;
  document.getElementById('letterSpacingVal').textContent = document.getElementById('letterSpacing').value + 'px';
  document.getElementById('opacityVal').textContent = Math.round(document.getElementById('opacity').value * 100) + '%';
  document.getElementById('blurVal').textContent = document.getElementById('blur').value + 'px';
  document.getElementById('rotateVal').textContent = document.getElementById('rotate').value + '°';
  document.getElementById('scaleVal').textContent = Math.round(document.getElementById('scale').value * 100) + '%';
  document.getElementById('textOpacityVal').textContent = Math.round(document.getElementById('textOpacity').value * 100) + '%';
  document.getElementById('bgOpacityVal').textContent = Math.round(document.getElementById('bgOpacity').value * 100) + '%';
}

function applySliderStyle(e) {
  if (!selectedElement) return;
  backup(selectedElement);

  const id = e.target.id;
  const value = e.target.value;

  const styles = {
    'padding': () => selectedElement.style.padding = value + 'px',
    'margin': () => selectedElement.style.margin = value + 'px',
    'gap': () => selectedElement.style.gap = value + 'px',
    'fontSize': () => selectedElement.style.fontSize = value + 'px',
    'lineHeight': () => selectedElement.style.lineHeight = value,
    'letterSpacing': () => selectedElement.style.letterSpacing = value + 'px',
    'opacity': () => selectedElement.style.opacity = value,
    'blur': () => applyFilter('blur', value + 'px'),
    'rotate': () => updateTransform(),
    'scale': () => updateTransform(),
    'textOpacity': () => {
      const rgb = parseRGB(window.getComputedStyle(selectedElement).color);
      if (rgb) selectedElement.style.color = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${value})`;
    },
    'bgOpacity': () => {
      const rgb = parseRGB(window.getComputedStyle(selectedElement).backgroundColor);
      if (rgb) selectedElement.style.backgroundColor = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${value})`;
    }
  };

  styles[id]?.();
  updateDisplayValues();
  saveStyles();
  console.log(`✓ ${id}: ${value}`);
}

function updateTransform() {
  const rotate = document.getElementById('rotate').value || 0;
  const scale = document.getElementById('scale').value || 1;
  selectedElement.style.transform = `rotate(${rotate}deg) scale(${scale})`;
  saveStyles();
}

function applyColorStyle(e) {
  if (!selectedElement) return;
  backup(selectedElement);
  if (e.target.id === 'textColor') {
    selectedElement.style.color = e.target.value;
  } else if (e.target.id === 'bgColor') {
    selectedElement.style.backgroundColor = e.target.value;
  }
  saveStyles();
}

function applyFontFamily(e) {
  if (!selectedElement) return;
  backup(selectedElement);
  selectedElement.style.fontFamily = e.target.value;
  saveStyles();
}

function applyFontWeight(e) {
  if (!selectedElement) return;
  backup(selectedElement);
  selectedElement.style.fontWeight = e.target.value;
  saveStyles();
}

function applyFilter(type, value) {
  const current = selectedElement.style.filter || '';
  const filters = current.split(' ').filter(f => !f.startsWith(type + '('));
  filters.push(`${type}(${value})`);
  selectedElement.style.filter = filters.join(' ').trim();
  saveStyles();
}

function updateStyleRT(e) {
  if (!selectedElement) return;
  backup(selectedElement);
  const prop = e.target.id;
  const val = e.target.value;
  if (val) selectedElement.style[prop] = val;
  saveStyles();
  console.log(`✓ ${prop}: ${val}`);
}

function updateDimensionRT(e) {
  if (!selectedElement) return;
  backup(selectedElement);
  const prop = e.target.id;
  const val = e.target.value;
  if (val) selectedElement.style[prop] = val;
  saveStyles();
  console.log(`✓ ${prop}: ${val}`);
}

function updateContentRealTime(e) {
  if (!selectedElement) return;
  backup(selectedElement);
  selectedElement.innerHTML = e.target.value;
  saveStyles();
}

function updateAltText(e) {
  if (!selectedElement || selectedElement.tagName !== 'IMG') return;
  selectedElement.alt = e.target.value;
  saveStyles();
}

function updateClassRT(e) {
  if (!selectedElement) return;
  selectedElement.className = e.target.value;
  saveStyles();
}

function updateIdRT(e) {
  if (!selectedElement) return;
  selectedElement.id = e.target.value;
  saveStyles();
}

function addElement() {
  if (!selectedElement) return;
  const tag = document.getElementById('newTag').value;
  const content = document.getElementById('newContent').value;
  const newEl = document.createElement(tag);
  newEl.textContent = content;
  selectedElement.appendChild(newEl);
  document.getElementById('newContent').value = '';
  saveStyles();
  console.log(`✓ ${tag} adicionado`);
}

function changeTag() {
  if (!selectedElement) return;
  const newTag = document.getElementById('changeTag').value;
  const newEl = document.createElement(newTag);
  newEl.innerHTML = selectedElement.innerHTML;
  newEl.setAttribute('style', selectedElement.getAttribute('style') || '');
  newEl.className = selectedElement.className;
  newEl.id = selectedElement.id;
  selectedElement.replaceWith(newEl);
  selectElement(newEl);
  saveStyles();
}

function removeElement() {
  if (!selectedElement) return;
  selectedElement.remove();
  selectedElement = null;
  document.getElementById('elementInfo').innerHTML = 'Clique em um elemento';
  saveStyles();
}

function loadGSAPCode() {
  const codeBox = document.getElementById('gsapCode');
  if (!window.gsap || !selectedElement) {
    codeBox.textContent = 'Nenhum efeito GSAP';
    return;
  }

  const tweens = gsap.getTweensOf(selectedElement);
  if (tweens.length === 0) {
    codeBox.textContent = 'Nenhum efeito no elemento';
    return;
  }

  let code = '';
  tweens.forEach((tween, idx) => {
    code += `// Tween ${idx + 1}\n`;
    code += `gsap.to(element, ${JSON.stringify(tween.vars, null, 2)})\n\n`;
  });

  codeBox.textContent = code;
  document.getElementById('effectCode').value = code;
}

function applyCustomEffect() {
  if (!selectedElement) return;
  const code = document.getElementById('effectCode').value;
  try {
    const fullCode = code.replace(/\belement\b/g, 'selectedElement');
    eval(fullCode);
    console.log(`✓ Efeito aplicado`);
    saveStyles();
    loadGSAPCode();
  } catch (err) {
    console.error('Erro:', err.message);
    alert('❌ ' + err.message);
  }
}

function pauseGSAP() {
  if (window.gsap) {
    gsap.globalTimeline.pause();
    console.log('⏸ GSAP pausado');
  }
}

function playGSAP() {
  if (window.gsap) {
    gsap.globalTimeline.play();
    console.log('▶ GSAP tocando');
  }
}

function killGSAP() {
  if (window.gsap) {
    gsap.killTweensOf('*');
    console.log('✕ Tweens mortos');
  }
}

function disableScrollTrigger() {
  if (window.ScrollTrigger) {
    ScrollTrigger.disable();
    console.log('🚫 ScrollTrigger off');
  }
}

function enableScrollTrigger() {
  if (window.ScrollTrigger) {
    ScrollTrigger.enable();
    console.log('✓ ScrollTrigger on');
  }
}

function inspectElement() {
  if (!selectedElement) return;
  console.log('Element:', selectedElement);
  console.log('Styles:', window.getComputedStyle(selectedElement));
}

function copyHTML() {
  if (!selectedElement) return;
  navigator.clipboard.writeText(selectedElement.outerHTML);
  console.log('✓ HTML copiado');
}

function resetStylesSelected() {
  if (!selectedElement || !backups.has(selectedElement)) return;
  const backup = backups.get(selectedElement);
  selectedElement.setAttribute('style', backup.style);
  updateAllInputs();
  saveStyles();
  console.log('↻ Reset');
}

function resetAll() {
  backups.forEach((backup, el) => {
    el.setAttribute('style', backup.style);
  });
  backups.clear();
  localStorage.removeItem(STORAGE_KEY);
  console.log('↻ Reset tudo');
}

function clearAllStyles() {
  if (!confirm('Remover TODOS os estilos inline?')) return;
  document.querySelectorAll('[style]').forEach(el => {
    if (!el.closest('#hypnosis-studio')) {
      el.removeAttribute('style');
    }
  });
  localStorage.removeItem(STORAGE_KEY);
  console.log('🗑️ Limpo');
}

function backup(el) {
  if (!backups.has(el)) {
    backups.set(el, { style: el.getAttribute('style') || '' });
  }
}

function saveStyles() {
  const styles = {};
  backups.forEach((backup, el) => {
    const key = `${el.tagName}_${el.className}_${el.id}`;
    styles[key] = el.getAttribute('style') || '';
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(styles));
}

function loadSavedStyles() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;

  try {
    const styles = JSON.parse(saved);
    Object.entries(styles).forEach(([key, styleStr]) => {
      if (styleStr) {
        const selector = key.replace(/_/g, '.');
        document.querySelectorAll(selector).forEach(el => {
          if (!el.closest('#hypnosis-studio')) {
            el.setAttribute('style', styleStr);
          }
        });
      }
    });
    console.log('✓ Estilos restaurados');
  } catch (err) {
    console.log('⚠️ Erro ao restaurar estilos');
  }
}

function rgbToHex(rgb) {
  if (!rgb || rgb === 'transparent') return '#000000';
  const match = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return '#000000';
  return '#' + [match[1], match[2], match[3]].map(x => {
    const hex = parseInt(x).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}

function parseRGB(rgb) {
  const match = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  return match ? [match[1], match[2], match[3]] : null;
}
