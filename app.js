const STORAGE_KEY = 'vade_mecum_ordenado_v3';

const DEFAULT_ARTICLES = [
  // ================= CONSTITUIÇÃO FEDERAL (EM ORDEM: 1 -> 5 -> 37) =================
  {
    id: 'cf-1',
    order: 1,
    category: 'Constituição Federal',
    law: 'CF/88',
    article: 'Art. 1º — Fundamentos da República Federativa do Brasil',
    text: 'A República Federativa do Brasil forma-se pela **UNIÃO INDISSOLÚVEL** dos Estados, Municípios e do Distrito Federal, constituindo-se em **ESTADO DEMOCRÁTICO DE DIREITO** e tendo como fundamentos: **SOBERANIA**, **CIDADANIA**, **DIGNIDADE DA PESSOA HUMANA**, **VALORES SOCIAIS DO TRABALHO E DA LIVRE INICIATIVA** e **PLURALISMO POLÍTICO**. Todo poder emana do povo, exercido diretamente ou por representantes.',
    juris: '• STF: A dignidade da pessoa humana e os fundamentos do art. 1º orientam o controle de constitucionalidade e a proteção de direitos fundamentais, sem afastar restrições legítimas previstas na própria Constituição.\n• STF (Tema 987): A preservação da ordem constitucional e a proteção de direitos fundamentais fundamentam a atuação estatal dentro dos limites legais.',
    trap: 'Mnemônico clássico: SO-CI-DI-VA-PLU (Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político).',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cf-5',
    order: 5,
    category: 'Constituição Federal',
    law: 'CF/88',
    article: 'Art. 5º, XI, XVI, XLII, XLIII e XLIV — Direitos e Garantias Fundamentais',
    text: 'A casa é asilo inviolável, sendo vedado o ingresso **SEM CONSENTIMENTO DO MORADOR**, salvo em caso de **FLAGRANTE DELITO**, **DESASTRE**, **PRESTAÇÃO DE SOCORRO** ou, durante o **DIA**, por **ORDEM JUDICIAL**. O direito de reunião exige **PRÉVIO AVISO**, sem necessidade de autorização. São inafiançáveis e imprescritíveis o **RACISMO** e a ação de grupos armados contra a ordem constitucional; são inafiançáveis e insuscetíveis de graça ou anistia **TORTURA**, **TRÁFICO**, **TERRORISMO** e **HEDIONDOS**.',
    juris: '• STF (Tema 280): O ingresso forçado em domicílio sem mandado judicial exige fundadas razões justificadas a posteriori.\n• STF (ADO 26 e MI 4733): Condutas homofóbicas e transfóbicas enquadram-se no âmbito de proteção penal equiparado ao racismo.\n• STF (HC 154.248): A injúria racial possui natureza imprescritível e inafiançável.',
    trap: 'Ordem judicial = SOMENTE durante o dia. Reunião = PRÉVIO AVISO (não é autorização). 3TH não é imprescritível.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cf-37',
    order: 37,
    category: 'Constituição Federal',
    law: 'CF/88',
    article: 'Art. 37, § 6º — Responsabilidade Civil da Administração Pública',
    text: 'Pessoas jurídicas de direito público e de direito privado prestadoras de serviço público respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o **DIREITO DE REGRESSO** contra o responsável nos casos de **DOLO OU CULPA**.',
    juris: '• STF (Tema 940): A ação indenizatória deve ser proposta contra o Estado ou prestadora de serviço público, sendo parte ilegítima o agente público causador do dano.\n• STF (Tema 366): Pessoas jurídicas de direito privado prestadoras de serviço público respondem objetivamente tanto em relação a usuários quanto a não usuários.',
    trap: 'Vítima não processa diretamente o servidor; direito de regresso exige DOLO OU CULPA (responsabilidade subjetiva do agente).',
    readCount: 0,
    lastRead: null
  },

  // ================= CÓDIGO PENAL (EM ORDEM: 14 -> 15 -> 16 -> 23 -> 25 -> 155) =================
  {
    id: 'cp-14',
    order: 14,
    category: 'Código Penal',
    law: 'Código Penal',
    article: 'Art. 14 — Crime Consumado e Tentado',
    text: 'Diz-se **CONSUMADO** quando reúne todos os elementos do tipo legal, e **TENTADO** quando iniciada a execução não se consuma por **CIRCUNSTÂNCIAS ALHEIAS À VONTADE DO AGENTE**. Salvo disposição em contrário, a tentativa reduz a pena de ==UM A DOIS TERÇOS==.',
    juris: '• STJ: A fração de redução na tentativa (1/3 a 2/3) varia conforme o iter criminis percorrido: quanto mais próximo da consumação, menor a redução.\n• Súmula 567-STJ: Vigilância eletrônica ou segurança em estabelecimento comercial, por si só, não torna o furto crime impossível.',
    trap: 'Crimes culposos, contravenções penais e crimes omissivos próprios não admitem tentativa.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cp-15',
    order: 15,
    category: 'Código Penal',
    law: 'Código Penal',
    article: 'Art. 15 — Desistência Voluntária e Arrependimento Eficaz',
    text: 'Se o agente **VOLUNTARIAMENTE** desiste de prosseguir na execução ou impede a produção do resultado, responde **APENAS PELOS ATOS JÁ PRATICADOS**.',
    juris: '• STJ: A desistência voluntária e o arrependimento eficaz afastam a tipicidade da tentativa do crime inicialmente visado, subsistindo apenas eventuais delitos já consumados no percurso.',
    trap: 'Exige VOLUNTARIEDADE (não precisa ser espontânea). Ex.: "posso prosseguir, mas não quero".',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cp-16',
    order: 16,
    category: 'Código Penal',
    law: 'Código Penal',
    article: 'Art. 16 — Arrependimento Posterior',
    text: 'Em crimes cometidos **SEM VIOLÊNCIA OU GRAVE AMEAÇA**, se o dano é reparado ou a coisa restituída até o **RECEBIMENTO DA DENÚNCIA OU QUEIXA**, por ato **VOLUNTÁRIO**, a pena é reduzida de ==UM A DOIS TERÇOS==.',
    juris: '• STJ: A reparação integral deve ocorrer antes do recebimento da peça acusatória para gerar a causa especial de diminuição de pena.',
    trap: 'Se houver violência ou grave ameaça à pessoa (como no roubo), não cabe arrependimento posterior.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cp-23',
    order: 23,
    category: 'Código Penal',
    law: 'Código Penal',
    article: 'Art. 23 — Causas Excludentes de Ilicitude',
    text: 'Não há crime quando o fato é praticado em **ESTADO DE NECESSIDADE**, **LEGÍTIMA DEFESA**, **ESTRITO CUMPRIMENTO DE DEVER LEGAL** ou **EXERCÍCIO REGULAR DE DIREITO**. O excesso, doloso ou culposo, é punível.',
    juris: '• STF / STJ: Presente excludente de ilicitude, afasta-se a antijuridicidade da conduta, não havendo crime.',
    trap: 'O agente responde pelo excesso quando ultrapassa os limites necessários da causa justificante.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cp-25',
    order: 25,
    category: 'Código Penal',
    law: 'Código Penal',
    article: 'Art. 25 — Legítima Defesa',
    text: 'Configura legítima defesa quem, usando **MODERADAMENTE** dos **MEIOS NECESSÁRIOS**, repele **INJUSTA AGRESSÃO**, **ATUAL OU IMINENTE**, a direito próprio ou alheio. Aplica-se também ao agente de segurança pública que repele agressão ou risco a refém durante crimes.',
    juris: '• STF (ADPF 779): É inconstitucional invocar a chamada "legítima defesa da honra" em crimes de violência contra a mulher.',
    trap: 'Agressão deve ser ATUAL OU IMINENTE (nunca mera suposição futura ou vingança passada).',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cp-155',
    order: 155,
    category: 'Código Penal',
    law: 'Código Penal',
    article: 'Art. 155 — Furto Simples, Noturno e Qualificado',
    text: 'Subtrair coisa alheia móvel tem pena de reclusão de ==UM A QUATRO ANOS== e multa, aumentada de ==UM TERÇO== no repouso noturno. Qualifica-se (reclusão de ==DOIS A OITO ANOS==) com rompimento de obstáculo, abuso de confiança, fraude, escalada, destreza, chave falsa ou concurso de duas ou mais pessoas; no furto mediante fraude por **DISPOSITIVO ELETRÔNICO**, a reclusão é de ==QUATRO A OITO ANOS==.',
    juris: '• STJ (Tema 1087): A causa de aumento do repouso noturno é aplicável também ao furto qualificado.\n• Súmula 442-STJ: Não se aplica ao furto qualificado pelo concurso de agentes a majorante do roubo.',
    trap: 'Furto eletrônico qualificado tem pena mínima de 4 anos (maior que a do furto qualificado comum, que começa em 2 anos).',
    readCount: 0,
    lastRead: null
  },

  // ================= PROCESSO PENAL (EM ORDEM: 10 -> 158.1 -> 302 -> 310 -> 312) =================
  {
    id: 'cpp-10',
    order: 10,
    category: 'Processo Penal',
    law: 'CPP',
    article: 'Art. 10 — Prazo para Encerramento do Inquérito Policial',
    text: 'O inquérito deve encerrar em ==DEZ DIAS== se o indiciado estiver preso (em flagrante ou preventivamente, contado da execução da prisão) ou em ==TRINTA DIAS== se estiver solto, podendo o juiz deferir prorrogação/devolução quando cabível.',
    juris: '• STF (ADIs 6298, 6299, 6300 e 6305): O juiz das garantias pode prorrogar o prazo do investigado preso por até ==QUINZE DIAS==, uma única vez, mediante representação da autoridade policial e oitiva do Ministério Público.\n• Súmula 524-STF: Arquivado o inquérito por despacho judicial a requerimento do MP, a ação penal não se inicia sem novas provas.',
    trap: 'Prazo de preso no CPP comum é de 10 dias (não se confunde com leis especiais, como Lei de Drogas).',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cpp-158-a',
    order: 158.1,
    category: 'Processo Penal',
    law: 'CPP',
    article: 'Art. 158-A — Cadeia de Custódia da Prova',
    text: 'Abrange o conjunto de procedimentos para manter e documentar a **HISTÓRIA CRONOLÓGICA DO VESTÍGIO**, rastreando posse e manuseio desde o **RECONHECIMENTO** até o **DESCARTE**, iniciando-se com a **PRESERVAÇÃO DO LOCAL DE CRIME** ou detecção do vestígio.',
    juris: '• STJ: Eventual inobservância de etapas da cadeia de custódia não acarreta nulidade automática da prova, devendo o juiz aferir a confiabilidade e integridade do vestígio no caso concreto.',
    trap: 'Início da cadeia de custódia ocorre na preservação do local de crime ou no primeiro procedimento policial/pericial que detecta o vestígio.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cpp-302',
    order: 302,
    category: 'Processo Penal',
    law: 'CPP',
    article: 'Art. 302 — Hipóteses de Flagrante Delito',
    text: 'Considera-se em flagrante quem está **COMETENDO** a infração, **ACABA DE COMETÊ-LA**, é **PERSEGUIDO LOGO APÓS** em situação que faça presumir autoria, ou é **ENCONTRADO LOGO DEPOIS** com instrumentos, armas, objetos ou papéis que façam presumir autoria.',
    juris: '• STJ: A perseguição logo após não exige marco fixo em horas, mas continuidade razoável e nexo com o fato delituoso.\n• Súmula 145-STF: Preparação do flagrante pela polícia que torna impossível a consumação configura crime impossível.',
    trap: 'Incisos I e II = flagrante próprio; III = impróprio; IV = presumido.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cpp-310',
    order: 310,
    category: 'Processo Penal',
    law: 'CPP',
    article: 'Art. 310 — Audiência de Custódia e Medidas após o Flagrante',
    text: 'Recebido o auto de prisão em flagrante, o juiz deve promover **AUDIÊNCIA DE CUSTÓDIA** em até ==VINTE E QUATRO HORAS== da prisão, com defesa e Ministério Público, podendo relaxar prisão ilegal, converter em preventiva (se insuficientes as cautelares) ou conceder liberdade provisória.',
    juris: '• STF: A realização da audiência de custódia é garantia fundamental vinculada ao controle de legalidade da prisão e à prevenção de tortura ou maus-tratos.',
    trap: 'A conversão de flagrante em preventiva exige demonstração de que medidas cautelares diversas são inadequadas ou insuficientes.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cpp-312',
    order: 312,
    category: 'Processo Penal',
    law: 'CPP',
    article: 'Art. 312 — Requisitos e Fundamentos da Prisão Preventiva',
    text: 'Cabe prisão preventiva para garantia da **ORDEM PÚBLICA**, **ORDEM ECONÔMICA**, **INSTRUÇÃO CRIMINAL** ou **APLICAÇÃO DA LEI PENAL**, quando houver **PROVA DA EXISTÊNCIA DO CRIME**, **INDÍCIO SUFICIENTE DE AUTORIA** e **PERIGO GERADO PELO ESTADO DE LIBERDADE**.',
    juris: '• STF: É vedada a decretação da prisão preventiva de ofício pelo juiz, exigindo-se requerimento das partes ou representação da autoridade policial.\n• STF: A fundamentação demanda elementos concretos e contemporâneos, não bastando gravidade abstrata.',
    trap: 'Exige PROVA da existência do crime e INDÍCIO suficiente de autoria (além do periculum libertatis).',
    readCount: 0,
    lastRead: null
  },

  // ================= CÓDIGO CIVIL (EM ORDEM: 2 -> 3 -> 4 -> 186 -> 205 -> 206 -> 927) =================
  {
    id: 'cc-2',
    order: 2,
    category: 'Código Civil',
    law: 'Código Civil',
    article: 'Art. 2º — Início da Personalidade e Direitos do Nascituro',
    text: 'A personalidade civil começa do **NASCIMENTO COM VIDA**, mas a lei põe a salvo, desde a **CONCEPÇÃO**, os direitos do nascituro.',
    juris: '• STJ: O nascituro tem legitimidade para pleitear alimentos gravídicos e indenização por danos morais em hipóteses reconhecidas pela jurisprudência.',
    trap: 'Nascimento com vida marca o início da personalidade; direitos do nascituro são resguardados desde a concepção.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cc-3',
    order: 3,
    category: 'Código Civil',
    law: 'Código Civil',
    article: 'Art. 3º — Incapacidade Absoluta',
    text: 'São absolutamente incapazes de exercer pessoalmente os atos da vida civil apenas os **MENORES DE ==DEZESSEIS ANOS==**.',
    juris: '• Lei 13.146/2015 (Estatuto da Pessoa com Deficiência): Alterou o regime de incapacidades, restringindo a incapacidade absoluta aos menores de 16 anos.',
    trap: 'Maiores de 16 anos não são mais absolutamente incapazes no Código Civil.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cc-4',
    order: 4,
    category: 'Código Civil',
    law: 'Código Civil',
    article: 'Art. 4º — Incapacidade Relativa',
    text: 'São relativamente incapazes os maiores de ==DEZESSEIS== e menores de ==DEZOITO ANOS==, **ÉBRIOS HABITUAIS**, **VICIADOS EM TÓXICO**, quem por causa transitória ou permanente não puder **EXPRIMIR VONTADE** e **PRÓDIGOS**.',
    juris: '• STJ: A incapacidade relativa exige assistência nos atos da vida civil, sob pena de anulabilidade quando cabível.',
    trap: 'Pródigo tem incapacidade relativa restrita a atos de natureza patrimonial/econômica.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cc-186',
    order: 186,
    category: 'Código Civil',
    law: 'Código Civil',
    article: 'Art. 186 — Ato Ilícito',
    text: 'Comete ato ilícito quem, por **AÇÃO OU OMISSÃO VOLUNTÁRIA**, **NEGLIGÊNCIA OU IMPRUDÊNCIA**, viola direito e causa dano a outrem, ainda que **EXCLUSIVAMENTE MORAL**.',
    juris: '• Súmula 37-STJ: São cumuláveis as indenizações por dano material e dano moral oriundos do mesmo fato.\n• Súmula 387-STJ: É lícita a cumulação de dano estético e dano moral.',
    trap: 'Dano exclusivamente moral já configura ato ilícito indenizável.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cc-205',
    order: 205,
    category: 'Código Civil',
    law: 'Código Civil',
    article: 'Art. 205 — Prazo Geral de Prescrição',
    text: 'A prescrição ocorre em ==DEZ ANOS== quando a lei não fixar prazo menor.',
    juris: '• STJ (EREsp 1.281.594): Aplica-se o prazo decenal do art. 205 às pretensões de reparação civil decorrentes de inadimplemento contratual.',
    trap: 'Prazo geral de prescrição no Código Civil é de 10 anos (não 20 anos como no Código de 1916).',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cc-206',
    order: 206,
    category: 'Código Civil',
    law: 'Código Civil',
    article: 'Art. 206 — Prazos Especiais de Prescrição',
    text: 'Prescrevem em ==UM ANO== pretensões ligadas a seguro e hospedagem; em ==DOIS ANOS== prestações alimentares; em ==TRÊS ANOS== **REPARAÇÃO CIVIL** (extracontratual) e **ENRIQUECIMENTO SEM CAUSA**; em ==CINCO ANOS== cobrança de dívidas líquidas em instrumento público ou particular.',
    juris: '• STJ: O prazo trienal de reparação civil (art. 206, § 3º, V) incide na responsabilidade civil extracontratual.',
    trap: 'Alimentos vencidos = 2 anos; reparação civil extracontratual = 3 anos; dívida líquida em título/instrumento = 5 anos.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'cc-927',
    order: 927,
    category: 'Código Civil',
    law: 'Código Civil',
    article: 'Art. 927 — Dever de Reparar e Responsabilidade Objetiva',
    text: 'Quem causa dano por ato ilícito fica obrigado a repará-lo, havendo obrigação de reparar **INDEPENDENTEMENTE DE CULPA** nos casos previstos em lei ou quando a atividade implicar **RISCO** aos direitos de outrem.',
    juris: '• STJ: A teoria do risco da atividade exige análise objetiva do risco inerente ao exercício habitual da atividade econômica/social.',
    trap: 'Parágrafo único consagra a cláusula geral de responsabilidade objetiva pelo risco da atividade.',
    readCount: 0,
    lastRead: null
  },

  // ================= LEGISLAÇÃO PENAL ESPECIAL (EM ORDEM: Drogas 28/33 -> Hediondos 1 -> Tortura 1 -> JECrim 61/89) =================
  {
    id: 'leg-drogas-28',
    order: 1,
    category: 'Legislação Penal',
    law: 'Lei 11.343/2006 (Drogas)',
    article: 'Art. 28 — Porte de Drogas para Consumo Pessoal',
    text: 'Adquirir, guardar, transportar ou trazer consigo drogas para **CONSUMO PESSOAL** sujeita a **ADVERTÊNCIA**, **PRESTAÇÃO DE SERVIÇOS À COMUNIDADE** ou **MEDIDA EDUCATIVA**, sem imposição de pena privativa de liberdade.',
    juris: '• STF (RE 635.659): Reconheceu a ilicitude administrativa do porte de maconha para consumo próprio, com parâmetro quantitativo orientador de 40g ou 6 plantas fêmeas, sem prejuízo de aferição judicial.',
    trap: 'Art. 28 nunca admite pena privativa de liberdade.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'leg-drogas-33',
    order: 2,
    category: 'Legislação Penal',
    law: 'Lei 11.343/2006 (Drogas)',
    article: 'Art. 33, § 4º — Tráfico Privilegiado',
    text: 'Na condenação por tráfico do caput ou § 1º, a pena pode ser reduzida de ==UM SEXTO A DOIS TERÇOS== se o agente for **PRIMÁRIO**, de **BONS ANTECEDENTES**, não se dedicar a **ATIVIDADES CRIMINOSAS** e não integrar **ORGANIZAÇÃO CRIMINOSA**.',
    juris: '• Súmula Vinculante 59: Preenchidos os requisitos do tráfico privilegiado sem vetores negativos na primeira fase, impõem-se regime aberto e substituição por restritiva de direitos quando cabíveis.\n• STF (Tema 600): O tráfico privilegiado não se equipara a crime hediondo.',
    trap: 'Tráfico privilegiado NÃO é hediondo e não se afasta apenas por inquéritos/ações em curso.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'leg-hediondos-1',
    order: 3,
    category: 'Legislação Penal',
    law: 'Lei 8.072/1990 (Hediondos)',
    article: 'Art. 1º — Rol de Crimes Hediondos',
    text: 'São hediondos, consumados ou tentados, os crimes elencados no rol legal do art. 1º, como **HOMICÍDIO** em atividade de grupo de extermínio e **HOMICÍDIO QUALIFICADO**, **ROUBO** com restrição de liberdade, emprego de **ARMA DE FOGO** ou resultado lesão grave/morte, **EXTORSÃO QUALIFICADA**, **ESTUPRO** e **ESTUPRO DE VULNERÁVEL**.',
    juris: '• STF / STJ: O rol de crimes hediondos é taxativo (reserva legal).\n• STJ: Homicídio qualificado-privilegiado não é hediondo; roubo com arma branca não integra o rol do art. 1º.',
    trap: 'Rol é taxativo em lei; homicídio simples fora de grupo de extermínio não é hediondo.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'leg-tortura-1',
    order: 4,
    category: 'Legislação Penal',
    law: 'Lei 9.455/1997 (Tortura)',
    article: 'Art. 1º — Crime de Tortura e Omissão',
    text: 'Configura tortura constranger alguém com violência ou grave ameaça a **SOFRIMENTO FÍSICO OU MENTAL** para obter informação/confissão, provocar crime ou discriminação racial/religiosa, ou submeter quem está sob **GUARDA, PODER OU AUTORIDADE** a intenso sofrimento como castigo. A **OMISSÃO** de quem tinha dever de evitar ou apurar tem detenção de ==UM A QUATRO ANOS==; agente público aumenta de ==UM SEXTO A UM TERÇO==.',
    juris: '• STJ: A omissão do art. 1º, § 2º não se confunde com a prática direta da tortura.\n• STF: Declarou inconstitucional a imposição de regime inicial fechado obrigatório do § 7º.',
    trap: 'Omissão punida com detenção de 1 a 4 anos não tem a mesma disciplina da tortura comissiva.',
    readCount: 0,
    lastRead: null
  },
  {
    id: 'leg-jec-61',
    order: 5,
    category: 'Legislação Penal',
    law: 'Lei 9.099/1995 (Juizados Especiais)',
    article: 'Art. 61 e Art. 89 — Menor Potencial Ofensivo e Suspensão do Processo',
    text: 'São infrações de menor potencial ofensivo as **CONTRAVENÇÕES** e os crimes com pena máxima até ==DOIS ANOS==, cumulada ou não com multa. Crimes com pena mínima igual ou inferior a ==UM ANO== admitem suspensão condicional do processo por ==DOIS A QUATRO ANOS==, preenchidos os requisitos legais.',
    juris: '• Súmula 536-STJ: Transação penal e suspensão condicional do processo não se aplicam aos crimes sujeitos à Lei Maria da Penha.\n• Súmula 243-STJ: Afasta-se a suspensão do processo em concurso de crimes quando a soma das penas mínimas ultrapassar 1 ano.',
    trap: 'Menor potencial ofensivo = pena MÁXIMA ≤ 2 anos. Suspensão condicional do processo = pena MÍNIMA ≤ 1 ano.',
    readCount: 0,
    lastRead: null
  }
];

let articles = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_ARTICLES;
let activeCategory = 'TODOS';
let searchQuery = '';
let onlyDue = false;
let currentIndex = 0;
let studyMode = false;

const CATEGORIES = [
  'TODOS',
  'Constituição Federal',
  'Código Penal',
  'Processo Penal',
  'Código Civil',
  'Legislação Penal'
];

const lawTabs = document.getElementById('lawTabs');
const searchInput = document.getElementById('searchInput');
const articleJumpSelect = document.getElementById('articleJumpSelect');
const singleArticleContainer = document.getElementById('singleArticleContainer');
const headerProgress = document.getElementById('headerProgress');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const btnMarkRead = document.getElementById('btnMarkRead');
const btnToggleStudyMode = document.getElementById('btnToggleStudyMode');

function sortArticlesSequentially(list) {
  return [...list].sort((a, b) => {
    const catCmp = a.category.localeCompare(b.category, 'pt-BR');
    if (catCmp !== 0) return catCmp;
    const lawCmp = a.law.localeCompare(b.law, 'pt-BR');
    if (lawCmp !== 0) return lawCmp;
    return (Number(a.order) || 0) - (Number(b.order) || 0);
  });
}

function saveState() {
  articles = sortArticlesSequentially(articles);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  render();
}

function isDue(lastRead) {
  if (!lastRead) return false;
  return (Date.now() - new Date(lastRead).getTime()) / 86400000 >= 15;
}

function getFilteredArticles() {
  const ordered = sortArticlesSequentially(articles);
  return ordered.filter(item => {
    const matchCat = activeCategory === 'TODOS' || item.category === activeCategory;
    const matchDue = !onlyDue || isDue(item.lastRead);
    const q = searchQuery.toLowerCase().trim();
    const matchQuery = !q ||
      item.article.toLowerCase().includes(q) ||
      item.law.toLowerCase().includes(q) ||
      item.text.toLowerCase().includes(q) ||
      item.juris.toLowerCase().includes(q);
    return matchCat && matchDue && matchQuery;
  });
}

function formatLawText(raw) {
  return raw
    .replace(/\*\*(.*?)\*\*/g, '<span class="kw-highlight">$1</span>')
    .replace(/==(.*?)==/g, '<span class="deadline-highlight">$1</span>');
}

function renderTabs() {
  lawTabs.innerHTML = CATEGORIES.map(cat => `
    <button class="tab-pill ${activeCategory === cat ? 'active' : ''}" onclick="selectCategory('${cat}')">
      ${cat}
    </button>
  `).join('');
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
    <option value="${idx}">${item.article.split('—')[0].trim()} (${item.law})</option>
  `).join('');

  if (list.length === 0) {
    headerProgress.textContent = '0 artigos';
    singleArticleContainer.innerHTML = `
      <div class="article-card" style="text-align:center; padding: 2.5rem 1rem;">
        <p style="color:#64748b; margin-bottom:1rem;">Nenhum artigo encontrado neste filtro.</p>
        <button class="btn btn-primary" onclick="resetFilters()">Limpar Filtros</button>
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
  headerProgress.textContent = `Artigo ${currentIndex + 1} de ${list.length} (Ordem)`;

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
          <span class="badge badge-cat">${item.category}</span>
          <span class="badge badge-law">${item.law}</span>
          ${due ? '<span class="badge badge-due">⏰ Revisar (15d+)</span>' : ''}
        </div>
        <div class="card-edit-btns">
          <button class="mini-btn" onclick="openEditModal('${item.id}')">Editar</button>
          <button class="mini-btn" onclick="deleteArticle('${item.id}')">Excluir</button>
        </div>
      </div>

      <h2 class="article-heading">${item.article}</h2>

      <div class="law-body" onclick="toggleReveal(event)">${formatLawText(item.text)}</div>

      <div class="flow-arrow-bar">
        <button class="btn-arrow-next" onclick="goNext()" ${!hasNext ? 'disabled' : ''}>
          ${hasNext ? 'Seguir para o próximo artigo ➜' : 'Fim desta sequência'}
        </button>
      </div>

      ${item.juris ? `
        <section class="juris-section">
          <h3>⚖️ Jurisprudência Cobrada (STF / STJ / Súmulas)</h3>
          <div class="juris-text">${item.juris}</div>
        </section>
      ` : ''}

      ${item.trap ? `
        <section class="trap-section">
          <strong>🎯 PEGADINHA DE BANCA:</strong> ${item.trap}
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

window.selectCategory = function(cat) {
  activeCategory = cat;
  currentIndex = 0;
  render();
};

window.resetFilters = function() {
  activeCategory = 'TODOS';
  searchQuery = '';
  onlyDue = false;
  searchInput.value = '';
  document.getElementById('onlyDueCheckbox').checked = false;
  currentIndex = 0;
  render();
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

document.getElementById('btnMenu').addEventListener('click', () => {
  document.getElementById('settingsModal').classList.remove('hidden');
});

document.getElementById('btnAddArticle').addEventListener('click', () => {
  document.getElementById('articleForm').reset();
  document.getElementById('editId').value = '';
  document.getElementById('modalTitle').textContent = 'Cadastrar Artigo';
  document.getElementById('articleModal').classList.remove('hidden');
});

document.querySelectorAll('.close-modal').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.close).classList.add('hidden');
  });
});

window.openEditModal = function(id) {
  const item = articles.find(a => a.id === id);
  if (!item) return;
  document.getElementById('modalTitle').textContent = 'Editar Artigo';
  document.getElementById('editId').value = item.id;
  document.getElementById('fCategory').value = item.category;
  document.getElementById('fLaw').value = item.law;
  document.getElementById('fOrder').value = item.order || 1;
  document.getElementById('fArticle').value = item.article;
  document.getElementById('fText').value = item.text;
  document.getElementById('fJuris').value = item.juris;
  document.getElementById('fTrap').value = item.trap;
  document.getElementById('articleModal').classList.remove('hidden');
};

window.deleteArticle = function(id) {
  if (confirm('Excluir este artigo?')) {
    articles = articles.filter(a => a.id !== id);
    saveState();
  }
};

document.getElementById('articleForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const editId = document.getElementById('editId').value;
  const data = {
    category: document.getElementById('fCategory').value,
    law: document.getElementById('fLaw').value.trim(),
    order: parseFloat(document.getElementById('fOrder').value) || 0,
    article: document.getElementById('fArticle').value.trim(),
    text: document.getElementById('fText').value.trim(),
    juris: document.getElementById('fJuris').value.trim(),
    trap: document.getElementById('fTrap').value.trim()
  };

  if (editId) {
    const idx = articles.findIndex(a => a.id === editId);
    articles[idx] = { ...articles[idx], ...data };
  } else {
    articles.push({ id: Date.now().toString(), ...data, readCount: 0, lastRead: null });
    activeCategory = data.category;
    currentIndex = 0;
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
  a.download = `vade-ordenado-${new Date().toISOString().slice(0,10)}.json`;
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
        articles = sortArticlesSequentially(parsed);
        currentIndex = 0;
        saveState();
        alert('Backup importado e ordenado!');
      }
    } catch {
      alert('JSON inválido.');
    }
  };
  reader.readAsText(file);
});

document.getElementById('btnResetDefault').addEventListener('click', () => {
  if (confirm('Restaurar o banco ordenado original?')) {
    articles = sortArticlesSequentially(DEFAULT_ARTICLES);
    currentIndex = 0;
    saveState();
  }
});

articles = sortArticlesSequentially(articles);
render();
