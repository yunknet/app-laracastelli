{
  const $ = (s) => document.querySelector(s),
    esc = (t) =>
      String(t ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const hoje = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const br = (d) => d.split("-").reverse().slice(0, 2).join("/"),
    nf = (n, c = 0) => n.toLocaleString("pt-BR", { maximumFractionDigits: c }),
    num = (v) => parseFloat(String(v).replace(",", "."));
  const novo = () => ({
    p: null,
    r: {},
    passo: 0,
    hist: [],
    ses: null,
    carga: {},
    agua: {},
    ref: {},
    med: [],
  });
  let E = novo(),
    aba = null,
    tick = null,
    apagar = false,
    eu = null,
    espera = null,
    pendente = false;
  /* ---------- Conta e servidor ---------- */
  const api = async (u, m = "GET", b, k = false) => {
    const r = await fetch("/api" + u, {
      method: m,
      keepalive: k,
      headers: {
        ...(b ? { "Content-Type": "application/json" } : {}),
        ...(u === "/plano" && m !== "GET" ? { "If-Match": revision } : {}),
      },
      body: b ? JSON.stringify(b) : undefined,
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok)
      throw Object.assign(
        new Error(j.error || "Não foi possível concluir. Tente de novo."),
        { s: r.status },
      );
    return j;
  };
  let revision = "initial",
    fila = Promise.resolve(),
    editando = null;
  const status = (t) => {
    const el = $("#sync");
    el.textContent = t;
    el.hidden = !t;
  };
  function enviar(k = false) {
    clearTimeout(espera);
    const owner = eu;
    fila = fila.then(async () => {
      if (!pendente || !owner || owner !== eu) return;
      const copia = JSON.stringify(E);
      try {
        const result = await api("/plano", "PUT", E, k);
        if (owner !== eu) return;
        revision = result.revision;
        if (copia === JSON.stringify(E)) {
          pendente = false;
          status("");
        }
      } catch (e) {
        if (e.s === 401) {
          entrada("Sua sessão terminou. Entre de novo.");
          return;
        }
        status(
          e.s === 409
            ? e.message
            : "Ainda não foi salvo. Confira a conexão antes de sair.",
        );
        if (!e.s && !k) espera = setTimeout(enviar, 15000);
      }
    });
    return fila;
  }
  function salvar() {
    if (!eu || !E.p) return;
    E.ts = Date.now();
    pendente = true;
    clearTimeout(espera);
    espera = setTimeout(enviar, 400);
  }
  addEventListener("pagehide", () => enviar(true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) enviar(true);
  });
  addEventListener("online", () => enviar());
  const toast = (t) => {
    const e = $("#toast");
    e.textContent = t;
    e.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => (e.hidden = true), 3200);
  };
  const mostrar = (id) => {
    for (const x of ["ini", "ent", "ana", "app"]) $("#" + x).hidden = x !== id;
    scrollTo(0, 0);
  };

  /* ---------- Anamnese ---------- */
  const op = (tipo, nome, v, t, s, on) =>
    `<label class="op"><input type="${tipo}" name="${nome}" value="${v}" ${on ? "checked" : ""}><span>${t}${s ? `<small>${s}</small>` : ""}</span></label>`;
  const cp = (id, t, at, v) =>
    `<label class="cp" for="${id}">${t}<input id="${id}" name="${id}" value="${esc(v)}" ${at}></label>`;
  const rad = (r, nome, leg, ops) =>
    `<fieldset><legend>${leg}</legend>${ops.map((o) => op("radio", nome, o[0], o[1], o[2], r[nome] === o[0])).join("")}</fieldset>`;
  const mul = (r, nome, leg, ops) =>
    `<fieldset><legend>${leg}</legend>${ops.map((o) => op("checkbox", nome, o[0], o[1], o[2], (r[nome] || []).includes(o[0]))).join("")}</fieldset>`;
  const PASSOS = [
    {
      t: "Sobre você",
      s: "Suas respostas só serão salvas após sua autorização no último passo. Se sair antes, será preciso recomeçar.",
      h: (r) =>
        cp(
          "nome",
          "Como quer ser chamada?",
          'autocomplete="given-name" maxlength="40"',
          r.nome,
        ) +
        cp("nasc", "Data de nascimento", 'type="date"', r.nasc) +
        `<div class="duas">${cp("peso", "Peso (kg)", 'inputmode="decimal" placeholder="70"', r.peso)}${cp("alt", "Altura (cm)", 'inputmode="numeric" placeholder="165"', r.alt)}</div>`,
      v: (r) =>
        !r.nome?.trim()
          ? "Escreva seu nome."
          : !r.nasc || r.nasc > hoje() || idade(r.nasc) > 95
            ? "Confira sua data de nascimento."
            : !(num(r.peso) >= 30 && num(r.peso) <= 250)
              ? "Confira o peso, em quilos. Exemplo: 70."
              : !(altura(r.alt) >= 130 && altura(r.alt) <= 210)
                ? "Confira a altura, em centímetros. Exemplo: 165."
                : "",
    },
    {
      t: "Objetivo e rotina",
      s: "Isso muda a quantidade de carboidrato e a ordem das refeições.",
      h: (r) =>
        rad(r, "obj", "Qual é o seu objetivo principal?", [
          ["def", "Emagrecer e definir"],
          ["massa", "Ganhar massa magra"],
        ]) +
        rad(r, "hora", "Em que horário você treina?", [
          ["manha", "De manhã"],
          ["tarde", "À tarde"],
          ["noite", "À noite"],
        ]) +
        rad(r, "dias", "Quantos dias por semana consegue treinar?", [
          ["5", "5 dias", "O ideal para este plano"],
          ["4", "4 dias"],
          ["3", "3 dias"],
        ]),
      v: (r) =>
        r.obj && r.hora && r.dias
          ? ""
          : "Responda as três perguntas para continuar.",
    },
    {
      t: "Sua segurança no treino",
      s: "Responda com sinceridade. Estas são as perguntas usadas antes de começar qualquer exercício.",
      h: (r) =>
        PARQ.map(
          (q, i) =>
            `<fieldset class="sn"><legend style="float:left;margin:0">${q}</legend><div class="par" style="clear:both">${op("radio", "q" + i, "s", "Sim", "", r["q" + i] === "s")}${op("radio", "q" + i, "n", "Não", "", r["q" + i] === "n")}</div></fieldset>`,
        ).join(""),
      v: (r) =>
        PARQ.every((_, i) => r["q" + i])
          ? ""
          : "Falta responder uma ou mais perguntas.",
    },
    {
      t: "Sua saúde",
      s: "Marque só o que é seu, não da família. Se nada se aplica, é só continuar.",
      h: (r) =>
        mul(
          r,
          "cond",
          "Você tem ou está passando por algo desta lista?",
          COND,
        ) +
        cp(
          "remedio",
          "Usa algum remédio? Qual?",
          'maxlength="200" placeholder="Deixe em branco se não usa"',
          r.remedio,
        ) +
        mul(r, "dor", "Sente dor em algum destes lugares?", [
          ["lombar", "Lombar (parte de baixo das costas)"],
          ["joelho", "Joelho"],
          ["ombro", "Ombro"],
        ]),
      v: () => "",
    },
    {
      t: "Sua alimentação",
      s: "O app tira do cardápio o que você não pode ou não gosta de comer.",
      h: (r) =>
        mul(r, "restr", "Tem alguma restrição?", [
          ["lactose", "Intolerância à lactose"],
          ["gluten", "Não como glúten"],
          ["veg", "Sou vegetariana", "Como ovos"],
        ]) +
        mul(
          r,
          "nao",
          "O que você não gosta?",
          [
            "frango",
            "patinho",
            "alcatra",
            "tilapia",
            "atum",
            "ovo",
            "mandioca",
            "batata",
            "doce",
            "banana",
          ].map((a) => [a, AL[a].n.replace(/ (grelhad|cozid|em água).*/, "")]),
        ) +
        `<fieldset><legend>Antes de terminar</legend>${op("checkbox", "ciente", "sim", "Entendi que este app é educativo e não substitui consulta com médico, nutricionista ou profissional de educação física.", "", (r.ciente || []).includes("sim"))}${op("checkbox", "lgpd", "sim", "Autorizo o app a guardar minhas respostas de saúde na minha conta, só para montar e acompanhar o meu plano.", "Você pode apagar o plano e seus registros no Perfil.", (r.lgpd || []).includes("sim"))}</fieldset>`,
      v: (r) =>
        (r.ciente || []).includes("sim") && (r.lgpd || []).includes("sim")
          ? ""
          : "Marque as duas últimas caixas para ver o seu plano.",
    },
  ];
  const altura = (v) => {
    const n = num(v);
    return n < 3 ? Math.round(n * 100) : n;
  };
  function anamnese() {
    mostrar("ana");
    const i = E.passo,
      P = PASSOS[i];
    $("#ana").innerHTML =
      `<form id="fa" novalidate><button type="button" class="bt li" data-sair>Sair da conta</button><p class="sub">Passo ${i + 1} de ${PASSOS.length}</p><div class="bar"><i style="width:${((i + 1) / PASSOS.length) * 100}%"></i></div><div class="col" style="gap:24px"><div class="col" style="gap:8px"><h2>${P.t}</h2><p class="sub">${P.s}</p></div>${P.h(editando)}</div><p id="erro" role="alert"></p><div class="pe"><button type="button" class="bt li" id="volta">Voltar</button><button class="bt">${i === PASSOS.length - 1 ? "Ver meu plano" : "Continuar"}</button></div></form>`;
    const f = $("#fa"),
      le = () => {
        for (const e of f.elements) {
          if (!e.name) continue;
          if (e.type === "checkbox")
            editando[e.name] = [
              ...f.querySelectorAll(`[name="${e.name}"]:checked`),
            ].map((x) => x.value);
          else if (e.type === "radio") {
            if (e.checked) editando[e.name] = e.value;
          } else editando[e.name] = e.value;
        }
      };
    f.oninput = le;
    $("#volta").onclick = () => {
      le();
      if (i) {
        E.passo--;
        anamnese();
      } else E.p ? entrar() : inicio();
    };
    f.onsubmit = (ev) => {
      ev.preventDefault();
      le();
      const er = P.v(editando);
      if (er) {
        $("#erro").textContent = er;
        $("#erro").scrollIntoView({ block: "center" });
        return;
      }
      if (i < PASSOS.length - 1) {
        E.passo++;
        anamnese();
        return;
      }
      const r = editando,
        ant = E.p;
      E.r = r;
      E.ses = null;
      aba = null;
      paraTempo();
      E.p = {
        nome: r.nome.trim(),
        nasc: r.nasc,
        peso: num(r.peso),
        alt: altura(r.alt),
        obj: r.obj,
        hora: r.hora,
        dias: +r.dias,
        parq: PARQ.map((_, k) => r["q" + k]),
        cond: r.cond || [],
        dor: r.dor || [],
        restr: r.restr || [],
        nao: r.nao || [],
        remedio: r.remedio,
        trocas: {},
      };
      if (!ta() && (!ant || ant.peso !== E.p.peso)) {
        E.med = E.med.filter((m) => m.d !== hoje());
        E.med.push({ d: hoje(), peso: E.p.peso });
      }
      E.passo = 0;
      salvar();
      enviar();
      location.hash = "#hoje";
      entrar();
      toast("Seu plano está pronto");
    };
  }
  const inicio = () => mostrar("ini");
  $("#comecar").onclick = () => {
    editando = {};
    E.passo = 0;
    anamnese();
  };

  /* ---------- App ---------- */
  const ABAS = [
    ["hoje", "Hoje", "M4 11l8-7 8 7v9h-5v-6H9v6H4z"],
    ["treino", "Treino", "M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"],
    ["dieta", "Dieta", "M7 3v18M4 3v5a3 3 0 006 0V3M17 21V3c-3 1-4 5-4 9h4"],
    ["evolucao", "Evolução", "M3 20h18M5 15l5-5 4 3 6-8"],
    [
      "perfil",
      "Perfil",
      "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 4-6 8-6s7 1 8 6",
    ],
  ];
  const prox = () => {
    const u = E.hist.at(-1);
    return u ? { A: "B", B: "C", C: "A" }[u.t] : "A";
  };
  const ta = () => E.p.cond.includes("ta");
  function entrar() {
    mostrar("app");
    tela();
  }
  function tela() {
    if (!E.p) return;
    const h = location.hash.slice(1),
      a = ABAS.find((x) => x[0] === h) ? h : "hoje";
    $("#nav").innerHTML = ABAS.map(
      (x) =>
        `<a href="#${x[0]}" ${x[0] === a ? 'aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${x[2]}"/></svg>${x[1]}</a>`,
    ).join("");
    $("#tela").innerHTML =
      `<div class="col">${{ hoje: tHoje, treino: tTreino, dieta: tDieta, evolucao: tEvo, perfil: tPerfil }[a]()}</div>`;
    if (a === "evolucao") grafico();
  }
  const refaz = () => {
    const y = scrollY,
      ab = [...document.querySelectorAll("#tela details")].map((d) => d.open);
    salvar();
    tela();
    document.querySelectorAll("#tela details").forEach((d, i) => {
      if (ab[i]) d.open = true;
    });
    scrollTo(0, y);
  };
  const semana = () => {
    const h = new Date(),
      s = new Date(h);
    s.setDate(h.getDate() - ((h.getDay() + 6) % 7));
    return [...Array(7)].map((_, i) => {
      const x = new Date(s);
      x.setDate(s.getDate() + i);
      const d = hoje(x);
      return {
        l: ["S", "T", "Q", "Q", "S", "S", "D"][i],
        d,
        t: E.hist
          .filter((k) => k.d === d)
          .map((k) => k.t)
          .join(""),
      };
    });
  };
  function tHoje() {
    const p = E.p,
      bt = bloqueioTreino(p).m,
      bd = bloqueioDieta(p),
      t = E.ses?.t || prox(),
      s = semana(),
      n = s.filter((x) => x.t).length,
      feitoHoje = E.hist.some((h) => h.d === hoje());
    const D = bd.length ? null : dieta(p),
      ref = D && D.ref.find((r) => !(E.ref[hoje()] || []).includes(r.k)),
      ag = E.agua[hoje()] || 0,
      meta = D ? D.agua * 1000 : null;
    return `${E.ex ? '<p class="aviso">Você está vendo um exemplo. Para ver o seu plano, faça a sua anamnese no Perfil.</p>' : ""}
 <section class="hero"><img src="/novo/img/lara-tenis.jpg" alt="Lara amarrando o tênis antes do treino" style="object-position:55% 20%"><div><p>Oi, ${esc(p.nome)}</p>${bt.length ? '<h1>Vamos cuidar de você primeiro</h1><p>Veja o que falta para liberar o seu treino.</p><a class="bt" style="color:#fff;text-decoration:none" href="#treino">Ver orientação</a>' : feitoHoje && !E.ses ? `<h1>Treino de hoje feito</h1><p>O próximo é o Treino ${t}: ${TREINOS[t].t.toLowerCase()}.</p>` : `<h1>Hoje é o Treino ${t}</h1><p>${TREINOS[t].t}, com ${TREINOS[t].b.length} etapas.</p><button class="bt" data-a="iniciar" data-t="${t}">${E.ses ? "Continuar treino" : "Começar treino"}</button>`}</div></section>
 <div class="g2"><section class="card col"><div class="lin entre"><h3>Sua semana</h3><span class="sub">${n} de ${p.dias} treinos</span></div><div class="sem">${s.map((x) => `<div>${x.l}<i class="${x.t ? "ok" : ""} ${x.d === hoje() ? "hj" : ""}">${x.t || ""}</i></div>`).join("")}</div><p class="sub peq">A ordem é sempre A, B, C. Se faltar um dia, continue de onde parou.</p></section>
 <section class="card col"><div class="lin entre"><h3>Água</h3><span><b class="num">${nf(ag / 1000, 2)}</b> L${meta ? ` de ${nf(meta / 1000, 1)} L estimados` : ""}</span></div><div class="agua"><i style="width:${meta ? Math.min(100, (ag / meta) * 100) : 0}%"></i></div><div class="lin"><button class="bt sec" data-a="agua" data-v="250">+ 1 copo (250 ml)</button><button class="bt li" data-a="agua" data-v="-250">Desfazer</button></div></section></div>
 ${ref ? cardRef(ref, true) : D ? '<section class="card"><h3>Todas as refeições de hoje foram marcadas</h3></section>' : ""}`;
  }
  const nome = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  function bloq(m, tit, extra = "") {
    return `<section class="card col"><h2>${tit}</h2>${m.map((x) => `<p>${x}</p>`).join("")}${extra}</section>`;
  }
  function tTreino() {
    const b = bloqueioTreino(E.p);
    if (b.m.length)
      return bloq(
        b.m,
        b.fixo
          ? "Este treino não é para este momento"
          : "Fale com seu médico antes de treinar",
        b.fixo
          ? '<p class="sub">Procure seu médico e um profissional de educação física para um plano certo para você.</p>'
          : '<p class="sub">Leve estas respostas para a consulta. Quando ele liberar, volte aqui.</p><button class="bt" data-a="liberar" style="justify-self:start">Meu médico me liberou</button>',
      );
    const t = E.ses?.t || aba || prox(),
      T = TREINOS[t],
      on = !!E.ses,
      tot = T.b.reduce((s, x) => s + (x.s || 1), 0),
      ft = on ? Object.values(E.ses.f).flat().length : 0;
    return `<div class="col" style="gap:6px"><h2>Treino ${t}: ${T.t.toLowerCase()}</h2><p class="sub">Até 1 hora de musculação, mais o cardio. ${on ? `${ft} de ${tot} séries feitas.` : t === prox() ? "É o seu próximo treino." : ""}</p></div>
 <div class="abas" role="group" aria-label="Escolher treino">${Object.entries(
   TREINOS,
 )
   .map(
     ([k, v]) =>
       `<button data-a="aba" data-t="${k}" aria-pressed="${k === t}" ${on && k !== t ? 'disabled style="opacity:.4"' : ""}>Treino ${k}<small>${v.t}</small></button>`,
   )
   .join("")}</div>
 ${on ? `<div class="agua" style="background:var(--card)"><i style="width:${(ft / tot) * 100}%;background:var(--ok)"></i></div>` : `<button class="bt" data-a="iniciar" data-t="${t}">Começar o Treino ${t}</button>`}
 <details class="card"><summary>Como ler a ficha</summary><div class="foto" style="background:none"><img src="/novo/img/lara-explica.jpg" alt="Lara explicando" style="border-radius:14px;object-position:50% 10%"><div class="peq" style="font-size:15px"><p><b>4 séries de 15 repetições:</b> faça o movimento 15 vezes e descanse. Isso é 1 série. Repita até completar 4.</p><p><b>Bi-set:</b> dois exercícios seguidos, sem descanso entre eles. Descanse só depois do segundo.</p><p><b>Carga média:</b> nas últimas repetições fica difícil, mas você ainda faz o movimento certo.</p><p><b>Vermelho no desenho:</b> é o músculo que está trabalhando.</p><p>Toque na série quando terminar. O app conta o descanso sozinho.</p></div></div></details>
 <div class="exg">${T.b.map((x, i) => cardEx(x, i, on)).join("")}</div>
 ${on ? `<div class="card col"><h3>Terminou?</h3><p class="sub">O treino vai para o seu histórico e o próximo passa a ser o ${{ A: "B", B: "C", C: "A" }[t]}.</p><div class="lin"><button class="bt" data-a="fim">Finalizar treino</button><button class="bt li" data-a="cancela">Cancelar treino</button></div></div>` : ""}`;
  }
  function cardEx(x, i, on) {
    const f = on ? E.ses.f[i] || [] : [],
      n = x.s || 1,
      fim = on && f.length >= n,
      bi = x.e.length > 1,
      L = x.e.map((id) => EX[id]);
    const presc = x.min
      ? `${x.min} minutos`
      : x.seq
        ? `${x.s} séries: ${x.seq.slice(0, -1).join(", ")} e ${x.seq.at(-1)} repetições`
        : bi
          ? `${x.s} séries de ${x.r[0]} + ${x.r[1]} repetições`
          : `${x.s} séries de ${x.r[0]} repetições`;
    return `<article class="ex ${fim ? "fim" : ""}"><div class="figs">${x.e.map((id, k) => `<figure>${EX[id].v || bi ? `<figcaption>${bi ? `${k + 1}º` : ""} ${EX[id].v || ""}</figcaption>` : ""}${figura(EX[id].fig)}</figure>`).join("")}</div><div class="in">
 <div><span class="tag">${x.tipo ? x.tipo : bi ? "Bi-set: faça os dois seguidos" : L[0].m}</span><h3>${L.map((l) => l.n).join(" + ")}</h3></div>
 <p class="presc">${presc}</p>${x.d ? `<p>Descanse ${x.d} segundos entre as séries.</p>` : ""}${x.obs ? `<p>${x.obs}</p>` : ""}${x.carga ? `<p class="sub">${x.carga}</p>` : ""}
 ${E.p.dor.flatMap((d) => L.filter((l) => l.d?.[d]).map((l) => `<p class="aviso"><b>Você marcou dor ${d === "lombar" ? "na lombar" : "no " + d}.</b> ${bi ? l.n + ": " : ""}${l.d[d]}</p>`)).join("")}
 ${on ? `<div class="ser">${[...Array(n)].map((_, k) => `<button data-a="serie" data-i="${i}" data-k="${k}" aria-pressed="${f.includes(k)}">${x.min ? "Concluir" : `Série ${k + 1}`}<small>${f.includes(k) ? "feita" : x.min ? x.min + " min" : x.seq ? x.seq[k] + " rep." : x.r.join(" + ") + " rep."}</small></button>`).join("")}</div>` : ""}
 ${
   x.min
     ? ""
     : x.e
         .filter((id) => !["crunch", "obl", "mergulho", "pernas"].includes(id))
         .map(
           (id) =>
             `<label class="kg" for="kg-${id}"><span>${bi ? EX[id].n : "Carga que usei"}</span><input id="kg-${id}" maxlength="12" data-kg="${id}" inputmode="decimal" placeholder="0" value="${esc(E.carga[id])}">kg</label>`,
         )
         .join("")
 }
 <details><summary>Como fazer</summary>${L.map((l) => `${bi ? `<b>${l.n}</b>` : ""}<ol>${l.p.map((s) => `<li>${s}</li>`).join("")}</ol><p class="peq" style="margin-bottom:10px"><b>Cuidado:</b> ${l.c}</p>`).join("")}</details></div></article>`;
  }
  function cardRef(r, um) {
    const ok = (E.ref[hoje()] || []).includes(r.k);
    return `<section class="ref"><div class="lin entre" style="padding-bottom:8px"><div>${um ? '<span class="tag">Próxima refeição</span>' : ""}<h3>${r.t}</h3></div><button class="chk" data-a="ref" data-k="${r.k}" aria-pressed="${ok}">${ok ? "Feita" : "Marcar"}</button></div>
 ${r.i.map((i) => `<div class="it"><b>${qtd(i)}</b>${i.ops.length > 1 ? `<select id="tr-${i.id}" data-tr="${i.id}" aria-label="Trocar alimento">${i.ops.map((o) => `<option value="${o}" ${o === i.a ? "selected" : ""}>${AL[o].n}</option>`).join("")}</select>` : `<span>${AL[i.a].n}</span>`}</div>`).join("")}${(r.fixo || []).map((f) => `<div class="fx">${f}</div>`).join("")}</section>`;
  }
  function tDieta() {
    const p = E.p,
      b = bloqueioDieta(p);
    if (b.length)
      return bloq(
        b,
        p.cond.includes("ta")
          ? "Você merece um cuidado de perto"
          : "Sua dieta precisa de um profissional",
        p.cond.includes("ta")
          ? "<p>Procure um psicólogo, um médico ou um nutricionista com experiência no assunto. Se tiver alguém de confiança, conte para essa pessoa também.</p>"
          : '<p class="sub">Procure um nutricionista ou seu médico. Ele vai calcular as quantidades com segurança para você.</p>',
      );
    const D = dieta(p),
      L = {};
    for (const i of D.ref.flatMap((r) => r.i)) L[i.a] = (L[i.a] || 0) + i.q * 7;
    return `<section class="hero baixo"><img src="/novo/img/lara-cafe.jpg" alt="Lara tomando café da manhã" style="object-position:55% 25%"><div><h1>Sugestão de refeições para ${nf(p.peso, 1)} kg</h1><p>Exemplo educativo. Confirme as porções com sua nutricionista.</p></div></section>
 <div class="mac"><div><b>${nf(D.T.p)} g</b>Proteína</div><div><b>${nf(D.T.c)} g</b>Carbo</div><div><b>${nf(D.T.g)} g</b>Gordura</div><div><b>${nf(Math.round(D.T.k / 10) * 10)}</b>kcal</div></div>
 ${p.cond.includes("caneta") ? '<p class="aviso"><b>Você usa caneta.</b> Coma a proteína primeiro, em porções pequenas, e não pule refeições. Se não conseguir comer o plano, tiver enjoo forte ou tontura, fale com o médico que receitou.</p>' : ""}${p.remedio?.trim() ? '<p class="aviso">Você contou que usa remédio. Confirme com seu médico se esta dieta combina com ele.</p>' : ""}
 <p>Não tem o alimento? Toque no nome e escolha outro. A quantidade muda sozinha.</p>
 <div class="g2">${D.ref.map((r) => cardRef(r)).join("")}</div>
 <details class="card"><summary>Lista de compras da semana</summary><ul class="lista">${Object.entries(
   L,
 )
   .map(
     ([a, q]) =>
       `<li>${AL[a].n}<b>${AL[a].u ? `${q} ${AL[a].u[1]}` : q >= 1000 ? nf(q / 1000, 2) + " kg" : q + " g"}</b></li>`,
   )
   .join(
     "",
   )}<li>Verduras, legumes e limão<b>à vontade</b></li></ul><p class="sub peq">Peso do alimento pronto. O arroz e o macarrão crus pesam cerca de um terço. As carnes cruas pesam cerca de um terço a mais.</p></details>
 <details class="card"><summary>Como preparar</summary><div class="col" style="gap:10px"><p><b>Ovos:</b> cozidos, mexidos ou omelete, em frigideira antiaderente, com pouco ou nenhum óleo.</p><p><b>Frango, carne e peixe:</b> assados, cozidos ou grelhados. Tempere com alho, cebola, ervas e pouco sal. Evite tempero pronto.</p><p><b>Arroz, raízes e massas:</b> prefira ervas e temperos naturais.</p><p><b>Bebidas:</b> água, chá, café ou suco de limão, sem açúcar.</p></div></details>
 <details class="card"><summary>Suplementos</summary><p>Converse com sua nutricionista ou médica sobre a necessidade de suplementos, especialmente se usa medicamentos. Confira os ingredientes e alergênicos nos rótulos.</p></details>
 <details class="card"><summary>Como o app calculou</summary><div class="col" style="gap:10px"><p>O plano parte de uma dieta de referência para 79 kg. A proteína acompanha o seu peso: ${nf(120 / 79, 2)} g de frango no almoço para cada quilo. Com ${nf(p.peso, 1)} kg, dá ${nf(r5((120 * Math.min(110, Math.max(45, p.peso))) / 79))} g.</p><p>${p.obj === "massa" ? "Como o objetivo é ganhar massa, o app aumenta o carboidrato." : `O carboidrato é ajustado para o total ficar perto do que o seu corpo gasta em repouso, cerca de ${nf(Math.round(D.tmb / 10) * 10)} kcal, e não muito abaixo disso.`}</p><p class="sub peq">Os valores dos alimentos são aproximados.</p></div></details>`;
  }
  function tEvo() {
    if (ta())
      return (
        bloq(
          [
            "Aqui a gente não acompanha peso nem medidas. O que conta é como você se sente e o cuidado de quem está do seu lado.",
          ],
          "Sua evolução",
        ) + hist()
      );
    const u = E.med.at(-1),
      a = E.med.at(-2);
    let al = "";
    if (a && u) {
      const dd = (new Date(u.d) - new Date(a.d)) / 864e5,
        per = ((a.peso - u.peso) / a.peso) * 100;
      if (dd >= 5 && per / (dd / 7) > 1.2)
        al =
          '<p class="aviso"><b>Você está perdendo peso rápido.</b> Isso pode levar músculo junto. Confira se está comendo tudo do plano e converse com um profissional.</p>';
    }
    return `<section class="hero baixo"><img src="/novo/img/lara-medidas.jpg" alt="Lara com a fita métrica" style="object-position:50% 25%"><div><h1>Sua evolução</h1><p>Meça a cada 2 semanas, de manhã e em jejum. O peso sozinho não conta a história toda.</p></div></section>${al}
 <div class="g2"><form class="card col" id="fm" novalidate><h3>Registrar medidas de hoje</h3><div class="duas">${cp("m-peso", "Peso (kg)", 'inputmode="decimal"', "")}${cp("m-cint", "Cintura (cm)", 'inputmode="decimal"', "")}${cp("m-quad", "Quadril (cm)", 'inputmode="decimal"', "")}</div><p class="sub peq">Quando você muda o peso, a dieta é recalculada.</p><button class="bt" style="justify-self:start">Salvar medidas</button></form>
 <section class="card col"><div class="lin entre"><h3>Peso</h3><span class="num">${u ? nf(u.peso, 1) + " kg" : ""}</span></div><svg id="graf" role="img" aria-label="Gráfico do peso"></svg></section></div>
 <section class="card"><h3>Medidas</h3><ul class="lista">${
   [...E.med]
     .reverse()
     .map(
       (m) =>
         `<li><span>${br(m.d)}<br><span class="sub peq">${[m.cint && "Cintura " + nf(m.cint, 1) + " cm", m.quad && "Quadril " + nf(m.quad, 1) + " cm"].filter(Boolean).join(", ") || "Só o peso"}</span></span><span class="lin"><b>${nf(m.peso, 1)} kg</b><button class="bt li" style="min-height:44px;padding:4px 6px" data-a="delm" data-d="${esc(m.d)}">Apagar</button></span></li>`,
     )
     .join("") || "<li>Nenhuma medida ainda.</li>"
 }</ul></section>${hist()}`;
  }
  const hist = () =>
    `<section class="card"><h3>Treinos feitos: ${E.hist.length}</h3><ul class="lista">${
      [...E.hist]
        .reverse()
        .slice(0, 12)
        .map(
          (h) =>
            `<li><span>Treino ${h.t}: ${TREINOS[h.t].t.toLowerCase()}<br><span class="sub peq">${br(h.d)}</span></span><b>${h.min} min</b></li>`,
        )
        .join("") || "<li>Seu primeiro treino vai aparecer aqui.</li>"
    }</ul></section>`;
  function grafico() {
    const s = $("#graf");
    if (!s || !E.med.length) return;
    const m = E.med.slice(-12),
      W = s.clientWidth,
      H = 200,
      v = m.map((x) => x.peso),
      lo = Math.min(...v) - 1,
      hi = Math.max(...v) + 1,
      x = (i) => (m.length < 2 ? W / 2 : 28 + (i * (W - 56)) / (m.length - 1)),
      y = (p) => 30 + ((hi - p) / (hi - lo)) * (H - 70);
    s.setAttribute("viewBox", `0 0 ${W} ${H}`);
    s.innerHTML =
      `<polyline points="${m.map((p, i) => x(i) + "," + y(p.peso)).join(" ")}" fill="none" stroke="var(--forte)" stroke-width="3"/>` +
      m
        .map(
          (p, i) =>
            `<circle cx="${x(i)}" cy="${y(p.peso)}" r="5" fill="var(--forte)"/>${m.length < 6 || i === 0 || i === m.length - 1 ? `<text x="${x(i)}" y="${y(p.peso) - 13}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${nf(p.peso, 1)}</text><text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="13" fill="var(--sub)">${br(p.d)}</text>` : ""}`,
        )
        .join("");
  }
  function tPerfil() {
    const p = E.p,
      l = [
        ["Idade", idade(p.nasc) + " anos"],
        ["Altura", nf(p.alt) + " cm"],
        ...(ta() ? [] : [["Peso atual", nf(p.peso, 1) + " kg"]]),
        [
          "Objetivo",
          p.obj === "massa" ? "Ganhar massa magra" : "Emagrecer e definir",
        ],
        [
          "Treina",
          { manha: "de manhã", tarde: "à tarde", noite: "à noite" }[p.hora] +
            `, ${p.dias} dias por semana`,
        ],
        ["Dores", p.dor.join(", ") || "nenhuma"],
        [
          "Restrições",
          p.restr
            .map(
              (r) =>
                ({ lactose: "lactose", gluten: "glúten", veg: "vegetariana" })[
                  r
                ],
            )
            .join(", ") || "nenhuma",
        ],
      ];
    return `<section class="foto"><img src="/novo/img/lara-halter.jpg" alt="Lara com um halter" style="object-position:50% 15%"><div><h2>${esc(p.nome)}</h2><p class="sub">Mudou alguma coisa? Atualize a anamnese e o app refaz o plano.</p><button class="bt" data-a="${E.ex ? "minha" : "refazer"}" style="justify-self:start">${E.ex ? "Fazer minha anamnese" : "Atualizar anamnese"}</button></div></section>
 <div class="g2"><section class="card"><h3>Seus dados</h3><p><a href="/anterior#bonus">Meus bônus</a> · <a href="/anterior">Conteúdos e registros anteriores</a></p><ul class="lista">${l.map((x) => `<li><span class="sub">${x[0]}</span><b style="white-space:normal;text-align:right">${esc(x[1])}</b></li>`).join("")}</ul></section>
 <section class="card col"><h3>Quando parar o treino</h3><p>Pare na hora se sentir tontura, visão escura, dor no peito ou palpitação, e procure atendimento. Em emergência, ligue 192 (SAMU).</p><p>Desconforto no músculo é normal. Dor em pontada na articulação, não.</p><h3>Privacidade</h3><p>Suas respostas ficam guardadas na sua conta. Você entra em qualquer celular com o mesmo e-mail.</p><button class="bt sec" data-a="apagar" style="justify-self:start">${apagar ? "Confirmar exclusão do plano e histórico" : "Apagar plano e histórico"}</button><h3>Sua conta</h3><p class="sub">${esc(eu.email)}</p><div class="lin"><button class="bt sec" data-a="senha">Trocar senha</button><button class="bt li" data-a="sair">Sair</button></div>${eu.role === "admin" ? '<a class="bt sec" style="text-decoration:none;text-align:center" href="/equipe.html#admin">Abrir administração</a>' : ""}</section></div>
 <p class="sub peq">${RESPONSAVEL ? "Responsável técnico: " + esc(RESPONSAVEL) + ". " : ""}App educativo. Não substitui consulta médica, nutricional ou acompanhamento de um profissional de educação física. Lara é uma personagem virtual.</p>`;
  }

  /* ---------- Descanso ---------- */
  function descanso(s) {
    clearInterval(tick);
    let ate = Date.now() + s * 1000;
    const el = $("#tempo");
    el.hidden = false;
    el.innerHTML =
      '<b></b><span>Descanse</span><button data-x="mais">+10 s</button><button data-x="pula">Pular</button>';
    const d = () => {
      const r = Math.ceil((ate - Date.now()) / 1000);
      if (r <= 0) {
        clearInterval(tick);
        el.querySelector("b").textContent = "0:00";
        el.querySelector("span").textContent = "Próxima série";
        try {
          navigator.vibrate?.([200, 100, 200]);
        } catch {}
        tick = setTimeout(() => (el.hidden = true), 2500);
        return;
      }
      el.querySelector("b").textContent =
        `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
    };
    d();
    tick = setInterval(d, 250);
    el.onclick = (e) => {
      const x = e.target.dataset.x;
      if (x === "mais") (ate += 10000), d();
      if (x === "pula") clearInterval(tick), (el.hidden = true);
    };
  }
  const paraTempo = () => {
    clearInterval(tick);
    $("#tempo").hidden = true;
  };

  /* ---------- Ações ---------- */
  $("#tela").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-a]");
    if (!b) return;
    const d = b.dataset,
      h = hoje();
    if (d.a !== "apagar") apagar = false;
    ({
      aba() {
        aba = d.t;
        refaz();
      },
      iniciar() {
        if (bloqueioTreino(E.p).m.length) return;
        if (!E.ses) E.ses = { t: d.t, f: {}, ini: Date.now() };
        salvar();
        if (location.hash === "#treino") {
          tela();
          scrollTo(0, 0);
        } else location.hash = "#treino";
      },
      serie() {
        const x = TREINOS[E.ses.t].b[d.i],
          f = E.ses.f[d.i] || [],
          k = +d.k,
          tem = f.includes(k);
        E.ses.f[d.i] = tem ? f.filter((z) => z !== k) : [...f, k];
        refaz();
        if (tem) paraTempo();
        else if (x.d && E.ses.f[d.i].length < x.s) descanso(x.d);
        else {
          paraTempo();
          toast("Exercício concluído");
        }
      },
      fim() {
        if (!Object.values(E.ses.f).flat().length) {
          toast("Marque pelo menos uma série antes de finalizar");
          return;
        }
        E.hist.push({
          d: h,
          t: E.ses.t,
          min: Math.max(
            1,
            Math.min(240, Math.round((Date.now() - E.ses.ini) / 60000)),
          ),
        });
        E.ses = null;
        aba = null;
        paraTempo();
        salvar();
        location.hash = "#hoje";
        toast("Treino salvo. Muito bem!");
      },
      cancela() {
        if (!confirm("Descartar as séries desta sessão?")) return;
        E.ses = null;
        paraTempo();
        refaz();
        scrollTo(0, 0);
      },
      liberar() {
        E.p.liberada = h;
        refaz();
        scrollTo(0, 0);
      },
      agua() {
        E.agua[h] = Math.min(100000, Math.max(0, (E.agua[h] || 0) + +d.v));
        refaz();
      },
      ref() {
        const l = E.ref[h] || [];
        E.ref[h] = l.includes(d.k) ? l.filter((z) => z !== d.k) : [...l, d.k];
        refaz();
      },
      delm() {
        E.med = E.med.filter((m) => m.d !== d.d);
        if (E.med.length) E.p.peso = E.med.at(-1).peso;
        refaz();
      },
      refazer() {
        paraTempo();
        E.passo = 0;
        editando = { ...E.r, peso: String(E.p.peso).replace(".", ",") };
        anamnese();
      },
      minha() {
        editando = {};
        E.passo = 0;
        anamnese();
      },
      async apagar() {
        if (!apagar) {
          apagar = true;
          tela();
          return;
        }
        apagar = false;
        clearTimeout(espera);
        b.disabled = true;
        try {
          await fila;
          clearTimeout(espera);
          const result = await api("/plano", "DELETE");
          revision = result.revision;
          E = novo();
          editando = null;
          aba = null;
          pendente = false;
          paraTempo();
          status("");
          $("#tela").replaceChildren();
          $("#ana").replaceChildren();
          history.replaceState(null, "", "#hoje");
          inicio();
        } catch (e) {
          toast(e.message);
          b.disabled = false;
        }
      },
      senha() {
        trocar(false);
      },
      async sair() {
        await sair();
      },
    })[d.a]?.();
  });
  $("#tela").addEventListener("change", (ev) => {
    const t = ev.target;
    if (t.dataset.tr) {
      E.p.trocas = { ...E.p.trocas, [t.dataset.tr]: t.value };
      refaz();
    }
  });
  $("#tela").addEventListener("input", (ev) => {
    const t = ev.target;
    if (t.dataset.kg) {
      E.carga[t.dataset.kg] = t.value.slice(0, 12);
      salvar();
    }
  });
  $("#tela").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const v = (i) => num($("#m-" + i).value),
      p = v("peso");
    if (!(p >= 30 && p <= 250)) {
      toast("Confira o peso, em quilos");
      return;
    }
    const m = { d: hoje(), peso: p };
    for (const k of ["cint", "quad"])
      if (v(k) >= 40 && v(k) <= 220) m[k] = v(k);
    E.med = E.med.filter((x) => x.d !== m.d);
    E.med.push(m);
    E.p.peso = p;
    salvar();
    tela();
    toast("Medidas salvas. Dieta recalculada.");
  });
  addEventListener("hashchange", () => {
    if (E.p && !$("#app").hidden) {
      tela();
      scrollTo(0, 0);
    }
  });
  addEventListener("resize", () => {
    if (!$("#app").hidden) grafico();
  });
  const formEnt = (tit, txt, campos, bt, extra = "") => {
    mostrar("ent");
    $("#fe").innerHTML =
      `<h1>${tit}</h1><p class="sub">${txt}</p>${campos}<p role="alert" id="ee"></p><button class="bt">${bt}</button>${extra}`;
  };
  const aoEnviar = (fn) =>
    ($("#fe").onsubmit = async (ev) => {
      ev.preventDefault();
      const b = $("#fe button.bt"),
        er = $("#ee");
      er.textContent = "";
      b.disabled = true;
      try {
        await fn();
      } catch (e) {
        er.textContent = e.message;
      }
      b.disabled = false;
    });
  async function sair() {
    await enviar();
    if (
      pendente &&
      eu &&
      !confirm("Há mudanças que não foram salvas. Sair e descartá-las?")
    )
      return;
    try {
      await api("/logout", "POST");
    } catch (e) {
      if (e.s !== 401) {
        toast("Não foi possível sair. Tente novamente.");
        return;
      }
    }
    history.replaceState(null, "", "/");
    entrada();
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-sair]")) sair();
  });
  function entrada(msg) {
    eu = null;
    pendente = false;
    aba = null;
    editando = null;
    apagar = false;
    E = novo();
    clearTimeout(espera);
    paraTempo();
    status("");
    $("#tela").replaceChildren();
    $("#ana").replaceChildren();
    formEnt(
      "Que bom ter você aqui",
      "Entre com o e-mail que você usou na compra.",
      cp(
        "email",
        "E-mail",
        'type="email" autocomplete="username" autocapitalize="none"',
        "",
      ) +
        cp(
          "senha",
          "Senha",
          'type="password" autocomplete="current-password"',
          "",
        ),
      "Entrar",
      '<p class="sub peq">Esqueceu a senha? Fale com o suporte que enviou o seu acesso.</p>',
    );
    if (msg) $("#ee").textContent = msg;
    aoEnviar(async () => {
      await api("/login", "POST", {
        email: $("#email").value,
        password: $("#senha").value,
      });
      await abrir();
    });
  }
  function trocar(prim) {
    formEnt(
      prim ? "Crie a sua senha" : "Trocar senha",
      prim
        ? "Você entrou com a senha provisória. Crie uma só sua para proteger os seus dados."
        : "Use uma senha que só você saiba.",
      (prim
        ? ""
        : cp(
            "atual",
            "Senha atual",
            'type="password" autocomplete="current-password"',
            "",
          )) +
        cp(
          "nova",
          "Nova senha, com 8 caracteres ou mais",
          'type="password" autocomplete="new-password"',
          "",
        ) +
        cp(
          "nova2",
          "Repita a nova senha",
          'type="password" autocomplete="new-password"',
          "",
        ),
      "Salvar senha",
      prim
        ? '<button type="button" class="bt li" data-sair>Sair</button>'
        : '<button type="button" class="bt li" id="vt">Voltar</button>',
    );
    if (!prim) $("#vt").onclick = entrar;
    aoEnviar(async () => {
      const n = $("#nova").value;
      if (n.length < 8) throw new Error("Use pelo menos 8 caracteres.");
      if (n !== $("#nova2").value)
        throw new Error("As duas senhas estão diferentes.");
      if (!prim && !$("#atual").value)
        throw new Error("Escreva a senha atual.");
      await api("/me/password", "PUT", {
        currentPassword: prim ? "" : $("#atual").value,
        newPassword: n,
      });
      if (prim) await abrir();
      else {
        $("#fe").replaceChildren();
        entrar();
        toast("Senha trocada");
      }
    });
  }
  async function abrir() {
    const m = await api("/me");
    if (!m.user) {
      entrada();
      return;
    }
    eu = m.user;
    if (m.trocarSenha) {
      trocar(true);
      return;
    }
    const { plano, revision: rev } = await api("/plano");
    $("#fe").replaceChildren();
    revision = rev;
    E = { ...novo(), ...plano };
    pendente = false;
    E.p ? entrar() : inicio();
  }
  abrir().catch(() =>
    entrada("Sem conexão com o servidor. Confira a internet e tente de novo."),
  );
}
