/* Conteúdo do app: treinos, exercícios, alimentos e regras. Edite aqui para mudar o plano. */
const EX = {
  bike: {
    n: "Bicicleta",
    fig: "bike",
    m: "Aquecimento",
    p: [
      "Ajuste o banco na altura do quadril.",
      "Pedale leve, sem ficar ofegante.",
      "Aumente um pouco o ritmo nos últimos 2 minutos.",
    ],
    c: "O joelho não deve esticar totalmente embaixo.",
  },
  leg: {
    n: "Leg press 45°",
    fig: "leg",
    m: "Coxas e glúteos",
    p: [
      "Apoie as costas inteiras no banco e os pés na largura do quadril.",
      "Solte a trava e desça a plataforma devagar.",
      "Desça até o joelho formar um ângulo de 90 graus.",
      "Empurre com o pé inteiro, sem dar tranco.",
    ],
    c: "Não tire o quadril do banco e não trave os joelhos em cima.",
    d: {
      joelho: "Troque por cadeira flexora e elevação pélvica.",
      lombar: "Desça menos, só até onde o quadril fica colado no banco.",
    },
  },
  extuni: {
    n: "Cadeira extensora com uma perna",
    fig: "extuni",
    m: "Frente da coxa",
    p: [
      "Sente com as costas no encosto e o rolo acima do pé.",
      "Estique uma perna até em cima e segure 1 segundo.",
      "Desça devagar.",
      "Faça todas de um lado e troque de perna.",
    ],
    c: "Segure nos apoios e não levante o quadril.",
    d: { joelho: "Use carga leve e suba só até onde não dói. Se doer, pule." },
  },
  ext: {
    n: "Cadeira extensora",
    fig: "ext",
    m: "Frente da coxa",
    p: [
      "Agora com as duas pernas, na mesma posição.",
      "Estique até em cima e contraia a coxa.",
      "Desça devagar, sem soltar o peso.",
    ],
    c: "Diminua a carga se precisar dar impulso.",
    d: { joelho: "Use carga leve e suba só até onde não dói. Se doer, pule." },
  },
  hack: {
    n: "Agachamento no hack",
    fig: "hack",
    m: "Coxas e glúteos",
    p: [
      "Encoste as costas e os ombros no apoio.",
      "Pés um pouco à frente, na largura dos ombros.",
      "Desça até a coxa ficar paralela à plataforma.",
      "Suba empurrando com o pé inteiro.",
    ],
    c: "O joelho acompanha a ponta do pé e nunca cai para dentro.",
    d: {
      joelho: "Troque por cadeira flexora e elevação pélvica.",
      lombar: "Troque por leg press com descida curta.",
    },
  },
  abd: {
    n: "Cadeira abdutora",
    fig: "abd",
    m: "Lateral do glúteo",
    p: [
      "Sente com as costas apoiadas e os joelhos por dentro das almofadas.",
      "Abra as pernas até o máximo confortável.",
      "Segure 1 segundo aberto.",
      "Feche devagar, sem bater os pesos.",
    ],
    c: "Não jogue o tronco para trás para ganhar impulso.",
  },
  stiff: {
    n: "Stiff",
    fig: "stiff",
    m: "Posterior da coxa e glúteos",
    p: [
      "Em pé, segure a barra ou os halteres na frente das coxas.",
      "Joelhos levemente dobrados.",
      "Leve o quadril para trás e desça o peso rente às pernas.",
      "Desça até sentir alongar atrás da coxa e suba contraindo o glúteo.",
    ],
    c: "As costas ficam retas o tempo todo. Se curvar, desça menos.",
    d: { lombar: "Troque por mesa flexora e elevação pélvica." },
  },
  flex: {
    n: "Mesa flexora",
    fig: "flex",
    m: "Posterior da coxa",
    p: [
      "Deite de barriga para baixo, com o rolo acima do calcanhar.",
      "Dobre os joelhos trazendo o rolo em direção ao glúteo.",
      "Segure 1 segundo em cima.",
      "Desça devagar.",
    ],
    c: "Não tire o quadril da mesa.",
    d: { lombar: "Prefira a cadeira flexora, sentada." },
  },
  pantpe: {
    n: "Panturrilha em pé",
    fig: "pantpe",
    m: "Panturrilhas",
    p: [
      "Apoie a ponta dos pés no degrau.",
      "Desça o calcanhar até alongar.",
      "Suba o máximo que conseguir e segure 1 segundo.",
    ],
    c: "Movimento completo e lento vale mais que carga alta.",
  },
  pantsen: {
    n: "Panturrilha sentada no aparelho",
    fig: "pantsen",
    m: "Panturrilhas",
    p: [
      "Sente e encaixe os joelhos embaixo da almofada.",
      "Ponta dos pés no apoio e calcanhar livre.",
      "Desça o calcanhar e depois suba o máximo.",
    ],
    c: "Não balance o corpo.",
  },
  cardio: {
    n: "Cardio",
    fig: "cardio",
    m: "Condicionamento",
    p: [
      "Escolha escada, esteira, elíptico ou bicicleta.",
      "Mantenha um ritmo em que ainda dá para conversar.",
      "Diminua nos últimos 3 minutos.",
    ],
    c: "Pare se sentir tontura, dor no peito ou falta de ar fora do normal.",
  },
  voador: {
    n: "Voador",
    fig: "voador",
    m: "Peito, aquecimento",
    p: [
      "Sente com as costas no encosto e os braços na altura do peito.",
      "Feche os braços na frente do corpo.",
      "Abra devagar.",
    ],
    c: "É aquecimento: use carga bem leve.",
    d: { ombro: "Abra menos, sem passar da linha do corpo." },
  },
  cruc: {
    n: "Crucifixo com halteres",
    fig: "cruc",
    m: "Peito",
    p: [
      "Deite no banco com um halter em cada mão, em cima do peito.",
      "Abra os braços com o cotovelo levemente dobrado.",
      "Desça até a altura do peito.",
      "Suba como se fosse abraçar uma árvore.",
    ],
    c: "Não deixe o cotovelo passar muito da linha do banco.",
    v: "Vista de cima",
    d: { ombro: "Faça no voador, abrindo menos." },
  },
  sup45: {
    n: "Supino 45° com halteres",
    fig: "sup45",
    m: "Parte de cima do peito",
    p: [
      "Banco inclinado e um halter em cada mão, ao lado do peito.",
      "Empurre para cima até quase esticar os braços.",
      "Desça devagar até o peito.",
    ],
    c: "Mantenha os pés firmes no chão.",
    d: {
      ombro: "Troque por supino na máquina com pegada neutra e descida curta.",
    },
  },
  supdec: {
    n: "Supino declinado na máquina",
    fig: "supdec",
    m: "Parte de baixo do peito",
    p: [
      "Sente na máquina articulada com as costas apoiadas.",
      "Mãos na linha da parte de baixo do peito.",
      "Empurre para a frente até quase esticar.",
      "Volte devagar.",
    ],
    c: "Não desencoste as costas do banco.",
    d: { ombro: "Use pegada neutra e volte só até a metade." },
  },
  pulley: {
    n: "Pulley frente",
    fig: "pulley",
    m: "Costas",
    p: [
      "Segure a barra um pouco mais aberta que os ombros.",
      "Prenda as coxas embaixo do apoio.",
      "Puxe a barra até a parte de cima do peito.",
      "Suba devagar até quase esticar.",
    ],
    c: "Puxe sempre pela frente, nunca atrás da nuca.",
    d: { ombro: "Troque para o triângulo, com pegada neutra." },
  },
  remada: {
    n: "Remada sentada com barra reta",
    fig: "remada",
    m: "Meio das costas",
    p: [
      "Sente com os joelhos um pouco dobrados e a palma das mãos para baixo.",
      "Puxe a barra até a barriga.",
      "Junte as escápulas e segure 1 segundo.",
      "Volte esticando os braços devagar.",
    ],
    c: "O tronco fica parado: quem trabalha são as costas.",
    d: { lombar: "Prefira a remada na máquina, com o peito apoiado." },
  },
  pulldown: {
    n: "Pulldown na polia",
    fig: "pulldown",
    m: "Lateral das costas",
    p: [
      "Em pé, segure a barra com os braços quase esticados.",
      "Incline um pouco o tronco.",
      "Leve a barra até as coxas, fazendo um arco.",
      "Volte devagar até a altura da cabeça.",
    ],
    c: "O cotovelo não dobra durante o movimento.",
    d: { lombar: "Mantenha o tronco mais reto e use menos carga." },
  },
  crunch: {
    n: "Abdominal curto (crunch)",
    fig: "crunch",
    m: "Abdômen",
    p: [
      "Deite com os joelhos dobrados.",
      "Tire só os ombros do chão, soltando o ar.",
      "Desça devagar.",
    ],
    c: "Não puxe o pescoço com as mãos.",
  },
  obl: {
    n: "Abdominal oblíquo",
    fig: "obl",
    m: "Lateral do abdômen",
    p: [
      "Na mesma posição, suba girando o tronco.",
      "Leve a mão em direção ao joelho do outro lado.",
      "Alterne os lados.",
    ],
    c: "Gire o tronco, não só o braço.",
  },
  desenv: {
    n: "Desenvolvimento na máquina",
    fig: "desenv",
    m: "Ombros",
    p: [
      "Sente com as costas apoiadas e as mãos na altura dos ombros.",
      "Empurre para cima até quase esticar.",
      "Desça devagar até a altura das orelhas.",
    ],
    c: "Não tire as costas do banco.",
    d: { ombro: "Troque por elevação lateral leve e face pull." },
  },
  lateral: {
    n: "Elevação lateral com halteres",
    fig: "lateral",
    m: "Lateral do ombro",
    p: [
      "Em pé, um halter em cada mão ao lado do corpo.",
      "Suba os braços para os lados até a altura dos ombros.",
      "Desça devagar.",
    ],
    c: "Se precisar balançar o corpo, o peso está alto.",
    d: { ombro: "Suba só até onde não dói, com carga leve." },
  },
  scotch: {
    n: "Rosca scotch",
    fig: "scotch",
    m: "Bíceps",
    p: [
      "Apoie a parte de trás dos braços no banco.",
      "Suba a barra até perto dos ombros.",
      "Desça devagar até quase esticar.",
    ],
    c: "Não estique totalmente embaixo com carga alta.",
  },
  rosca: {
    n: "Rosca direta com halteres",
    fig: "rosca",
    m: "Bíceps",
    p: [
      "Em pé, palma das mãos para a frente.",
      "Suba os halteres sem mexer o cotovelo.",
      "Desça devagar.",
    ],
    c: "O cotovelo fica colado no corpo.",
  },
  martelo: {
    n: "Rosca martelo",
    fig: "martelo",
    m: "Bíceps e antebraço",
    p: [
      "Mesma posição, agora com a palma das mãos virada para dentro.",
      "Suba os halteres como se segurasse um martelo.",
      "Desça devagar.",
    ],
    c: "Não balance o tronco.",
  },
  corda: {
    n: "Tríceps na corda",
    fig: "corda",
    m: "Tríceps",
    p: [
      "Segure a corda na polia alta, com o cotovelo ao lado do corpo.",
      "Empurre para baixo até esticar.",
      "Abra a corda no final e segure 1 segundo.",
      "Volte devagar.",
    ],
    c: "Só o antebraço se mexe.",
  },
  testa: {
    n: "Tríceps testa com halteres",
    fig: "testa",
    m: "Tríceps",
    p: [
      "Deite no banco com os braços esticados para cima.",
      "Dobre só o cotovelo, descendo o peso ao lado da cabeça.",
      "Estique de novo.",
    ],
    c: "Comece leve: o peso passa perto do rosto.",
  },
  mergulho: {
    n: "Mergulho no banco",
    fig: "mergulho",
    m: "Tríceps",
    p: [
      "Mãos no banco atrás do corpo e pernas à frente.",
      "Desça dobrando os cotovelos para trás.",
      "Suba esticando os braços.",
    ],
    c: "Desça só até o cotovelo formar 90 graus.",
    d: { ombro: "Troque por mais uma série de tríceps na corda." },
  },
  pernas: {
    n: "Elevação de pernas no aparelho",
    fig: "pernas",
    m: "Abdômen",
    p: [
      "Apoie os antebraços e as costas no aparelho.",
      "Suba as pernas até a altura do quadril.",
      "Desça devagar, sem balançar.",
    ],
    c: "Se for difícil, suba com os joelhos dobrados.",
    d: { lombar: "Suba com os joelhos dobrados ou faça o crunch." },
  },
};
/* s = séries, r = repetições (número, ou lista quando muda a cada série), d = descanso em segundos */
const TREINOS = {
  A: {
    t: "Perna completa",
    b: [
      { e: ["bike"], min: 10, tipo: "Aquecimento" },
      {
        e: ["leg"],
        s: 4,
        r: [15],
        d: 40,
        carga: "Aumente o peso aos poucos, a cada semana.",
      },
      {
        e: ["extuni", "ext"],
        s: 3,
        r: [12, 12],
        d: 40,
        obs: "12 com cada perna e, logo depois, 12 com as duas.",
      },
      {
        e: ["hack"],
        s: 4,
        seq: [15, 13, 12, 10],
        d: 40,
        carga: "Aumente o peso em cada série. Por isso as repetições diminuem.",
      },
      {
        e: ["abd"],
        s: 4,
        r: [20],
        d: 40,
        carga: "Aumente o peso em cada série, sempre com 20 repetições.",
      },
      { e: ["stiff"], s: 4, r: [12], d: 40 },
      { e: ["flex"], s: 4, r: [15], d: 40 },
      { e: ["pantpe"], s: 4, r: [30], d: 30 },
      { e: ["pantsen"], s: 3, r: [20], d: 30 },
      { e: ["cardio"], min: 30, tipo: "Cardio" },
    ],
  },
  B: {
    t: "Peito e costas",
    b: [
      {
        e: ["voador"],
        s: 2,
        r: [30],
        d: 30,
        tipo: "Aquecimento",
        carga: "Carga bem leve.",
      },
      { e: ["cruc", "sup45"], s: 3, r: [12, 12], d: 40, carga: "Carga média." },
      { e: ["supdec"], s: 3, r: [15], d: 40, carga: "Carga média." },
      { e: ["pulley"], s: 3, r: [12], d: 30, carga: "Carga média." },
      { e: ["remada"], s: 3, r: [15], d: 40, carga: "Carga média." },
      {
        e: ["pulldown"],
        s: 3,
        r: [15],
        d: 40,
        carga: "Carga alta, sem perder a postura.",
      },
      { e: ["crunch", "obl"], s: 3, r: [30, 30], d: 40 },
      { e: ["cardio"], min: 30, tipo: "Cardio" },
    ],
  },
  C: {
    t: "Ombro, bíceps e tríceps",
    b: [
      {
        e: ["desenv"],
        s: 4,
        r: [15],
        d: 30,
        carga: "Aumente o peso aos poucos, a cada semana.",
      },
      { e: ["lateral"], s: 3, r: [15], d: 40, carga: "Carga média." },
      { e: ["scotch"], s: 3, r: [15], d: 30, carga: "Carga média." },
      {
        e: ["rosca", "martelo"],
        s: 3,
        r: [12, 12],
        d: 30,
        carga: "Carga média.",
      },
      { e: ["corda"], s: 3, r: [15], d: 50, carga: "Carga média." },
      {
        e: ["testa", "mergulho"],
        s: 3,
        r: [10, 10],
        d: 50,
        carga: "Carga média.",
      },
      { e: ["pernas"], s: 3, r: [30], d: 30 },
      { e: ["cardio"], min: 30, tipo: "Cardio" },
    ],
  },
};
/* Alimentos por 100 g (ou por unidade, quando tem "u"): k = kcal, p = proteína, c = carboidrato, g = gordura.
   Valores aproximados, com base em tabelas de composição de alimentos. x = quem não pode comer. */
const AL = {
  frango: {
    n: "Peito de frango grelhado",
    k: 159,
    p: 32,
    c: 0,
    g: 2.5,
    x: ["veg"],
  },
  patinho: { n: "Patinho grelhado", k: 219, p: 35.9, c: 0, g: 7.3, x: ["veg"] },
  alcatra: {
    n: "Alcatra magra grelhada",
    k: 210,
    p: 32,
    c: 0,
    g: 8.5,
    x: ["veg"],
  },
  tilapia: { n: "Tilápia grelhada", k: 128, p: 26, c: 0, g: 2.7, x: ["veg"] },
  atum: { n: "Atum em água, escorrido", k: 116, p: 26, c: 0, g: 1, x: ["veg"] },
  ovo: {
    n: "Ovo inteiro",
    u: ["ovo", "ovos"],
    k: 73,
    p: 6.7,
    c: 0.3,
    g: 4.8,
    x: [],
  },
  tofu: { n: "Tofu firme", k: 120, p: 12, c: 3, g: 7, x: [] },
  arroz: { n: "Arroz branco cozido", k: 128, p: 2.5, c: 28.1, g: 0.2, x: [] },
  integral: {
    n: "Arroz integral cozido",
    k: 124,
    p: 2.6,
    c: 25.8,
    g: 1,
    x: [],
  },
  batata: { n: "Batata inglesa cozida", k: 52, p: 1.2, c: 11.9, g: 0, x: [] },
  doce: { n: "Batata-doce cozida", k: 77, p: 0.6, c: 18.4, g: 0.1, x: [] },
  mandioca: { n: "Mandioca cozida", k: 125, p: 0.6, c: 30.1, g: 0.3, x: [] },
  macarrao: {
    n: "Macarrão cozido",
    k: 158,
    p: 5.8,
    c: 31,
    g: 0.9,
    x: ["gluten"],
  },
  pao: {
    n: "Pão integral",
    u: ["fatia", "fatias"],
    k: 63,
    p: 2.4,
    c: 12.5,
    g: 0.9,
    x: ["gluten"],
  },
  tapioca: { n: "Goma de tapioca", k: 240, p: 0, c: 60, g: 0, x: [] },
  cuscuz: {
    n: "Cuscuz de milho cozido",
    k: 113,
    p: 2.2,
    c: 25.3,
    g: 0.7,
    x: [],
  },
  whey: { n: "Whey protein", k: 400, p: 80, c: 10, g: 6, x: ["lactose"] },
  isolado: {
    n: "Whey isolado zero lactose",
    k: 373,
    p: 87,
    c: 3,
    g: 1.5,
    x: [],
  },
  vegetal: { n: "Proteína vegetal em pó", k: 380, p: 75, c: 10, g: 5, x: [] },
  banana: {
    n: "Banana",
    u: ["unidade", "unidades"],
    k: 78,
    p: 1,
    c: 21,
    g: 0.1,
    x: [],
  },
  maca: {
    n: "Maçã",
    u: ["unidade", "unidades"],
    k: 78,
    p: 0.4,
    c: 21,
    g: 0,
    x: [],
  },
  mamao: { n: "Mamão papaia", k: 40, p: 0.5, c: 10.4, g: 0.1, x: [] },
  kiwi: {
    n: "Kiwi",
    u: ["unidade", "unidades"],
    k: 40,
    p: 1,
    c: 9,
    g: 0.5,
    x: [],
  },
};
const G = {
  carne: ["frango", "patinho", "alcatra", "tilapia", "atum", "ovo", "tofu"],
  carb: ["arroz", "mandioca", "batata", "doce", "integral", "macarrao"],
  po: ["whey", "isolado", "vegetal", "tofu", "ovo"],
  pao: ["pao", "tapioca", "cuscuz"],
  fruta: ["banana", "maca", "mamao", "kiwi"],
  ovo: ["ovo", "frango", "tofu"],
};
const PARQ = [
  "Seu médico já disse que você tem problema no coração e que só deve treinar com supervisão médica?",
  "Você sente dor no peito quando faz atividade física?",
  "Você sentiu dor no peito no último mês?",
  "Você já desmaiou ou caiu por causa de tontura?",
  "Você tem algum problema nos ossos ou articulações que pode piorar com exercício?",
  "Algum médico já receitou remédio para pressão ou para o coração?",
  "Você sabe de algum outro motivo para não treinar sem supervisão médica?",
];
const COND = [
  ["gest", "Estou grávida ou amamentando"],
  ["diab", "Diabetes"],
  ["renal", "Doença nos rins"],
  ["hepat", "Doença no fígado"],
  ["cirur", "Cirurgia nos últimos 3 meses"],
  ["bari", "Cirurgia bariátrica"],
  ["ta", "Tenho ou já tive transtorno alimentar"],
  ["caneta", "Uso caneta para emagrecer (Mounjaro, Ozempic e outras)"],
  ["tireo", "Problema de tireoide"],
];

/* Registro do responsável técnico: preencha para aparecer no app. Ex.: 'Nome, CREF 000000 e Nome, CRN 00000' */
const RESPONSAVEL = "";

/* ---------- Cálculo da dieta ---------- */
const REF = 79; /* peso da dieta de referência, em kg */
const idade = (n) => {
  const [a, m, d] = (n || "").split("-").map(Number);
  if (!a) return 0;
  const h = new Date();
  return (
    h.getFullYear() -
    a -
    (h.getMonth() + 1 < m || (h.getMonth() + 1 === m && h.getDate() < d)
      ? 1
      : 0)
  );
};
const imc = (p) => p.peso / (p.alt / 100) ** 2;
const r5 = (x) => Math.max(5, Math.round(x / 5) * 5);
function bloqueioDieta(p) {
  const c = p.cond || [],
    m = [];
  if (idade(p.nasc) < 18) m.push("O plano é só para maiores de 18 anos.");
  if (c.includes("gest"))
    m.push(
      "Na gravidez e na amamentação, a alimentação precisa de acompanhamento próprio.",
    );
  if (c.includes("diab"))
    m.push(
      "Com diabetes, a quantidade de carboidrato precisa combinar com seus exames e remédios.",
    );
  if (c.includes("renal"))
    m.push(
      "Com doença nos rins, a quantidade de proteína precisa ser definida pelo seu médico.",
    );
  if (c.includes("hepat"))
    m.push(
      "Com doença no fígado, a dieta precisa ser definida pelo seu médico.",
    );
  if (c.includes("bari"))
    m.push(
      "Depois da bariátrica, as porções precisam ser definidas pela sua equipe.",
    );
  if (c.includes("ta"))
    m.push(
      "Aqui o melhor caminho é um cuidado de perto, sem contas e sem metas de peso.",
    );
  if (!c.includes("ta") && imc(p) < 18.5)
    m.push(
      "Pelo seu peso e altura, uma dieta calculada por app não é indicada para você.",
    );
  return m;
}
function bloqueioTreino(p) {
  const c = p.cond || [],
    m = [];
  if (idade(p.nasc) < 18) m.push("O plano é só para maiores de 18 anos.");
  if (c.includes("gest"))
    m.push("Este treino não foi feito para a gravidez nem para o pós-parto.");
  if (m.length) return { fixo: true, m };
  if ((p.parq || []).includes("s"))
    m.push(
      "Você respondeu SIM em uma das perguntas sobre o coração, tontura ou articulações.",
    );
  if (c.includes("cirur")) m.push("Você fez uma cirurgia há menos de 3 meses.");
  if (c.includes("ta"))
    m.push("Você contou que tem ou já teve um transtorno alimentar.");
  return { fixo: false, m: p.liberada ? [] : m };
}
function dieta(p) {
  const f = Math.min(110, Math.max(45, p.peso)) / REF,
    tmb = 10 * p.peso + 6.25 * p.alt - 5 * idade(p.nasc) - 161;
  const pode = (id) =>
    !AL[id].x.some((r) => (p.restr || []).includes(r)) &&
    !(p.nao || []).includes(id);
  const itens = {
    pre: [
      { id: "pre-po", g: "po", b: "whey", q: 30 * f },
      { id: "pre-fr", g: "fruta", b: "banana", q: 1 },
    ],
    cafe: [
      { id: "cafe-ovo", g: "ovo", b: "ovo", q: Math.max(2, Math.round(2 * f)) },
      { id: "cafe-pao", g: "pao", b: "pao", q: Math.max(1, Math.round(2 * f)) },
    ],
    almoco: [
      { id: "al-carb", g: "carb", b: "arroz", q: 150 * f },
      { id: "al-prot", g: "carne", b: "frango", q: 120 * f },
    ],
    lanche: [{ id: "la-po", g: "po", b: "whey", q: 30 * f }],
    jantar: [
      { id: "ja-carb", g: "carb", b: "mandioca", q: 80 * f },
      { id: "ja-prot", g: "carne", b: "patinho", q: 100 * f },
    ],
  };
  const kc = (b, q) => (AL[b].k * q) / (AL[b].u ? 1 : 100),
    todos = () => Object.values(itens).flat(),
    extra = 95; /* suco verde, salada e legumes */
  const base = todos().reduce((s, i) => s + kc(i.b, i.q), extra);
  const alvo = Math.max(p.obj === "massa" ? tmb * 1.25 : tmb, base),
    falta = alvo - base;
  if (falta > 0) {
    let r = falta;
    if (falta > 350) {
      const n = Math.max(1, Math.round((falta * 0.25) / 63));
      itens.lanche.push({ id: "la-pao", g: "pao", b: "pao", q: n });
      r -= n * 63;
    }
    itens.almoco[0].q += (r * 0.55) / 1.28;
    itens.jantar[0].q += (r * 0.45) / 1.25;
  }
  let T = { k: extra, p: 3, c: 18, g: 0 };
  for (const i of todos()) {
    const lista = G[i.g].filter(pode);
    const pref = lista.includes(i.b) ? i.b : lista[0],
      pad =
        (p.restr || []).includes("veg") &&
        i.g === "carne" &&
        lista.includes("tofu")
          ? "tofu"
          : pref;
    const esc = lista.includes((p.trocas || {})[i.id]) ? p.trocas[i.id] : pad;
    const k = i.g === "carb" || i.g === "pao" || i.g === "fruta" ? "c" : "p";
    const alvoN = (AL[i.b][k] * i.q) / (AL[i.b].u ? 1 : 100),
      a = AL[esc];
    i.a = esc;
    i.ops = lista;
    i.q = a.u
      ? Math.max(1, Math.round(alvoN / a[k]))
      : r5((alvoN / a[k]) * 100);
    const m = i.q / (a.u ? 1 : 100);
    for (const z of ["k", "p", "c", "g"]) T[z] += a[z] * m;
  }
  const agua = Math.min(4, Math.round(p.peso * 0.04 * 10) / 10);
  const M = {
    acordar: {
      t: "Ao acordar",
      fixo: [
        "1 copo grande de água (500 ml)",
        "Suco verde: abacaxi, couve, limão e espinafre, sem açúcar",
      ],
      i: [],
    },
    pre: { t: "Antes do treino", i: itens.pre },
    cafe: {
      t: "Café da manhã",
      i: itens.cafe,
      fixo: ["Café ou chá sem açúcar, se quiser"],
    },
    almoco: {
      t: "Almoço",
      i: itens.almoco,
      fixo: ["Salada e legumes à vontade"],
    },
    lanche: { t: "Lanche da tarde", i: itens.lanche },
    jantar: {
      t: "Jantar",
      i: itens.jantar,
      fixo: ["Legumes ou salada à vontade"],
    },
  };
  const ordem =
    p.hora === "manha"
      ? ["acordar", "pre", "cafe", "almoco", "lanche", "jantar"]
      : ["acordar", "cafe", "almoco", "lanche", "pre", "jantar"];
  return { ref: ordem.map((k) => ({ k, ...M[k] })), T, agua, tmb };
}
const qtd = (i) => {
  const a = AL[i.a];
  return a.u ? `${i.q} ${a.u[i.q > 1 ? 1 : 0]}` : `${i.q} g`;
};
