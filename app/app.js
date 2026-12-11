// Painel da demonstração. Só mostra o que o motor Python gerou em data.js;
// nenhum custo é recalculado aqui.

"use strict";

const STATUS = {
  "bate": { rotulo: "ao centavo", classe: "bate", cor: "var(--ok)" },
  "diverge": { rotulo: "diverge", classe: "diverge", cor: "var(--critico)" },
  "furo": { rotulo: "furo", classe: "furo", cor: "var(--atencao)" },
  "sem ficha": { rotulo: "sem ficha", classe: "semficha", cor: "var(--neutro)" },
};

let cenarioAtual = "atual";
let pratoSel = null;

function brl(v) {
  if (v === null || v === undefined) return "–";
  const s = Math.abs(v).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (v < -0.004 ? "-" : "") + "R$ " + s;
}
function pct(v) { return v === null || v === undefined ? "–" : v.toFixed(1).replace(".", ",") + "%"; }
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function chip(status) {
  const s = STATUS[status];
  return `<span class="chip ${s.classe}">${s.rotulo}</span>`;
}
function dados() { return DADOS.cenarios[cenarioAtual]; }

// ------------------------------ topo ------------------------------------
function renderTopo() {
  const d = dados();
  document.getElementById("sub-restaurante").textContent =
    `${DADOS.restaurante} · reconciliação do custo do cardápio em camadas`;
  document.getElementById("kpi-ok").textContent = d.aoCentavo;
  document.getElementById("kpi-total").textContent = d.total;

  const contagem = {};
  for (const p of d.pratos) contagem[p.status] = (contagem[p.status] || 0) + 1;
  const ordem = ["bate", "furo", "diverge", "sem ficha"];
  document.getElementById("barra-status").innerHTML = ordem
    .filter(s => contagem[s])
    .map(s => `<span style="flex:${contagem[s]};background:${STATUS[s].cor}" title="${STATUS[s].rotulo}: ${contagem[s]}"></span>`)
    .join("");
  document.getElementById("legenda").innerHTML = ordem
    .filter(s => contagem[s])
    .map(s => `<span><i style="background:${STATUS[s].cor}"></i>${STATUS[s].rotulo} ${contagem[s]}</span>`)
    .join("");

  const terceiros = d.pendencias.filter(p => p.terceiro).length;
  document.getElementById("kpi-extra").innerHTML = `
    <div><div class="r">Pendências na lista</div><div class="v">${d.pendencias.length}</div></div>
    <div><div class="r">Dependem de terceiros</div><div class="v">${terceiros}</div></div>`;

  document.getElementById("lista-camadas").innerHTML = d.camadas.map(c => `
    <li class="camada ${c.ok === c.total ? "" : "falha"}">
      <span class="n">${c.numero}</span>
      <div><div class="nome">${esc(c.nome)}</div><div class="pergunta">${esc(c.pergunta)}</div></div>
      <span class="placar">${c.ok}/${c.total}</span>
    </li>`).join("");

  const aviso = document.getElementById("aviso-cenario");
  if (cenarioAtual === "erroFabricado") {
    aviso.hidden = false;
    aviso.innerHTML = `Erro plantado de propósito: <strong>+R$ 0,02</strong> no custo registrado de
      <strong>${esc(DADOS.erroFabricadoEm)}</strong>, logo acima da tolerância de R$ 0,01.
      A camada 2 tem que acusar. Se não acusasse, nenhum "bate" deste painel valeria nada.`;
  } else {
    aviso.hidden = true;
  }
}

// ------------------------------ pratos ----------------------------------
function renderPratos() {
  const tbody = document.querySelector("#tabela-pratos tbody");
  tbody.innerHTML = dados().pratos.map(p => {
    const dif = p.registrado === null || p.recalculado === null ? null : p.recalculado - p.registrado;
    const difTxt = dif === null ? "–" : brl(dif);
    const ruim = dif !== null && Math.abs(dif) > DADOS.tolerancia + 1e-9;
    const cmv = p.recalculado === null ? null : (p.recalculado / p.preco) * 100;
    return `<tr data-id="${p.id}" tabindex="0" class="${p.id === pratoSel ? "sel" : ""}">
      <td><div class="prato-nome">${esc(p.nome)}</div><div class="prato-cat">${esc(p.categoria)} · ${brl(p.preco)}</div></td>
      <td class="num col-opc">${brl(p.registrado)}</td>
      <td class="num">${brl(p.recalculado)}</td>
      <td class="num ${ruim ? "dif-ruim" : ""}">${difTxt}</td>
      <td class="num col-opc">${pct(cmv)}</td>
      <td>${chip(p.status)}</td>
    </tr>`;
  }).join("");
  for (const tr of tbody.querySelectorAll("tr")) {
    const abrir = () => { pratoSel = tr.dataset.id; renderPratos(); renderArvore(); };
    tr.addEventListener("click", abrir);
    tr.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(); } });
  }
}

function renderNo(n) {
  const filhos = n.filhos.length ? `<ul>${n.filhos.map(renderNo).join("")}</ul>` : "";
  const q = n.qtd >= 10 ? Math.round(n.qtd) : n.qtd.toFixed(1).replace(".", ",");
  return `<li>
    <div class="no ${n.tipo} ${n.furo ? "furo" : ""}">
      <span><span class="nm">${esc(n.nome)}</span> <span class="q">${q} ${n.un}</span></span>
      <span class="c">${brl(n.custo)}</span>
    </div>${filhos}</li>`;
}

function blocoPreparos(p) {
  if (!p.preparosDivergentes || !p.preparosDivergentes.length) return "";
  return p.preparosDivergentes.map(id => {
    const r = dados().preparos.find(x => x.id === id);
    return `<div class="preparo-diverge"><strong>${esc(r.nome)}</strong> diverge na camada 3:
      registrado ${brl(r.registrado)}/${r.un} (${esc(r.origem)}), recalculado ${brl(r.recalculado)}/${r.un}.
      Consertar o preparo resolve todos os pratos que usam ele.</div>`;
  }).join("");
}

function renderArvore() {
  const painel = document.getElementById("painel-arvore");
  const p = dados().pratos.find(x => x.id === pratoSel);
  if (!p) {
    painel.innerHTML = `<h2>Árvore de custo</h2><p class="vazio">Escolha um prato na tabela.</p>`;
    return;
  }
  const cab = `<div class="titulo">${esc(p.nome)}</div>
    <div class="linha-status">${chip(p.status)}<span class="causa">${esc(p.causa || "registrado e recálculo batem; nenhum furo")}</span></div>`;
  if (!p.arvore) {
    painel.innerHTML = cab + `<p class="vazio">Prato à venda sem ficha técnica: não há como saber o custo nem o CMV.
      A pendência vai para a cozinha na lista única.</p>`;
    return;
  }
  const dif = p.recalculado - p.registrado;
  painel.innerHTML = cab + `
    <div class="comparativo">
      <div><div class="r">Registrado</div><div class="v">${brl(p.registrado)}</div></div>
      <div><div class="r">Recalculado</div><div class="v">${brl(p.recalculado)}</div></div>
      <div><div class="r">Diferença</div><div class="v" style="color:${Math.abs(dif) > DADOS.tolerancia + 1e-9 ? "var(--critico)" : "inherit"}">${brl(dif)}</div></div>
    </div>
    ${blocoPreparos(p)}
    <ul class="arvore">${p.arvore.filhos.map(renderNo).join("")}</ul>
    <div class="nota-arvore">Recalculado do zero a partir do preço de compra de cada insumo.
      Preparos entram pelo custo por grama ou ml do lote pronto (o rendimento já carrega a perda);
      abaixo de cada preparo aparece só a fração do lote que esta porção consome.</div>`;
}

// ------------------------------ listas ----------------------------------
function renderListas() {
  const d = dados();
  document.getElementById("lista-pendencias").innerHTML = d.pendencias.map(p => `
    <div class="pend">
      <span class="quem ${p.terceiro ? "terceiro" : ""}">${esc(p.quem)}</span>
      <div><span class="item">${esc(p.item)}</span><span class="prio ${p.prioridade === "baixa" ? "baixa" : ""}">${esc(p.prioridade)}</span>
        <div class="precisa">${esc(p.precisa)}</div></div>
      <div class="porque">${esc(p.porque)}</div>
    </div>`).join("") || `<p class="vazio">Nenhuma pendência.</p>`;

  document.getElementById("lista-furos").innerHTML = d.furos.map(f => `
    <div class="mini"><div><strong>${esc(f.insumo)}</strong><div class="det">usado em ${esc(f.pratos.join(", "))}</div></div>
    <span class="chip furo">${esc(f.motivo)}</span></div>`).join("") || `<p class="vazio">Nenhum furo.</p>`;

  document.getElementById("lista-drift").innerHTML = d.drift.map(x => `
    <div class="mini"><div><strong>${esc(x.nome)}</strong><div class="det">${esc(x.tipo)} com custo digitado</div></div>
    <span class="chip ${x.situacao === "drift" ? "diverge" : "risco"}">${esc(x.situacao)}</span></div>`).join("")
    || `<p class="vazio">Nenhum custo digitado.</p>`;

  document.querySelector("#tabela-contraprova tbody").innerHTML = DADOS.contraprova.map(c => `
    <tr><td>${esc(c.descricao)}</td><td>${chip(c.esperado)}</td><td>${chip(c.obtido)}</td>
    <td class="${c.ok ? "ok" : "xx"}">${c.ok ? "ok" : "falhou"}</td></tr>`).join("");
}

// ------------------------------ cenário ---------------------------------
function trocarCenario(nome) {
  cenarioAtual = nome;
  for (const b of document.querySelectorAll(".aba")) {
    const ativa = b.dataset.cenario === nome;
    b.classList.toggle("ativa", ativa);
    b.setAttribute("aria-selected", ativa ? "true" : "false");
  }
  if (nome === "erroFabricado") {
    const alvo = dados().pratos.find(p => p.nome === DADOS.erroFabricadoEm);
    if (alvo) pratoSel = alvo.id;
  }
  render();
}

function render() {
  renderTopo();
  renderPratos();
  renderArvore();
  renderListas();
}

document.querySelectorAll(".aba").forEach(b => b.addEventListener("click", () => trocarCenario(b.dataset.cenario)));
const params = new URLSearchParams(location.search);
pratoSel = params.get("prato") || "D04";
if (params.get("cenario") === "erroFabricado") trocarCenario("erroFabricado");
else render();
