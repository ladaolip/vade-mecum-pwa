const STORAGE_KEY = 'vade_mecum_pro_v1';

// Banco inicial curado com os artigos mais cobrados em provas policiais e de tribunais
const DEFAULT_ARTICLES = [
  {
    id: '1',
    subject: 'Direito Constitucional',
    law: 'CF/88',
    article: 'Art. 5º, XI (Inviolabilidade de Domicílio)',
    priority: 'ALTA',
    text: 'XI - a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar **sem consentimento do morador**, salvo em caso de **flagrante delito** ou **desastre**, ou para prestar **socorro**, ou, durante o **dia**, por **determinação judicial**;',
    juris: '• STF (Tema 280): A entrada forçada em domicílio sem mandado judicial só é lícita, mesmo em período noturno, quando amparada em fundadas razões, devidamente justificadas a posteriori, que indiquem que dentro da casa ocorre situação de flagrante delito.\n• STJ (HC 598.051): O consentimento do morador deve ser voluntário, livre de qualquer tipo de constrangimento, cabendo ao Estado comprovar a legalidade da diligência (preferencialmente por gravação audiovisual/escrito).',
    trap: 'CEBRASPE/FGV: Dizer que o juiz pode autorizar a entrada à noite (errado: ordem judicial SOMENTE durante o dia) ou que denúncia anônima isolada autoriza ingresso sem mandado (errado segundo STJ).',
    readCount: 1,
    lastRead: new Date(Date.now() - 16 * 86400000).toISOString() // Simula artigo vencido há 16 dias para revisão
  },
  {
    id: '2',
    subject: 'Direito Penal',
    law: 'Código Penal',
    article: 'Art. 14, II e Parágrafo único (Tentativa)',
    priority: 'ALTA',
    text: 'II - tentado, quando, iniciada a execução, não se consuma por **circunstâncias alheias à vontade do agente**.\nParágrafo único - Salvo disposição em contrário, pune-se a tentativa com a pena correspondente ao crime consumado, diminuída de ==um a dois terços==.',
    juris: '• STJ: O critério para definir o patamar de redução da pena pela tentativa (1/3 a 2/3) é o iter criminis percorrido pelo agente — quanto mais próximo da consumação, menor a fração de diminuição.\n• Súmula 567-STJ: Sistema de vigilância realizado por monitoramento eletrônico ou por existência de segurança no interior de estabelecimento comercial, por si só, não torna impossível a configuração do crime de furto.',
    trap: 'Trocar o critério de redução (não se baseia na gravidade abstrata do crime, mas na proximidade da consumação) ou afirmar que toda tentativa admite redução (existem crimes de atentado/empreendimento em que a tentativa tem a mesma pena do consumado).',
    readCount: 0,
    lastRead: null
  },
  {
    id: '3',
    subject: 'Legislação Penal Especial',
    law: 'Lei 11.343/2006 (Lei de Drogas)',
    article: 'Art. 33, § 4º (Tráfico Privilegiado)',
    priority: 'ALTA',
    text: '§ 4º Nos delitos definidos no caput e no § 1º deste artigo, as penas poderão ser reduzidas de ==um sexto a dois terços==, desde que o agente seja **primário**, de **bons antecedentes**, não se dedique às **atividades criminosas** nem integre **organização criminosa**.',
    juris: '• STF / Súmula Vinculante 59: É impositiva a fixação do regime aberto e a substituição da pena privativa de liberdade por restritiva de direitos quando reconhecido o tráfico privilegiado e ausentes vetores negativos na primeira fase.\n• Súmula 512-STJ (CANCELADA) e Tema 600-STF: O tráfico privilegiado NÃO tem natureza hedionda.\n• STJ: Inquéritos policiais e ações penais em curso, por si sós, não servem para afastar o tráfico privilegiado (violação à presunção de inocência).',
    trap: 'FGV adora cobrar: (1) dizer que tráfico privilegiado é equiparado a hediondo (FALSO); (2) dizer que a quantidade/natureza da droga impede por si só o privilégio (FALSO — STF exige outros elementos de dedicação ao crime).',
    readCount: 2,
    lastRead: new Date().toISOString()
  },
  {
    id: '4',
    subject: 'Processo Penal',
    law: 'CPP',
    article: 'Art. 312 (Requisitos da Prisão Preventiva)',
    priority: 'ALTA',
    text: 'Art. 312. A prisão preventiva poderá ser decretada como garantia da **ordem pública**, da **ordem econômica**, por conveniência da **instrução criminal** ou para assegurar a **aplicação da lei penal**, quando houver **prova da existência do crime** e **indício suficiente de autoria** e de **perigo gerado pelo estado de liberdade do imputado**.',
    juris: '• STF / STJ: É vedada a decretação da prisão preventiva de ofício pelo juiz em qualquer fase da persecução penal (investigação ou processo), dependendo sempre de requerimento do MP, do querelante, do assistente ou representação da autoridade policial.\n• STF: A gravidade abstrata do delito não basta para fundamentar a prisão preventiva, exigindo-se elementos concretos contemporâneos (Art. 312, § 2º).',
    trap: 'Afirmar que o juiz pode decretar preventiva de ofício durante o curso da ação penal (mudança do Pacote Anticrime consolidada pelo STF).',
    readCount: 0,
    lastRead: null
  },
  {
    id: '5',
    subject: 'Direito Administrativo',
    law: 'CF/88',
    article: 'Art. 37, § 6º (Responsabilidade Civil do Estado)',
    priority: 'ALTA',
    text: '§ 6º As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o **direito de regresso** contra o responsável nos casos de **dolo ou culpa**.',
    juris: '• STF (Tema 940): A teor do disposto no art. 37, § 6º, da Constituição Federal, a ação por danos causados por agente público deve ser ajuizada contra o Estado ou a pessoa jurídica de direito privado prestadora de serviço público, sendo parte ilegítima para a ação o autor do ato, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa (Teoria da Dupla Garantia).\n• STF (Tema 366): As pessoas jurídicas de direito privado prestadoras de serviço público respondem objetivamente tanto em relação aos usuários quanto aos não-usuários do serviço.',
    trap: 'Dizer que a vítima pode processar diretamente o policial/servidor (proibido pelo STF no Tema 940) ou que a responsabilidade do servidor no regresso é objetiva (errado: no regresso é subjetiva — exige dolo ou culpa).',
    readCount: 1,
    lastRead: new Date(Date.now() - 5 * 86400000).toISOString()
  },
  {
    id: '6',
    subject: 'Direito Civil',
    law: 'LINDB (Decreto-Lei 4.657/1942)',
    article: 'Art. 1º e Art. 2º (Vigência e Revogação da Lei)',
    priority: 'MEDIA',
    text: 'Art. 1º Salvo disposição contrária, a lei começa a vigorar em todo o país ==quarenta e cinco dias== depois de oficialmente publicada.\n§ 1º Nos Estados, estrangeiros, a obrigatoriedade da lei brasileira, quando admitida, se inicia ==três meses== depois de oficialmente publicada.\nArt. 2º, § 3º Salvo disposição em contrário, a lei revogada **não se restaura** por ter a lei revogadora perdido a vigência.',
    juris: '• STJ: A repristinação (restauração da vigência de lei revogada) não é automática no ordenamento brasileiro, exigindo previsão expressa da nova lei. Não confundir com efeito repristinatório na declaração de inconstitucionalidade (que é regra no controle abstrato).',
    trap: 'Trocar 45 dias por 30 dias no Brasil, ou 3 meses por 90 dias no exterior (a lei fala expressamente em TRÊS MESES).',
    readCount: 0,
    lastRead: null
  }
];

let articles = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_ARTICLES;
let studyMode = false;

// Elementos DOM
const articlesList = document.getElementById('articlesList');
const searchInput = document.getElementById('searchInput');
const subjectFilter = document.getElementById('subjectFilter');
const priorityFilter = document.getElementById('priorityFilter');
const btnToggleStudyMode = document.getElementById('btnToggleStudyMode');
const modal = document.getElementById('articleModal');
const articleForm = document.getElementById('articleForm');

function saveArticles() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  render();
}

function isDueForReview(lastRead) {
  if (!lastRead) return false;
  const diffDays = (Date.now() - new Date(lastRead).getTime()) / 86400000;
  return diffDays >= 15; // Ciclo de 15 dias para revisão da lei seca
}

function formatLawText(rawText) {
  // Converte **texto** em <strong> e ==prazo== em <span class="deadline">
  return rawText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/==(.*?)==/g, '<span class="deadline">$1</span>');
}

function populateSubjectFilter() {
  const current = subjectFilter.value;
  const subjects = [...new Set(articles.map(a => a.subject))].sort();
  subjectFilter.innerHTML = '<option value="ALL">Todas as Disciplinas</option>';
  subjects.forEach(sub => {
    const opt = document.createElement('option');
    opt.value = sub;
    opt.textContent = sub;
    subjectFilter.appendChild(opt);
  });
  subjectFilter.value = subjects.includes(current) ? current : 'ALL';
}

function updateStats() {
  const total = articles.length;
  const read = articles.filter(a => a.readCount > 0).length;
  const due = articles.filter(a => isDueForReview(a.lastRead)).length;

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statRead').textContent = read;
  document.getElementById('statDue').textContent = due;
}

function render() {
  populateSubjectFilter();
  updateStats();

  const query = searchInput.value.toLowerCase().trim();
  const sub = subjectFilter.value;
  const prio = priorityFilter.value;

  const filtered = articles.filter(item => {
    const matchSubject = sub === 'ALL' || item.subject === sub;
    const matchPrio = prio === 'ALL' || item.priority === prio;
    const matchText = !query || 
      item.article.toLowerCase().includes(query) ||
      item.text.toLowerCase().includes(query) ||
      item.juris.toLowerCase().includes(query) ||
      item.law.toLowerCase().includes(query) ||
      item.subject.toLowerCase().includes(query);
    return matchSubject && matchPrio && matchText;
  });

  if (filtered.length === 0) {
    articlesList.innerHTML = '<p style="text-align:center; color:#64748b; padding:2rem;">Nenhum artigo encontrado para este filtro.</p>';
    return;
  }

  articlesList.innerHTML = filtered.map(item => {
    const due = isDueForReview(item.lastRead);
    const lastReadStr = item.lastRead 
      ? `Última leitura: ${new Date(item.lastRead).toLocaleDateString('pt-BR')} (${item.readCount}x)`
      : 'Ainda não lido';

    return `
      <article class="card ${item.readCount > 0 ? 'read-done' : ''}">
        <div class="card-header">
          <div class="tags">
            <span class="tag tag-subject">${item.subject}</span>
            <span class="tag tag-law">${item.law}</span>
            <span class="tag ${item.priority === 'ALTA' ? 'tag-alta' : 'tag-media'}">
              ${item.priority === 'ALTA' ? '🔥 Altíssima Incidência' : '⚡ Média Incidência'}
            </span>
            ${due ? '<span class="tag tag-due">⏰ Revisar (15+ dias)</span>' : ''}
          </div>
        </div>

        <h3 class="article-title">${item.article}</h3>

        <div class="law-text" onclick="revealWord(event)">${formatLawText(item.text)}</div>

        ${item.juris ? `
          <div class="juris-box">
            <h4>⚖️ Jurisprudência Cobrada em Prova (STF / STJ / Súmulas)</h4>
            <div style="white-space: pre-line;">${item.juris}</div>
          </div>
        ` : ''}

        ${item.trap ? `
          <div class="trap-box">
            <strong>🎯 Radar de Pegadinha:</strong> ${item.trap}
          </div>
        ` : ''}

        <div class="card-footer">
          <span>${lastReadStr}</span>
          <div class="card-actions">
            <button class="btn btn-read ${item.readCount > 0 ? 'checked' : ''}" onclick="markAsRead('${item.id}')">
              ✓ Marcar Leitura
            </button>
            <button class="btn btn-small" onclick="openEditModal('${item.id}')">Editar</button>
            <button class="btn btn-small" onclick="deleteArticle('${item.id}')">Excluir</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Ações do usuário
window.revealWord = function(e) {
  if (e.target.tagName === 'STRONG' || e.target.classList.contains('deadline')) {
    e.target.classList.toggle('revealed');
  }
};

window.markAsRead = function(id) {
  const idx = articles.findIndex(a => a.id === id);
  if (idx !== -1) {
    articles[idx].readCount += 1;
    articles[idx].lastRead = new Date().toISOString();
    saveArticles();
  }
};

window.deleteArticle = function(id) {
  if (confirm('Deseja excluir este dispositivo?')) {
    articles = articles.filter(a => a.id !== id);
    saveArticles();
  }
};

window.openEditModal = function(id) {
  const item = articles.find(a => a.id === id);
  if (!item) return;
  document.getElementById('modalTitle').textContent = 'Editar Artigo';
  document.getElementById('editId').value = item.id;
  document.getElementById('fSubject').value = item.subject;
  document.getElementById('fLaw').value = item.law;
  document.getElementById('fArticle').value = item.article;
  document.getElementById('fPriority').value = item.priority;
  document.getElementById('fText').value = item.text;
  document.getElementById('fJuris').value = item.juris;
  document.getElementById('fTrap').value = item.trap;
  modal.classList.remove('hidden');
};

document.getElementById('btnAddArticle').addEventListener('click', () => {
  articleForm.reset();
  document.getElementById('editId').value = '';
  document.getElementById('modalTitle').textContent = 'Cadastrar Novo Artigo';
  modal.classList.remove('hidden');
});

document.getElementById('closeModal').addEventListener('click', () => modal.classList.add('hidden'));
document.getElementById('cancelModal').addEventListener('click', () => modal.classList.add('hidden'));

articleForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const editId = document.getElementById('editId').value;
  const payload = {
    subject: document.getElementById('fSubject').value.trim(),
    law: document.getElementById('fLaw').value.trim(),
    article: document.getElementById('fArticle').value.trim(),
    priority: document.getElementById('fPriority').value,
    text: document.getElementById('fText').value.trim(),
    juris: document.getElementById('fJuris').value.trim(),
    trap: document.getElementById('fTrap').value.trim()
  };

  if (editId) {
    const idx = articles.findIndex(a => a.id === editId);
    articles[idx] = { ...articles[idx], ...payload };
  } else {
    articles.unshift({
      id: Date.now().toString(),
      ...payload,
      readCount: 0,
      lastRead: null
    });
  }

  modal.classList.add('hidden');
  saveArticles();
});

btnToggleStudyMode.addEventListener('click', () => {
  studyMode = !studyMode;
  document.body.classList.toggle('study-mode', studyMode);
  btnToggleStudyMode.classList.toggle('active', studyMode);
  btnToggleStudyMode.textContent = `Modo Teste Ativo: ${studyMode ? 'ON (Clique nas tarjas)' : 'OFF'}`;
});

// Exportar e Importar JSON
document.getElementById('btnExport').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(articles, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vade-mecum-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
});

document.getElementById('importFile').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const imported = JSON.parse(ev.target.result);
      if (Array.isArray(imported)) {
        articles = imported;
        saveArticles();
        alert('Backup importado com sucesso!');
      }
    } catch {
      alert('Arquivo JSON inválido.');
    }
  };
  reader.readAsText(file);
});

searchInput.addEventListener('input', render);
subjectFilter.addEventListener('change', render);
priorityFilter.addEventListener('change', render);

render();
