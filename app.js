const STORAGE_KEY = 'vade_mecum_integral_v5';

const LAWS_LIST = [
  'Constituição Federal (CF/88)',
  'Código Penal (CP)',
  'Código de Processo Penal (CPP)',
  'Código Civil (CC)',
  'Lei de Drogas (Lei 11.343/06)',
  'Crimes Hediondos (Lei 8.072/90)',
  'Lei de Tortura (Lei 9.455/97)',
  'Juizados Especiais (Lei 9.099/95)',
  'Outra Legislação Penal'
];

// Exemplos iniciais (substituídos pela lei completa assim que você colar do Planalto em "📥 Lei")
const INITIAL_ARTICLES = [
  {
    id: 'Constituição Federal (CF/88)::1',
    order: 1,
    law: 'Constituição Federal (CF/88)',
    article: 'Art. 1º',
    text: 'Art. 1º A República Federativa do Brasil, formada pela união indissolúvel dos Estados e Municípios e do Distrito Federal, constitui-se em Estado Democrático de Direito e tem como fundamentos: I - a soberania; II - a cidadania; III - a dignidade da pessoa humana; IV - os valores sociais do trabalho e da livre iniciativa; V - o pluralismo político.',
    juris: '• STF: A dignidade da pessoa humana e os fundamentos constitucionais orientam a interpretação dos direitos fundamentais.',
    trap: 'Mnemônico: SO-CI-DI-VA-PLU. União indissolúvel (vedado o direito de secessão).',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'Constituição Federal (CF/88)::2',
    order: 2,
    law: 'Constituição Federal (CF/88)',
    article: 'Art. 2º',
    text: 'Art. 2º São Poderes da União, independentes e harmônicos entre si, o Legislativo, o Executivo e o Judiciário.',
    juris: '• STF: O controle jurisdicional de atos administrativos ilegais ou omissões inconstitucionais não viola a separação dos poderes.',
    trap: 'Independentes e harmônicos entre si.',
    readCount: 0,
    lastRead: null
  }
];

let articles = JSON.parse(localStorage.getItem(STORAGE_KEY)) || INITIAL_ARTICLES;
let activeLaw = LAWS_LIST[0];
let searchQuery = '';
let onlyDue = false;
let currentIndex = 0;
let studyMode = false;

const lawTabs = document.getElementById('lawTabs');
const searchInput = document.getElementById('searchInput');
const articleJumpSelect = document.getElementById('articleJumpSelect');
const singleArticleContainer = document.getElementById('singleArticleContainer');
const headerProgress = document.getElementById('headerProgress');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const btnMarkRead = document.getElementById('btnMarkRead');
const btnToggleStudyMode = document.getElementById('btnToggleStudyMode');

function sortByOrder(list) {
  return [...list].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  render();
}

function isDue(lastRead) {
  if (!lastRead) return false;
  return (Date.now() - new Date(lastRead).getTime()) / 86400000 >= 15;
}

// Destaca automaticamente prazos/frações (vermelho) e termos jurídicos-chave (caixa alta + amarelo)
function autoHighlightLawText(text) {
  let formatted = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 1. Prazos, números de dias/meses/anos/horas e frações
  const deadlineRegex = /\b(\d+\s*\([^)]+\)\s*(?:dias?|meses|mês|anos?|horas?)|\d+\s*(?:dias?|meses|mês|anos?|horas?)|(?:um|dois|três|quatro|cinco|seis|sete|oito|nove|dez|quinze|vinte|trinta|quarenta\s+e\s+cinco|sessenta|noventa)\s+(?:dias?|meses|mês|anos?|horas?)|(?:um|dois|três|quatro|cinco)\s+(?:terços?|quartos?|quintos?|sextos?|décimos?)|metade)\b/gi;
  formatted = formatted.replace(deadlineRegex, '<span class="deadline-highlight">$1</span>');

  // 2. Palavras-chave clássicas de cobrança em prova
  const keywordRegex = /\b(vedad[oa]s?|proibid[oa]s?|obrigatóri[oa]s?|facultativ[oa]s?|salvo|exceto|ressalvad[oa]s?|inclusive|exclusivamente|somente|apenas|nunca|sempre|inafiançáve(?:l|is)|imprescritíve(?:l|is)|insuscetíve(?:l|is)|hediond[oa]s?|reclusão|detenção|prisão\s+simples|multa|dolo|culpa|flagrante\s+delito|ordem\s+judicial|prévio\s+aviso|sem\s+violência\s+ou\s+grave\s+ameaça|grave\s+ameaça|violência|de\s+ofício|mediante\s+representação|nulo|nulidade|anulável|prescreve|decadência)\b/gi;
  formatted = formatted.replace(keywordRegex, '<span class="kw-highlight">$1</span>');

  return formatted;
}

// Divide o texto integral colado do Planalto em artigos individuais em ordem exata
function parsePlanaltoLawText(lawName, rawText) {
  // Normaliza quebras de linha e separa onde começa "Art. X"
  const normalized = rawText.replace(/\r\n/g, '\n');
  const parts = normalized.split(/(?=(?:^|\n)\s*Art\.\s*\d+)/g);

  const parsed = [];
  let seqIndex = 1;

  for (const block of parts) {
    const trimmed = block.trim();
    const headerMatch = trimmed.match(/^Art\.\s*(\d+(?:-[A-Za-z])?)[º°o]?/i);
    if (!headerMatch) continue;

    const rawNum = headerMatch[1].toUpperCase();
    // Calcula ordem numérica preservando sufixos como 121-A -> 121.01, 158-A -> 158.01
    const baseNum = parseInt(rawNum, 10) || seqIndex;
    const suffixMatch = rawNum.match(/-([A-Z])/);
    const suffixOffset = suffixMatch ? (suffixMatch[1].charCodeAt(0) - 64) * 0.01 : 0;
    const order = baseNum + suffixOffset;

    const articleTitle = `Art. ${rawNum}${baseNum <= 9 && !suffixMatch ? 'º' : ''}`;

    parsed.push({
      id: `${lawName}::${rawNum}`,
      order,
      law: lawName,
      article: articleTitle,
      text: trimmed,
      juris: '',
      trap: '',
      readCount: 0,
      lastRead: null
    });

    seqIndex++;
  }

  return sortByOrder(parsed);
}

function getFilteredArticles() {
  const lawArticles = sortByOrder(articles.filter(a => a.law === activeLaw));
  return lawArticles.filter(item => {
    const matchDue = !onlyDue || isDue(item.lastRead);
    const q = searchQuery.toLowerCase().trim();
    const matchQuery = !q ||
      item.article.toLowerCase().includes(q) ||
      item.text.toLowerCase().includes(q) ||
      (item.juris && item.juris.toLowerCase().includes(q));
    return matchDue && matchQuery;
  });
}

function renderTabs() {
  lawTabs.innerHTML = LAWS_LIST.map(law => {
    const count = articles.filter(a => a.law === law).length;
    const shortName = law.split('(')[0].trim();
    return `
      <button class="tab-pill ${activeLaw === law ? 'active' : ''}" onclick="selectLaw('${law}')">
        ${shortName} (${count})
      </button>
    `;
  }).join('');
}

function updateStats() {
  document.getElementById('statTotal').textContent = articles.length;
  document.getElementById('statRead').textContent = articles.filter(a => a.readCount > 0).length;
  document.getElementById('statDue').textContent = articles.filter(a => isDue(a.lastRead)).length;
}

function render() {
  renderTabs();
  updateStats();

  const list = getFilteredArticles();

  articleJumpSelect.innerHTML = list.map((item, idx) => `
    <option value="${idx}">${item.article}</option>
  `).join('');

  if (list.length === 0) {
    headerProgress.textContent = '0 artigos nesta lei';
    singleArticleContainer.innerHTML = `
      <div class="article-card" style="text-align:center; padding: 2.2rem 1rem;">
        <p style="color:#475569; margin-bottom:1rem;">
          Nenhum artigo carregado ainda para <strong>${activeLaw}</strong>.
        </p>
        <button class="btn btn-primary" onclick="openBulkModalForLaw('${activeLaw}')">
          📥 Importar Lei Completa do Planalto
        </button>
      </div>
    `;
    btnPrev.disabled = true;
    btnNext.disabled = true;
    btnMarkRead.disabled = true;
    return;
  }

  if (currentIndex >= list.length) currentIndex = list.length - 1;
  if (currentIndex < 0) currentIndex = 0;

  articleJumpSelect.value = currentIndex.toString();
  headerProgress.textContent = `Artigo ${currentIndex + 1} de ${list.length}`;

  const item = list[currentIndex];
  const due = isDue(item.lastRead);
  const hasNext = currentIndex < list.length - 1;
  const readInfo = item.lastRead
    ? `Lido ${item.readCount}x • Última: ${new Date(item.lastRead).toLocaleDateString('pt-BR')}`
    : 'Não lido ainda';

  singleArticleContainer.innerHTML = `
    <article class="article-card ${item.readCount > 0 ? 'is-read' : ''}">
      <div class="card-meta">
        <div class="badges-left">
          <span class="badge badge-law">${item.law}</span>
          ${due ? '<span class="badge badge-due">⏰ Revisar (15d+)</span>' : ''}
        </div>
        <div class="card-edit-btns">
          <button class="mini-btn" onclick="openEditModal('${item.id}')">⚖️ + Juris / Editar</button>
        </div>
      </div>

      <h2 class="article-heading">${item.article}</h2>

      <div class="law-body" onclick="toggleReveal(event)">${autoHighlightLawText(item.text)}</div>

      <div class="flow-arrow-bar">
        <button class="btn-arrow-next" onclick="goNext()" ${!hasNext ? 'disabled' : ''}>
          ${hasNext ? `Seguir para ${list[currentIndex + 1].article} ➜` : 'Fim desta lei'}
        </button>
      </div>

      ${item.juris ? `
        <section class="juris-section">
          <h3>⚖️ Jurisprudência Cobrada em Concurso</h3>
          <div class="juris-text">${item.juris}</div>
        </section>
      ` : ''}

      ${item.trap ? `
        <section class="trap-section">
          <strong>🎯 OBSERVAÇÃO / PEGADINHA:</strong> ${item.trap}
        </section>
      ` : ''}

      <div class="read-status-line">${readInfo}</div>
    </article>
  `;

  btnPrev.disabled = currentIndex === 0;
  btnNext.disabled = !hasNext;
  btnMarkRead.disabled = false;
  btnMarkRead.classList.toggle('done', item.readCount > 0);
  btnMarkRead.textContent = item.readCount > 0 ? `✓ Lido (${item.readCount}x)` : '✓ Marcar Lido';
}

window.goNext = function() {
  const list = getFilteredArticles();
  if (currentIndex < list.length - 1) {
    currentIndex++;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

window.selectLaw = function(law) {
  activeLaw = law;
  currentIndex = 0;
  render();
};

window.openBulkModalForLaw = function(law) {
  document.getElementById('bLaw').value = law;
  document.getElementById('bRawText').value = '';
  document.getElementById('bulkModal').classList.remove('hidden');
};

window.toggleReveal = function(e) {
  if (e.target.classList.contains('kw-highlight') || e.target.classList.contains('deadline-highlight')) {
    e.target.classList.toggle('revealed');
  }
};

btnPrev.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

btnNext.addEventListener('click', () => window.goNext());

btnMarkRead.addEventListener('click', () => {
  const list = getFilteredArticles();
  const current = list[currentIndex];
  if (!current) return;
  const idx = articles.findIndex(a => a.id === current.id);
  if (idx !== -1) {
    articles[idx].readCount += 1;
    articles[idx].lastRead = new Date().toISOString();
    saveState();
  }
});

articleJumpSelect.addEventListener('change', (e) => {
  currentIndex = parseInt(e.target.value, 10) || 0;
  render();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  currentIndex = 0;
  render();
});

btnToggleStudyMode.addEventListener('click', () => {
  studyMode = !studyMode;
  document.body.classList.toggle('study-mode', studyMode);
  btnToggleStudyMode.classList.toggle('active', studyMode);
});

// Swipe horizontal no celular
let touchStartX = 0;
const readerStage = document.getElementById('readerStage');
readerStage.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

readerStage.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 65) {
    if (diff < 0 && !btnNext.disabled) window.goNext();
    if (diff > 0 && !btnPrev.disabled) btnPrev.click();
  }
}, { passive: true });

// Modais
document.getElementById('btnBulkImport').addEventListener('click', () => {
  openBulkModalForLaw(activeLaw);
});

document.getElementById('btnMenu').addEventListener('click', () => {
  document.getElementById('settingsModal').classList.remove('hidden');
});

document.querySelectorAll('.close-modal').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.close).classList.add('hidden');
  });
});

// Processamento da Lei Completa colada do Planalto
document.getElementById('bulkForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const selectedLaw = document.getElementById('bLaw').value;
  const rawText = document.getElementById('bRawText').value;
  const replaceExisting = document.getElementById('bReplaceLaw').checked;

  const newArticles = parsePlanaltoLawText(selectedLaw, rawText);
  if (newArticles.length === 0) {
    alert('Não foram encontrados dispositivos no formato "Art. 1º", "Art. 2º"... Verifique o texto colado.');
    return;
  }

  // Preserva comentários de jurisprudência e contagem de leitura já cadastrados para os mesmos artigos
  const oldMap = new Map(articles.filter(a => a.law === selectedLaw).map(a => [a.id, a]));
  const mergedNew = newArticles.map(item => {
    const prev = oldMap.get(item.id);
    if (prev) {
      return {
        ...item,
        juris: prev.juris || item.juris,
        trap: prev.trap || item.trap,
        readCount: prev.readCount || 0,
        lastRead: prev.lastRead || null
      };
    }
    return item;
  });

  if (replaceExisting) {
    articles = [...articles.filter(a => a.law !== selectedLaw), ...mergedNew];
  } else {
    const existingIds = new Set(articles.map(a => a.id));
    articles = [...articles, ...mergedNew.filter(a => !existingIds.has(a.id))];
  }

  activeLaw = selectedLaw;
  currentIndex = 0;
  document.getElementById('bulkModal').classList.add('hidden');
  saveState();
  alert(`${mergedNew.length} artigos de "${selectedLaw}" importados e ordenados com sucesso!`);
});

window.openEditModal = function(id) {
  const item = articles.find(a => a.id === id);
  if (!item) return;
  document.getElementById('editId').value = item.id;
  document.getElementById('fArticle').value = item.article;
  document.getElementById('fText').value = item.text;
  document.getElementById('fJuris').value = item.juris || '';
  document.getElementById('fTrap').value = item.trap || '';
  document.getElementById('articleModal').classList.remove('hidden');
};

document.getElementById('articleForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const editId = document.getElementById('editId').value;
  const idx = articles.findIndex(a => a.id === editId);
  if (idx !== -1) {
    articles[idx].article = document.getElementById('fArticle').value.trim();
    articles[idx].text = document.getElementById('fText').value.trim();
    articles[idx].juris = document.getElementById('fJuris').value.trim();
    articles[idx].trap = document.getElementById('fTrap').value.trim();
  }
  document.getElementById('articleModal').classList.add('hidden');
  saveState();
});

document.getElementById('onlyDueCheckbox').addEventListener('change', (e) => {
  onlyDue = e.target.checked;
  currentIndex = 0;
  render();
});

document.getElementById('btnExport').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(articles, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `vade-integral-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
});

document.getElementById('importFile').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (Array.isArray(parsed)) {
        articles = parsed;
        currentIndex = 0;
        saveState();
        alert('Backup importado com sucesso!');
      }
    } catch {
      alert('Arquivo JSON inválido.');
    }
  };
  reader.readAsText(file);
});

document.getElementById('btnResetDefault').addEventListener('click', () => {
  if (confirm('Isso apagará as leis importadas e voltará aos exemplos iniciais. Continuar?')) {
    articles = INITIAL_ARTICLES;
    currentIndex = 0;
    saveState();
  }
});

render();

