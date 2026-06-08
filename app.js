const LS_KEY = "proflux_enterprise_ai_demo_v1";

const seedState = () => ({
  user: { name: "Administrador Master", role: "Gestor", function: "PCM" },
  assets: [
    { id: "AST-001", tag: "MOINHO-02", name: "Moinho de Clinquer 02", unit: "Planta BR-SP", area: "Moagem", costCenter: "CC-4301", criticality: "A", status: "PARADO", mtbf: "420h", mttr: "9.2h", cost: 184500 },
    { id: "AST-002", tag: "PRENS-100T", name: "Prensa Hidraulica 100T", unit: "Planta BR-SP", area: "Prensagem", costCenter: "CC-2109", criticality: "A", status: "EM MANUTENCAO", mtbf: "680h", mttr: "4.1h", cost: 92200 },
    { id: "AST-003", tag: "MOT-EXT-01", name: "Motor Extrusora Linha 1", unit: "Planta BR-MG", area: "Extrusao", costCenter: "CC-1180", criticality: "B", status: "OPERANDO", mtbf: "910h", mttr: "2.7h", cost: 31800 },
    { id: "AST-004", tag: "CNC-TOR-05", name: "Torno CNC 05", unit: "Planta BR-SP", area: "Usinagem", costCenter: "CC-5700", criticality: "B", status: "ALERTA", mtbf: "510h", mttr: "5.6h", cost: 77300 },
    { id: "AST-005", tag: "PUMP-09", name: "Bomba de Agua Industrial", unit: "Planta BR-BA", area: "Utilidades", costCenter: "CC-4410", criticality: "A", status: "AGUARDANDO PECA", mtbf: "360h", mttr: "7.5h", cost: 120400 }
  ],
  serviceRequests: [
    { id: "SS-7801", assetTag: "MOINHO-02", origin: "Checklist Recebimento", requester: "Operador Campo", symptom: "Ruido anormal no mancal, aquecimento e vibracao elevada", priority: "CRITICA", status: "APROVACAO_PCM", createdAt: "2026-05-27 08:10", ai: "Gerar OS com mecanica, eletrica, usinagem e teste funcional." },
    { id: "SS-7802", assetTag: "CNC-TOR-05", origin: "Campo", requester: "Supervisor Usinagem", symptom: "Oscilacao no spindle em alta rotacao", priority: "ALTA", status: "TRIAGEM", createdAt: "2026-05-27 10:25", ai: "Verificar rolamento do spindle e alinhamento." }
  ],
  workOrders: [
    { id: "OS-1020", ssId: "SS-7801", assetTag: "MOINHO-02", title: "Substituicao do rolamento SKF 6205 do mancal principal", status: "AGUARDANDO_RCA", priority: "CRITICA", criticality: "A", requester: "Operador Campo", pcm: "Eng. Marcos", plannedStart: "2026-05-28 08:00", plannedEnd: "2026-05-30 18:00", replannedEnd: "", replanReason: "", realStart: "2026-05-28 08:15", technicalEnd: "", adminEnd: "", costPlanned: 28500, costReal: 18420, delayRisk: true, delayText: "Rolamento SKF 6205 sem estoque local. Unidade 02 possui 2 unidades. Compra externa impacta +4 dias.", description: "Ruido anormal no mancal, temperatura de 110C e vibracao acima do limite." },
    { id: "OS-1028", ssId: "SS-7798", assetTag: "PRENS-100T", title: "Vazamento hidraulico no cilindro principal", status: "EM_EXECUCAO", priority: "ALTA", criticality: "A", requester: "Operacao", pcm: "Ana PCM", plannedStart: "2026-05-27 09:00", plannedEnd: "2026-05-28 16:00", replannedEnd: "", replanReason: "", realStart: "2026-05-27 09:20", technicalEnd: "", adminEnd: "", costPlanned: 16400, costReal: 9200, delayRisk: false, delayText: "", description: "Vazamento identificado no retorno hidraulico." },
    { id: "OS-1029", ssId: "SS-7799", assetTag: "MOT-EXT-01", title: "Troca do estator principal", status: "PLANEJADA", priority: "MEDIA", criticality: "B", requester: "Manutencao", pcm: "Carlos PCM", plannedStart: "2026-05-29 07:30", plannedEnd: "2026-05-29 17:30", replannedEnd: "", replanReason: "", realStart: "", technicalEnd: "", adminEnd: "", costPlanned: 22100, costReal: 0, delayRisk: false, delayText: "", description: "Isolacao baixa no estator." }
  ],
  tasks: [
    { id: "T-001", osId: "OS-1020", code: "MEC-01", desc: "Desmontar protecoes e acessar mancal principal", sector: "Manutencao", function: "Mecanica", owner: "Joao M.", plannedStart: "2026-05-28 08:00", plannedEnd: "2026-05-28 10:00", plannedHours: 2, realHours: 1.6, status: "CONCLUIDA", materials: "Ferramental padrao", evidence: "Foto protecao removida" },
    { id: "T-002", osId: "OS-1020", code: "MEC-02", desc: "Substituir rolamento SKF 6205", sector: "Manutencao", function: "Mecanica", owner: "Joao M.", plannedStart: "2026-05-28 10:30", plannedEnd: "2026-05-28 14:30", plannedHours: 4, realHours: 0, status: "AGUARDANDO_MATERIAL", materials: "Rolamento SKF 6205", evidence: "Foto rolamento danificado" },
    { id: "T-003", osId: "OS-1020", code: "ELT-01", desc: "Bloquear painel e validar LOTO", sector: "Eletrica", function: "Eletrica", owner: "Marina E.", plannedStart: "2026-05-28 08:00", plannedEnd: "2026-05-28 08:40", plannedHours: .7, realHours: .7, status: "CONCLUIDA", materials: "Cadeado LOTO", evidence: "Foto LOTO" },
    { id: "T-004", osId: "OS-1020", code: "USI-01", desc: "Recuperar alojamento do mancal se houver ovalizacao", sector: "Usinagem", function: "Usinagem", owner: "Equipe Usinagem", plannedStart: "2026-05-28 15:00", plannedEnd: "2026-05-29 12:00", plannedHours: 6, realHours: 0, status: "PROGRAMADA", materials: "Inserto, micrometro", evidence: "Medicao dimensional" },
    { id: "T-005", osId: "OS-1020", code: "ALM-01", desc: "Separar rolamento ou providenciar transferencia da Unidade 02", sector: "Almoxarifado", function: "Almoxarifado", owner: "Almox BR-SP", plannedStart: "2026-05-28 09:00", plannedEnd: "2026-05-28 12:00", plannedHours: 3, realHours: 0, status: "PENDENTE", materials: "SKF 6205", evidence: "Reserva/transferencia" },
    { id: "T-006", osId: "OS-1028", code: "MEC-10", desc: "Trocar vedacao do cilindro principal", sector: "Manutencao", function: "Mecanica", owner: "Marcos", plannedStart: "2026-05-27 09:00", plannedEnd: "2026-05-27 13:00", plannedHours: 4, realHours: 2.8, status: "EM_EXECUCAO", materials: "Kit vedacao", evidence: "Foto vazamento" }
  ],
  partRequests: [
    { id: "PR-5001", osId: "OS-1020", taskId: "T-002", part: "Rolamento SKF 6205", qty: 1, requester: "Joao M.", urgency: "CRITICA", status: "AGUARDANDO_GESTOR", localStock: 0, otherUnit: "Unidade 02", otherStock: 2, eta: "", impact: "+4 dias se compra externa" }
  ],
  inventory: [
    { part: "Rolamento SKF 6205", unit: "Planta BR-SP", qty: 0, min: 2 },
    { part: "Rolamento SKF 6205", unit: "Unidade 02", qty: 2, min: 1 },
    { part: "Kit Vedacao Hidraulica 100T", unit: "Planta BR-SP", qty: 4, min: 2 },
    { part: "Sensor Vibracao IFM", unit: "Planta BR-SP", qty: 1, min: 3 }
  ],
  purchases: [
    { id: "SC-9201", osId: "OS-1025", part: "Selo mecanico PUMP-09", supplier: "SKF Distribuidora", status: "COTACAO", eta: "2026-05-31", value: 14500 }
  ],
  checklists: [
    { id: "CK-DEV-01", type: "Devolucao", assetTag: "MOINHO-02", status: "FINALIZADO", photos: 3, result: "Sintomas criticos registrados" },
    { id: "CK-REC-01", type: "Recebimento", assetTag: "MOINHO-02", status: "FINALIZADO", photos: 4, result: "Divergencia: aquecimento e folga axial" }
  ],
  alerts: [
    { id: "AI-001", level: "CRITICO", title: "Risco de atraso na OS-1020", text: "Rolamento SKF 6205 sem estoque local. Existe saldo na Unidade 02. Sugestao: transferencia interna ate 28/05.", action: "Solicitar Transferencia", osId: "OS-1020" },
    { id: "AI-002", level: "ALTA", title: "CNC-TOR-05 com falha previsivel", text: "Vibracao subiu 20% em 3h. Recomenda-se inspecao do spindle.", action: "Criar SS", osId: "" }
  ],
  timelines: [
    { at: "27/05 08:10", entity: "SS-7801", text: "Checklist de devolucao gerou solicitacao automatica para MOINHO-02." },
    { at: "27/05 11:30", entity: "OS-1020", text: "PCM aprovou SS e IA gerou OS com tarefas por funcao." },
    { at: "28/05 09:10", entity: "PR-5001", text: "Tecnico solicitou rolamento SKF 6205 dentro da tarefa MEC-02." },
    { at: "28/05 09:12", entity: "AI-001", text: "IA detectou risco de atraso e localizou estoque na Unidade 02." }
  ],
  aiLogs: [
    { id: "LOG-IA-01", module: "Checklist", prompt: "Gerar checklist de recebimento para moinho com aquecimento", response: "12 itens gerados com 4 fotos obrigatorias", confidence: "94%", status: "ACEITO" },
    { id: "LOG-IA-02", module: "RCA", prompt: "Analisar folga axial e temperatura 110C", response: "Causa provavel: erro de tolerancia no mancal", confidence: "91%", status: "PENDENTE" }
  ]
});

let state = loadState();
let route = parseRoute();
let activeTab = "Resumo";

function loadState() {
  try {
    const saved = localStorage.getItem(LS_KEY);
    return saved ? JSON.parse(saved) : seedState();
  } catch {
    return seedState();
  }
}
function saveState() { localStorage.setItem(LS_KEY, JSON.stringify(state)); }
function resetDemo() { localStorage.removeItem(LS_KEY); state = seedState(); saveState(); render(); toast("Demo reiniciada com dados originais."); }
function parseRoute() { return location.hash.replace(/^#\/?/, "") || "dashboard"; }
function go(path) { location.hash = "#/" + path; }
window.addEventListener("hashchange", () => { route = parseRoute(); activeTab = "Resumo"; render(); });

const statusBadge = (value) => {
  const v = String(value || "").toUpperCase();
  let cls = "blue";
  if (v.includes("CRIT") || v.includes("ATRAS") || v.includes("RCA") || v.includes("PARADO")) cls = "red";
  else if (v.includes("AGUARD") || v.includes("PAUS") || v.includes("ALTA") || v.includes("PEND")) cls = "amber";
  else if (v.includes("CONCL") || v.includes("FINAL") || v.includes("ENCERR") || v.includes("OPERANDO")) cls = "green";
  else if (v.includes("IA")) cls = "purple";
  return `<span class="badge ${cls}">${value}</span>`;
};
const money = (v) => `R$ ${Number(v || 0).toLocaleString("pt-BR")}`;
const byId = (id) => document.getElementById(id);

function render() {
  const app = byId("app");
  app.innerHTML = `
    <div class="shell">
      ${renderSidebar()}
      <main class="main">
        ${renderTopbar()}
        <section class="content">${renderRoute()}</section>
      </main>
    </div>`;
}

function renderSidebar() {
  const items = [
    ["DASHBOARDS GLOBAIS", [["dashboard", "Dashboard Executivo"], ["dashboard-operacional", "Dashboard Operacional"], ["alertas-ia", "Alertas da IA"], ["decisoes-pcm", "Decisoes Pendentes"], ["timeline-global", "Timeline Global"]]],
    ["ENGENHARIA E ATIVOS", [["ativos", "Ativos e Prontuarios"], ["arvore-ativos", "Arvore de Ativos"], ["historico-falhas", "Historico de Falhas"]]],
    ["CHECKLISTS", [["checklist-devolucao", "Checklist Devolucao"], ["checklist-recebimento", "Checklist Recebimento"], ["checklist-teste", "Checklist de Teste"], ["checklist-liberacao", "Checklist Liberacao"], ["checklist-ia", "Checklist IA"]]],
    ["TRIAGEM E S.S.", [["solicitacoes", "Solicitacoes"], ["aprovacao-ss", "Aprovacao PCM"]]],
    ["GESTAO DE O.S.", [["ordens-servico", "Painel O.S."], ["programacao-pcm", "Programacao PCM"], ["minhas-tarefas", "Minhas Tarefas"], ["execucao-funcao", "Execucao por Funcao"]]],
    ["SUPRIMENTOS", [["solicitacao-pecas", "Solicitacao de Pecas"], ["almoxarifado", "Almoxarifado Local"], ["estoque-unidades", "Estoque Outras Unidades"], ["compras", "Compras / Requisicoes"]]],
    ["QUALIDADE E IA", [["rca", "Wizard RCA"], ["planos-acao", "Planos de Acao"], ["logs-ia", "Logs da IA"], ["base-conhecimento", "Base de Conhecimento"]]],
    ["ADMINISTRACAO", [["integracoes", "Monitor API"], ["usuarios", "Usuarios e Permissoes"]]]
  ];
  return `<aside class="sidebar">
    <div class="brand"><div class="brand-mark">P</div><div><h1>PROFLUX</h1><span>ENTERPRISE AI</span></div></div>
    <input class="menu-search" placeholder="Buscar menu..." oninput="filterMenu(this.value)" />
    <div id="menu-list">${items.map(([title, links]) => `
      <div class="nav-section" data-section="${title}">
        <p class="nav-title">${title}</p>
        ${links.map(([path, label]) => `<a class="nav-item ${route === path ? "active" : ""}" href="#/${path}"><span>${label}</span></a>`).join("")}
      </div>`).join("")}</div>
    <div class="sidebar-footer">Proflux v3.0.0 - DB Local</div>
  </aside>`;
}
function filterMenu(value) {
  document.querySelectorAll(".nav-item").forEach((a) => {
    a.style.display = a.textContent.toLowerCase().includes(value.toLowerCase()) ? "flex" : "none";
  });
}
function renderTopbar() {
  return `<header class="topbar">
    <div class="global-search">⌕ <input placeholder="Buscar O.S., TAG, peça, fornecedor..." onkeydown="if(event.key==='Enter') globalSearch(this.value)" /></div>
    <div class="toolbar no-print">
      <button class="btn" onclick="openNewSS()">+ Nova S.S.</button>
      <button class="btn primary" onclick="openChecklistAi()">Gerar Checklist IA</button>
      <button class="btn ghost" onclick="resetDemo()">Reset Demo</button>
    </div>
    <div class="userbox"><div class="avatar">A</div><div><strong>${state.user.name}</strong><span>${state.user.role}</span></div></div>
  </header>`;
}
function globalSearch(value) {
  const term = value.toUpperCase();
  const os = state.workOrders.find((o) => o.id.includes(term) || o.assetTag.includes(term));
  if (os) return go(`ordens-servico/${os.id}`);
  const asset = state.assets.find((a) => a.tag.includes(term));
  if (asset) return go("ativos");
  toast("Busca mock: nenhum registro encontrado.");
}

function renderRoute() {
  if (route.startsWith("ordens-servico/")) {
    const parts = route.split("/");
    if (parts[2] === "impressao") return renderPrintPage(parts[1]);
    return renderWorkOrderDetail(parts[1]);
  }
  const map = {
    dashboard: renderDashboard,
    "dashboard-operacional": renderOperationalDashboard,
    "alertas-ia": renderAlerts,
    "decisoes-pcm": renderDecisions,
    "timeline-global": renderTimeline,
    ativos: renderAssets,
    "arvore-ativos": renderAssetTree,
    "historico-falhas": renderFailureHistory,
    "checklist-devolucao": () => renderChecklistFlow("Devolucao"),
    "checklist-recebimento": () => renderChecklistFlow("Recebimento"),
    "checklist-teste": () => renderChecklistFlow("Teste"),
    "checklist-liberacao": () => renderChecklistFlow("Liberacao"),
    "checklist-ia": renderChecklistAi,
    solicitacoes: renderServiceRequests,
    "aprovacao-ss": renderServiceRequests,
    "ordens-servico": renderKanban,
    "programacao-pcm": renderScheduling,
    "minhas-tarefas": () => renderTasks("Mecanica"),
    "execucao-funcao": () => renderTasks("Eletrica"),
    "solicitacao-pecas": renderPartRequests,
    almoxarifado: renderWarehouse,
    "estoque-unidades": renderOtherStock,
    compras: renderPurchases,
    rca: renderRca,
    "planos-acao": renderActionPlans,
    "logs-ia": renderAiLogs,
    "base-conhecimento": renderKnowledge,
    integracoes: renderIntegrations,
    usuarios: renderUsers
  };
  return (map[route] || renderDashboard)();
}

function pageHead(title, desc, actions = "") {
  return `<div class="page-head"><div><h2>${title}</h2><p>${desc}</p></div><div class="toolbar">${actions}</div></div>`;
}
function renderDashboard() {
  const critical = state.workOrders.filter((o) => o.priority === "CRITICA").length;
  const delayedParts = state.partRequests.filter((p) => p.status !== "ATENDIDA").length;
  return `${pageHead("Central de Comando Multinacional", "Visao executiva em tempo real: manutencao, PCM, suprimentos, custos e IA.",
    `<button class="btn primary" onclick="go('ordens-servico/OS-1020')">Abrir OS-1020</button><button class="btn" onclick="printWorkOrder('OS-1020')">Imprimir O.S.</button>`)}
    <div class="grid kpis">
      ${kpi("Disponibilidade", "94.2%", "+1.2% vs mes anterior", "good")}
      ${kpi("O.S. Criticas", critical, "Risco operacional", "bad")}
      ${kpi("Pecas Travando", delayedParts, "Almox/compras", "warn")}
      ${kpi("Custo YTD", money(1280000), "98% do budget", "blue")}
      ${kpi("Wrench Time", "62%", "Meta 65%", "good")}
      ${kpi("Alertas IA", state.alerts.length, "Decisoes pendentes", "purple")}
    </div>
    <div class="grid two" style="margin-top:16px">
      <div class="card">
        <div class="section-title"><h3>O.S. criticas e gargalos</h3><button class="btn" onclick="go('ordens-servico')">Ver Kanban</button></div>
        ${osTable(state.workOrders)}
      </div>
      <div class="card ai-panel">
        <div class="section-title"><h3>Decisoes e alertas IA</h3><button class="btn" onclick="go('alertas-ia')">Abrir alertas</button></div>
        ${state.alerts.map(a => `<div class="task"><div><h4>${a.title}</h4><p>${a.text}</p>${statusBadge(a.level)}</div><button class="btn primary" onclick="${a.osId ? `go('ordens-servico/${a.osId}')` : `openNewSS()`}">${a.action}</button></div>`).join("")}
      </div>
    </div>
    <div class="grid three" style="margin-top:16px">
      <div class="card">${miniModule("PCM", "Programar tarefas, capacidade, replanejamentos", "programacao-pcm")}</div>
      <div class="card">${miniModule("Almoxarifado", "Reservas, transferencias, baixa por O.S.", "almoxarifado")}</div>
      <div class="card">${miniModule("Compras", "Requisicoes, cotacoes, SLA e previsoes", "compras")}</div>
    </div>`;
}
function kpi(label, value, foot, cls) { return `<div class="card kpi"><label>${label}</label><strong class="${cls}">${value}</strong><span>${foot}</span></div>`; }
function miniModule(title, text, path) { return `<h3>${title}</h3><p style="color:var(--muted)">${text}</p><button class="btn primary" onclick="go('${path}')">Abrir modulo</button>`; }
function osTable(list) {
  return `<div class="table-wrap"><table><thead><tr><th>O.S.</th><th>Equipamento</th><th>Status</th><th>Prazo / risco</th><th>Acao</th></tr></thead><tbody>
    ${list.map(o => `<tr class="clickable" onclick="go('ordens-servico/${o.id}')"><td><strong>${o.id}</strong></td><td>${o.assetTag}<br><small>${o.title}</small></td><td>${statusBadge(o.status)}</td><td>${o.delayRisk ? `<span class="bad">${o.delayText}</span>` : o.plannedEnd}</td><td><button class="btn" onclick="event.stopPropagation();go('ordens-servico/${o.id}')">Abrir</button></td></tr>`).join("")}
  </tbody></table></div>`;
}

function renderOperationalDashboard() { return renderDashboard().replace("Central de Comando Multinacional", "Dashboard Operacional PCM"); }
function renderAlerts() { return `${pageHead("Alertas da IA", "Riscos de atraso, pecas, compras, RCA e decisoes urgentes.")}<div class="grid">${state.alerts.map(a => `<div class="card ai-panel"><h3>${a.title}</h3><p>${a.text}</p>${statusBadge(a.level)} <button class="btn primary" onclick="${a.osId ? `go('ordens-servico/${a.osId}')` : `openNewSS()`}">${a.action}</button></div>`).join("")}</div>`; }
function renderDecisions() { return `${pageHead("Decisoes Pendentes do PCM", "Aprovacoes que podem travar prazo, custo ou liberacao.")}<div class="grid two"><div class="card">${osTable(state.workOrders.filter(o => o.delayRisk || o.status.includes("RCA")))}</div><div class="card">${renderPartRequestCards()}</div></div>`; }
function renderTimeline() { return `${pageHead("Timeline Global", "Caixa preta operacional de eventos do PROFLUX.")}<div class="card"><div class="timeline">${state.timelines.map(e => `<div class="event"><time>${e.at}</time><div><strong>${e.entity}</strong><span>${e.text}</span></div></div>`).join("")}</div></div>`; }

function renderAssets() {
  return `${pageHead("Ativos e Prontuarios", "Cadastro tecnico, criticidade, custos, historico e prontuario 360.", `<button class="btn primary" onclick="toast('Novo ativo mock criado no modo demo.')">+ Novo Ativo</button>`)}
    <div class="grid kpis">${kpi("Ativos", state.assets.length, "multiunidade", "blue")}${kpi("Criticidade A", state.assets.filter(a=>a.criticality==='A').length, "prioridade alta", "bad")}${kpi("Parados", state.assets.filter(a=>a.status==='PARADO').length, "acao imediata", "warn")}${kpi("Custo acumulado", money(state.assets.reduce((s,a)=>s+a.cost,0)), "ativos monitorados", "green")}${kpi("MTTR medio", "5.8h", "ult. 90 dias", "blue")}${kpi("Docs", 38, "manuais e laudos", "purple")}</div>
    <div class="card" style="margin-top:16px"><div class="section-title"><h3>Inventario tecnico</h3><input class="menu-search" style="width:320px;margin:0" placeholder="Filtrar TAG..." /></div>
    <div class="table-wrap"><table><thead><tr><th>TAG</th><th>Equipamento</th><th>Unidade</th><th>Crit.</th><th>Status</th><th>MTBF/MTTR</th><th>Custo</th><th>Acoes</th></tr></thead><tbody>
      ${state.assets.map(a => `<tr><td><strong>${a.tag}</strong></td><td>${a.name}<br><small>${a.area}</small></td><td>${a.unit}</td><td>${statusBadge(a.criticality)}</td><td>${statusBadge(a.status)}</td><td>${a.mtbf} / ${a.mttr}</td><td>${money(a.cost)}</td><td><button class="btn" onclick="openAsset('${a.tag}')">Prontuario</button></td></tr>`).join("")}
    </tbody></table></div></div>`;
}
function openAsset(tag) {
  const os = state.workOrders.find(o => o.assetTag === tag);
  if (os) go(`ordens-servico/${os.id}`); else toast("Prontuario sem O.S. ativa no modo demo.");
}
function renderAssetTree() { return `${pageHead("Arvore de Ativos", "Estrutura hierarquica por unidade, area e equipamento.")}<div class="grid two"><div class="card"><h3>Planta BR-SP</h3><div class="timeline">${state.assets.map(a=>`<div class="event"><time>${a.criticality}</time><div><strong>${a.tag}</strong><span>${a.name} - ${a.area}</span></div></div>`).join("")}</div></div><div class="card ai-panel"><h3>IA de criticidade</h3><p>MOINHO-02 permanece classe A por custo acumulado, reincidencia e impacto de parada.</p></div></div>`; }
function renderFailureHistory() { return `${pageHead("Historico de Falhas", "Reincidencias, sintomas e RCA por ativo.")}<div class="card">${osTable(state.workOrders)}</div>`; }

function renderServiceRequests() {
  return `${pageHead("Solicitacoes de Servico", "Triagem tecnica e aprovacao PCM antes da O.S.", `<button class="btn primary" onclick="openNewSS()">+ Nova S.S.</button>`)}
    <div class="card"><div class="table-wrap"><table><thead><tr><th>S.S.</th><th>Origem</th><th>Ativo</th><th>Sintoma</th><th>Prioridade IA</th><th>Status</th><th>Acoes</th></tr></thead><tbody>
      ${state.serviceRequests.map(ss => `<tr><td><strong>${ss.id}</strong></td><td>${ss.origin}</td><td>${ss.assetTag}</td><td>${ss.symptom}</td><td>${statusBadge(ss.priority)}</td><td>${statusBadge(ss.status)}</td><td>${ss.status !== "APROVADA" ? `<button class="btn green" onclick="approveSS('${ss.id}')">Aprovar e gerar O.S.</button>` : `<button class="btn" onclick="go('ordens-servico')">Ver O.S.</button>`}</td></tr>`).join("")}
    </tbody></table></div></div>`;
}
function approveSS(id) {
  const ss = state.serviceRequests.find(s => s.id === id);
  if (!ss) return;
  ss.status = "APROVADA";
  const newId = "OS-" + (1030 + state.workOrders.length);
  state.workOrders.push({ id: newId, ssId: ss.id, assetTag: ss.assetTag, title: "O.S. gerada pela IA - " + ss.symptom.slice(0, 38), status: "PLANEJADA", priority: ss.priority, criticality: ss.priority === "CRITICA" ? "A" : "B", requester: ss.requester, pcm: "Eng. Marcos", plannedStart: "2026-05-29 08:00", plannedEnd: "2026-05-30 17:00", replannedEnd: "", replanReason: "", realStart: "", technicalEnd: "", adminEnd: "", costPlanned: 12000, costReal: 0, delayRisk: false, delayText: "", description: ss.symptom });
  state.tasks.push({ id: "T-" + Date.now(), osId: newId, code: "MEC-AI", desc: "Inspecao mecanica sugerida pela IA", sector: "Manutencao", function: "Mecanica", owner: "Joao M.", plannedStart: "2026-05-29 08:00", plannedEnd: "2026-05-29 11:00", plannedHours: 3, realHours: 0, status: "PROGRAMADA", materials: "A definir", evidence: "Fotos obrigatorias" });
  state.timelines.unshift({ at: "Agora", entity: newId, text: `PCM aprovou ${ss.id} e a IA gerou uma O.S. completa.` });
  saveState(); toast(`${newId} gerada e enviada ao Kanban.`); go(`ordens-servico/${newId}`);
}

function renderKanban() {
  const statuses = ["SOLICITADA", "PLANEJADA", "AGUARDANDO_MATERIAL", "PROGRAMADA", "EM_EXECUCAO", "PAUSADA", "FINALIZADA_TECNICAMENTE", "AGUARDANDO_RCA", "ENCERRADA_ADMINISTRATIVAMENTE"];
  return `${pageHead("Painel O.S. 360", "Clique em qualquer card para abrir a O.S. completa.", `<button class="btn primary" onclick="openNewSS()">+ Nova S.S.</button>`)}
    <div class="kanban">${statuses.map(st => {
      const list = state.workOrders.filter(o => o.status === st);
      return `<div class="lane"><div class="lane-head"><span>${st.replaceAll("_"," ")}</span><b>${list.length}</b></div>
        ${list.map(o => `<div class="os-card" onclick="go('ordens-servico/${o.id}')"><h4>${o.id}</h4><strong>${o.assetTag}</strong><p>${o.title}</p><div class="meta">${statusBadge(o.priority)}${statusBadge("C:" + o.criticality)}</div><p>${o.delayRisk ? `<span class="bad">${o.delayText}</span>` : "Prazo: " + o.plannedEnd}</p></div>`).join("")}
      </div>`;
    }).join("")}</div>`;
}

function renderWorkOrderDetail(id) {
  const os = state.workOrders.find(o => o.id === id) || state.workOrders[0];
  const tabs = ["Resumo","Datas","Tarefas","Programação","Checklists","Materiais","Peças Solicitadas","Almoxarifado","Compras","Testes","Liberação","RCA","Planos de Ação","Timeline","Relatório Final","Impressão"];
  return `${pageHead(`O.S. 360 - ${os.id}`, `${os.assetTag} | ${os.title}`, `<button class="btn primary" onclick="printWorkOrder('${os.id}')">Imprimir O.S.</button><button class="btn amber" onclick="openReplan('${os.id}')">Replanejar</button><button class="btn" onclick="openPartRequest('${os.id}')">Solicitar Peça</button>`)}
    <div class="grid kpis">${kpi("Status", os.status.replaceAll("_"," "), "malha controlada", "blue")}${kpi("Criticidade", os.criticality, os.priority, "bad")}${kpi("Prazo final", os.replannedEnd || os.plannedEnd, os.replanReason || "planejado", "warn")}${kpi("Custo previsto", money(os.costPlanned), "budget O.S.", "blue")}${kpi("Custo real", money(os.costReal), "apontado", "green")}${kpi("Risco IA", os.delayRisk ? "ALTO" : "BAIXO", os.delayText || "sem alerta", os.delayRisk ? "bad" : "good")}</div>
    <div class="tabs">${tabs.map(t => `<button class="tab ${activeTab===t?'active':''}" onclick="activeTab='${t}';render()">${t}</button>`).join("")}</div>
    ${renderOsTab(os, activeTab)}`;
}
function renderOsTab(os, tab) {
  if (tab === "Resumo") return `<div class="split"><div class="card"><h3>Resumo executivo da O.S.</h3><p>${os.description}</p><div class="form-grid three-cols"><div>${statusBadge(os.status)}</div><div>Solicitante: <b>${os.requester}</b></div><div>PCM: <b>${os.pcm}</b></div><div>Centro custo: <b>${state.assets.find(a=>a.tag===os.assetTag)?.costCenter}</b></div><div>S.S.: <b>${os.ssId}</b></div><div>Unidade: <b>${state.assets.find(a=>a.tag===os.assetTag)?.unit}</b></div></div></div><div class="card ai-panel"><h3>Conselheiro IA</h3><p>${os.delayText || "Nenhum risco critico detectado."}</p><button class="btn primary" onclick="go('alertas-ia')">Ver decisao sugerida</button></div></div>`;
  if (tab === "Datas") return `<div class="card">${dateGrid(os)}</div>`;
  if (tab === "Tarefas" || tab === "Programação") return renderTasksByOs(os.id, tab === "Programação");
  if (tab === "Peças Solicitadas") return `<div class="card">${renderPartRequestCards(os.id)}</div>`;
  if (tab === "Almoxarifado") return renderWarehouse(os.id);
  if (tab === "Compras") return renderPurchases(os.id);
  if (tab === "Checklists") return `<div class="grid four">${["Devolucao","Recebimento","Teste","Liberacao"].map(t=>`<div class="card"><h3>${t}</h3><p>Fotos obrigatorias, assinatura e evidencias.</p><button class="btn primary" onclick="go('checklist-${t.toLowerCase()}')">Abrir checklist</button></div>`).join("")}</div>`;
  if (tab === "Testes") return renderChecklistFlow("Teste", os.id);
  if (tab === "Liberação") return renderChecklistFlow("Liberacao", os.id);
  if (tab === "RCA") return renderRca(os.id);
  if (tab === "Planos de Ação") return renderActionPlans(os.id);
  if (tab === "Timeline") return renderTimeline();
  if (tab === "Relatório Final") return renderFinalReport(os);
  if (tab === "Impressão") return `<div class="card"><h3>Impressao corporativa</h3><p>Documento pronto para A4 com dados, tarefas, pecas, checklists, RCA e assinaturas.</p><button class="btn primary" onclick="printWorkOrder('${os.id}')">Abrir impressão</button></div>`;
  return `<div class="card"><h3>Materiais</h3>${renderPartRequestCards(os.id)}</div>`;
}
function dateGrid(os) {
  const dates = [["S.S. campo", "2026-05-27 08:10"],["Checklist devolucao","2026-05-27 08:05"],["Chegada base","2026-05-27 10:40"],["Checklist recebimento","2026-05-27 11:15"],["Aprovacao PCM","2026-05-27 11:30"],["Geracao O.S.","2026-05-27 11:32"],["Inicio planejado",os.plannedStart],["Fim planejado",os.plannedEnd],["Fim replanejado",os.replannedEnd || "-"],["Inicio real",os.realStart || "-"],["Conclusao tecnica",os.technicalEnd || "-"],["Encerramento adm.",os.adminEnd || "-"]];
  return `<div class="grid four">${dates.map(([l,v])=>`<div class="card"><label style="color:var(--faint);text-transform:uppercase">${l}</label><h3>${v}</h3></div>`).join("")}</div><p class="warn">Qualquer alteracao de data planejada exige justificativa do PCM.</p>`;
}

function renderTasksByOs(osId, schedule = false) {
  const tasks = state.tasks.filter(t => t.osId === osId);
  return `<div class="card"><div class="section-title"><h3>${schedule ? "Programacao PCM" : "Tarefas internas por funcao"}</h3><button class="btn primary" onclick="openTaskModal('${osId}')">+ Adicionar Tarefa</button></div>
    <div class="task-list">${tasks.map(t => `<div class="task"><div><h4>${t.code} - ${t.desc}</h4><p><b>${t.function}</b> | ${t.owner} | ${t.plannedStart} -> ${t.plannedEnd}</p><p>Previsto: ${t.plannedHours}h | Real: ${t.realHours}h | Materiais: ${t.materials}</p>${statusBadge(t.status)}</div><div class="toolbar"><button class="btn green" onclick="startTask('${t.id}')">Iniciar</button><button class="btn amber" onclick="pauseTask('${t.id}')">Pausar</button><button class="btn primary" onclick="finishTask('${t.id}')">Concluir</button><button class="btn" onclick="openPartRequest('${osId}','${t.id}')">Pedir peça</button></div></div>`).join("")}</div></div>`;
}
function renderTasks(fn) {
  const tasks = state.tasks.filter(t => t.function === fn);
  return `${pageHead(`Minhas Tarefas - ${fn}`, "Cada funcao enxerga somente seu escopo de execucao.")}<div class="card"><div class="task-list">${tasks.map(t=>`<div class="task"><div><h4>${t.code} - ${t.desc}</h4><p>O.S. ${t.osId} | ${t.owner} | ${t.materials}</p>${statusBadge(t.status)}</div><button class="btn primary" onclick="go('ordens-servico/${t.osId}')">Abrir O.S.</button></div>`).join("")}</div></div>`; 
}
function renderScheduling() { return `${pageHead("Programacao PCM", "Agenda por equipe, dependencias, prazo e capacidade.")}<div class="grid two"><div>${renderTasksByOs("OS-1020", true)}</div><div class="card ai-panel"><h3>IA de capacidade</h3><p>A tarefa MEC-02 depende do rolamento SKF 6205. Replanejar para depois da transferencia da Unidade 02 evita +4 dias de atraso.</p><button class="btn primary" onclick="openReplan('OS-1020')">Replanejar com justificativa</button></div></div>`; }

function renderPartRequestCards(osId = null) {
  const list = state.partRequests.filter(p => !osId || p.osId === osId);
  return `<div class="task-list">${list.map(p => `<div class="task"><div><h4>${p.id} - ${p.part}</h4><p>O.S. ${p.osId} | Qtd ${p.qty} | Solicitante ${p.requester}</p><p>Estoque local: ${p.localStock} | ${p.otherUnit}: ${p.otherStock} | Impacto: ${p.impact}</p>${statusBadge(p.status)}</div><div class="toolbar"><button class="btn green" onclick="approvePart('${p.id}')">Aprovar</button><button class="btn primary" onclick="transferPart('${p.id}')">Transferir</button><button class="btn amber" onclick="createPurchase('${p.id}')">Comprar</button></div></div>`).join("")}</div>`;
}
function renderPartRequests() { return `${pageHead("Solicitacao de Pecas", "Pecas solicitadas dentro das O.S. e tarefas.", `<button class="btn primary" onclick="openPartRequest('OS-1020')">+ Solicitar Peça</button>`)}<div class="card">${renderPartRequestCards()}</div>`; }
function renderWarehouse() { return `${pageHead("Almoxarifado Local", "Estoque, reservas, transferencia e atendimento por O.S.")}<div class="grid two"><div class="card"><h3>Solicitacoes pendentes</h3>${renderPartRequestCards()}</div><div class="card"><h3>Estoque local</h3>${inventoryTable(state.inventory.filter(i=>i.unit==='Planta BR-SP'))}</div></div>`; }
function renderOtherStock() { return `${pageHead("Estoque em outras unidades", "Consulta multiunidade para evitar compra e atraso.")}<div class="card">${inventoryTable(state.inventory)}</div>`; }
function inventoryTable(list) { return `<div class="table-wrap"><table><thead><tr><th>Peça</th><th>Unidade</th><th>Saldo</th><th>Mínimo</th><th>Status</th></tr></thead><tbody>${list.map(i=>`<tr><td>${i.part}</td><td>${i.unit}</td><td>${i.qty}</td><td>${i.min}</td><td>${statusBadge(i.qty <= i.min ? "CRITICO" : "NORMAL")}</td></tr>`).join("")}</tbody></table></div>`; }
function renderPurchases() { return `${pageHead("Compras / Requisicoes", "Requisicao, cotacao, pedido, SLA e impacto na O.S.")}<div class="card"><div class="table-wrap"><table><thead><tr><th>SC</th><th>O.S.</th><th>Peça</th><th>Fornecedor</th><th>Status</th><th>Previsão</th><th>Valor</th><th>Ações</th></tr></thead><tbody>${state.purchases.map(p=>`<tr><td>${p.id}</td><td>${p.osId}</td><td>${p.part}</td><td>${p.supplier}</td><td>${statusBadge(p.status)}</td><td>${p.eta}</td><td>${money(p.value)}</td><td><button class="btn" onclick="setPurchaseEta('${p.id}')">Informar data</button></td></tr>`).join("")}</tbody></table></div></div>`; }

function renderChecklistFlow(type) {
  const title = `Checklist de ${type}`;
  return `${pageHead(title, "Checklist operacional com foto, medicao, observacao e assinatura.", `<button class="btn primary" onclick="finishChecklist('${type}')">Finalizar checklist</button>`)}
    <div class="split"><div class="card"><h3>${title} - MOINHO-02</h3>${["Foto geral do equipamento","Registrar horimetro/medicao","Verificar danos visuais","Assinatura responsavel"].map((q,i)=>`<div class="task"><div><h4>${i+1}. ${q}</h4><p>Foto obrigatoria: ${i!==1 ? "Sim" : "Nao"} | Medicao: ${i===1 ? "Sim" : "Nao"}</p>${statusBadge(i<2 ? "OK" : "PENDENTE")}</div><button class="btn" onclick="toast('Foto mock anexada ao item ${i+1}.')">Anexar foto</button></div>`).join("")}</div><div class="card ai-panel"><h3>IA no checklist</h3><p>${type === "Recebimento" ? "A IA compara devolucao e recebimento para gerar S.S. completa." : type === "Teste" ? "Se reprovar, a IA reabre tarefa ou envia para RCA." : type === "Liberacao" ? "Liberacao exige teste aprovado, fotos finais e assinatura." : "Ao finalizar, o sistema gera S.S. automatica."}</p></div></div>`;
}
function finishChecklist(type) {
  const id = "CK-" + type.substring(0,3).toUpperCase() + "-" + Date.now().toString().slice(-4);
  state.checklists.push({ id, type, assetTag: "MOINHO-02", status: "FINALIZADO", photos: 4, result: "Finalizado pelo usuario demo" });
  if (type === "Devolucao") {
    const ssId = "SS-" + (7800 + state.serviceRequests.length + 1);
    state.serviceRequests.push({ id: ssId, assetTag: "MOINHO-02", origin: "Checklist Devolucao", requester: "Usuario Campo", symptom: "Sintomas coletados no checklist de devolucao", priority: "ALTA", status: "APROVACAO_PCM", createdAt: "Agora", ai: "IA recomenda aprovacao e geracao de O.S." });
    state.timelines.unshift({ at: "Agora", entity: ssId, text: "Checklist de devolucao finalizado e S.S. automatica criada." });
    toast(`${ssId} criada automaticamente.`);
    go("solicitacoes");
  } else if (type === "Recebimento") {
    state.alerts.unshift({ id: "AI-" + Date.now(), level: "ALTA", title: "Recebimento divergente MOINHO-02", text: "IA identificou folga axial e aquecimento acima do checklist de devolucao.", action: "Aprovar S.S.", osId: "OS-1020" });
    toast("Checklist de recebimento enviado para análise da IA.");
  } else if (type === "Teste") {
    toast("Teste registrado. Se reprovado, a O.S. pode voltar para RCA ou tarefa corretiva.");
  } else {
    const os = state.workOrders.find(o => o.id === "OS-1020");
    os.status = "ENCERRADA_ADMINISTRATIVAMENTE";
    os.adminEnd = "Agora";
    toast("Checklist de liberacao aprovado. O.S. encerrada administrativamente.");
  }
  saveState(); render();
}

function renderChecklistAi() {
  return `${pageHead("Checklist IA Dinamico", "A IA gera checklist conforme o que o usuario pede.", `<button class="btn primary" onclick="generateAiChecklist()">Gerar com IA</button>`)}
    <div class="card"><div class="form-grid three-cols"><div class="field"><label>Tipo de equipamento</label><input id="ai-equipment" value="Moinho industrial"></div><div class="field"><label>Tipo de checklist</label><select id="ai-type"><option>Devolucao</option><option>Recebimento</option><option>Teste</option><option>Liberacao</option><option>Corretivo</option></select></div><div class="field"><label>Objetivo</label><input id="ai-goal" value="Verificar aquecimento e vibracao no mancal"></div><div class="field" style="grid-column:1/-1"><label>Sintomas / contexto</label><textarea id="ai-context">Ruido anormal, temperatura 110C, historico de falha em rolamento SKF 6205.</textarea></div></div></div>
    <div id="ai-checklist-results" class="grid" style="margin-top:16px"></div>`;
}
function generateAiChecklist() {
  const type = byId("ai-type").value;
  const ctx = byId("ai-context").value;
  const base = [
    `Registrar foto geral do equipamento antes da intervenção (${type})`,
    ctx.toLowerCase().includes("temperatura") ? "Medir temperatura do mancal e anexar evidência" : "Registrar medição crítica do componente",
    ctx.toLowerCase().includes("vibr") ? "Medir vibração axial e radial com foto do instrumento" : "Validar condição operacional do conjunto",
    "Validar condição de segurança, LOTO e área limpa",
    "Assinar checklist e enviar para aprovação técnica"
  ];
  byId("ai-checklist-results").innerHTML = base.map((q,i)=>`<div class="card ai-panel"><div class="task"><div><h3>${q}</h3><p>Obrigatorio: Sim | Foto: ${i<4?"Sim":"Nao"} | Criticidade: ${i===1||i===2?"Alta":"Media"}</p><p>Justificativa IA: item gerado conforme objetivo e sintomas informados.</p></div><div class="toolbar"><button class="btn green" onclick="toast('Item aceito')">Aceitar</button><button class="btn red" onclick="toast('Item rejeitado')">Rejeitar</button><button class="btn" onclick="toast('Edicao inline mock')">Editar</button></div></div></div>`).join("") + `<button class="btn primary" onclick="toast('Template oficial salvo no mock store.')">Salvar Template Oficial</button>`;
  state.aiLogs.unshift({ id: "LOG-IA-" + Date.now().toString().slice(-4), module: "Checklist", prompt: ctx, response: `${base.length} itens gerados para ${type}`, confidence: "93%", status: "PENDENTE" });
  saveState();
}

function renderRca(osId = "OS-1020") { return `${pageHead("Wizard RCA", "5 Porques, Ishikawa, sugestao IA e decisao final do engenheiro.")}<div class="split"><div class="card"><h3>Modo de falha - ${osId}</h3><p>Quebra/ruido anormal no conjunto do mancal, aquecimento e vibracao.</p>${[1,2,3,4,5].map((n,i)=>`<div class="task"><h4>${n}º Por quê?</h4><p>${["Rolamento aqueceu acima do limite.","Havia folga axial no alojamento.","O conjunto trabalhou desalinhado.","Base apresentou vibracao acima do historico.","Plano preventivo nao detectou a evolucao."][i]}</p></div>`).join("")}</div><div class="card ai-panel"><h3>Conselheiro IA</h3><p>Causa provável: folga axial no alojamento do mancal com falha progressiva do rolamento SKF 6205.</p><p>Nivel de confiança: <b>94%</b></p><button class="btn green" onclick="toast('Sugestão aceita pelo engenheiro.')">Aceitar sugestão</button><button class="btn red" onclick="toast('Sugestão rejeitada, justificativa obrigatória.')">Rejeitar</button><button class="btn primary" onclick="createActionPlan('${osId}')">Gerar plano de ação</button></div></div>`; }
function renderActionPlans() { return `${pageHead("Planos de Acao CAPA", "Acoes corretivas e preventivas derivadas de RCA e testes.")}<div class="card"><div class="table-wrap"><table><thead><tr><th>Plano</th><th>Origem</th><th>Ação</th><th>Responsável</th><th>Prazo</th><th>Status</th><th>Ação</th></tr></thead><tbody><tr><td>PA-3001</td><td>OS-1020</td><td>Revisar padrão de alinhamento do MOINHO-02</td><td>Engenharia</td><td>2026-06-05</td><td>${statusBadge("ABERTO")}</td><td><button class="btn">Anexar evidência</button></td></tr><tr><td>PA-3002</td><td>OS-1020</td><td>Atualizar checklist preventivo com medição de folga axial</td><td>PCM</td><td>2026-06-03</td><td>${statusBadge("EM ANDAMENTO")}</td><td><button class="btn green">Aprovar conclusão</button></td></tr></tbody></table></div></div>`; }
function createActionPlan(osId) { toast(`Plano de ação criado para ${osId}.`); go("planos-acao"); }
function renderAiLogs() { return `${pageHead("Logs da IA", "Auditoria de prompts, respostas, confiança e decisão humana.")}<div class="card"><div class="table-wrap"><table><thead><tr><th>Log</th><th>Módulo</th><th>Prompt</th><th>Resposta</th><th>Confiança</th><th>Status</th></tr></thead><tbody>${state.aiLogs.map(l=>`<tr><td>${l.id}</td><td>${l.module}</td><td>${l.prompt}</td><td>${l.response}</td><td>${l.confidence}</td><td>${statusBadge(l.status)}</td></tr>`).join("")}</tbody></table></div></div>`; }
function renderKnowledge() { return `${pageHead("Base de Conhecimento IA", "Manuais, templates aprovados, históricos e padrões da empresa.")}<div class="grid three"><div class="card"><h3>Manuais</h3><p>Manual SKF 2022, Procedimento Moinhos, Normas LOTO.</p></div><div class="card"><h3>Templates aprovados</h3><p>Checklists de devolução, recebimento, teste e liberação.</p></div><div class="card"><h3>Treinamento pelo uso</h3><p>A IA aprende com aprovações, rejeições, tempos reais e feedbacks.</p></div></div>`; }
function renderIntegrations() { return `${pageHead("Monitor API", "Webhooks, DLQ, reprocessamento, HMAC e idempotência.")}<div class="grid kpis">${kpi("Webhooks", "12.4k", "99.9% sucesso", "green")}${kpi("DLQ", 3, "reprocessar", "bad")}${kpi("Tempo médio", "184ms", "API externa", "blue")}${kpi("HMAC", "Ativo", "segurança", "green")}${kpi("Idempotência", "100%", "sem duplicar", "green")}${kpi("Retries", 47, "24h", "warn")}</div><div class="card" style="margin-top:16px"><div class="table-wrap"><table><thead><tr><th>Evento</th><th>Destino</th><th>Status</th><th>HTTP</th><th>Idempotency</th><th>Ação</th></tr></thead><tbody>${["work_order.closed","inventory.transfer","purchase.created"].map((e,i)=>`<tr><td>${e}</td><td>ERP Cliente</td><td>${statusBadge(i===1?"FAILED":"SUCCESS")}</td><td>${i===1?500:200}</td><td>IDEMP-${1000+i}</td><td><button class="btn primary" onclick="toast('Webhook reprocessado com sucesso.')">Reprocessar</button></td></tr>`).join("")}</tbody></table></div></div>`; }
function renderUsers() { return `${pageHead("Usuarios e Permissoes", "RBAC por perfil, setor e função.")}<div class="grid two"><div class="card"><h3>Usuários</h3><div class="table-wrap"><table><thead><tr><th>Nome</th><th>Função</th><th>Perfil</th><th>Status</th></tr></thead><tbody>${["Joao M.|Mecanica|Tecnico","Marina E.|Eletrica|Tecnico","Eng. Marcos|PCM|Gestor","Compras BR|Compras|Comprador","Almox BR-SP|Almoxarifado|Operador"].map(s=>{const p=s.split("|");return `<tr><td>${p[0]}</td><td>${p[1]}</td><td>${p[2]}</td><td>${statusBadge("ATIVO")}</td></tr>`}).join("")}</tbody></table></div></div><div class="card"><h3>Matriz de permissões</h3><p>PCM vê tudo. Técnicos veem tarefas da função. Compras e almoxarifado veem somente seus fluxos.</p><button class="btn primary" onclick="toast('Permissão salva no mock store.')">Salvar permissão</button></div></div>`; }

function renderFinalReport(os) {
  return `<div class="card"><h3>Relatório Final Automático</h3><p>A O.S. ${os.id} teve origem na ${os.ssId}, com falha no ativo ${os.assetTag}. A IA identificou risco de atraso por falta do Rolamento SKF 6205 no almoxarifado local e sugeriu transferência da Unidade 02.</p><div class="grid three"><div class="card"><h3>Tarefas</h3><p>${state.tasks.filter(t=>t.osId===os.id).length} tarefas planejadas por função.</p></div><div class="card"><h3>Peças</h3><p>${state.partRequests.filter(p=>p.osId===os.id).length} solicitação vinculada à O.S.</p></div><div class="card"><h3>Atraso</h3><p>${os.delayRisk ? os.delayText : "Sem atraso previsto."}</p></div></div></div>`;
}
function renderPrintPage(id) {
  const os = state.workOrders.find(o => o.id === id) || state.workOrders[0];
  return `<div class="no-print">${pageHead("Impressão da O.S.", "Layout A4 pronto para Ctrl+P.", `<button class="btn primary" onclick="window.print()">Imprimir agora</button><button class="btn" onclick="go('ordens-servico/${os.id}')">Voltar</button>`)}</div>${printHtml(os)}`;
}
function printWorkOrder(id) {
  const os = state.workOrders.find(o => o.id === id) || state.workOrders[0];
  const w = window.open("", "_blank");
  w.document.write(`<html><head><title>${os.id}</title><style>${printCss()}</style></head><body>${printHtml(os)}<script>setTimeout(()=>window.print(),300)<\/script></body></html>`);
  w.document.close();
}
function printCss() { return `body{font-family:Arial,sans-serif;margin:0;background:#fff;color:#111}.print-page{padding:28px}.print-head{display:flex;justify-content:space-between;border-bottom:3px solid #111;padding-bottom:14px;margin-bottom:16px}.print-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.print-box{border:1px solid #cbd5e1;padding:8px;border-radius:6px}label{display:block;color:#64748b;font-size:10px;text-transform:uppercase}table{width:100%;border-collapse:collapse;margin-top:12px}td,th{border:1px solid #cbd5e1;padding:7px;text-align:left}h1,h2,h3{margin:6px 0}@page{size:A4;margin:12mm}`; }
function printHtml(os) {
  const tasks = state.tasks.filter(t=>t.osId===os.id);
  const parts = state.partRequests.filter(p=>p.osId===os.id);
  return `<div class="print-page"><div class="print-head"><div><h1>PROFLUX TECNOLOGIA</h1><h2>Ordem de Serviço Completa</h2></div><div><h2>${os.id}</h2><p>QR: ${os.id}-${os.assetTag}</p></div></div>
  <div class="print-grid">${[["S.S. Origem",os.ssId],["Equipamento",os.assetTag],["Centro de custo",state.assets.find(a=>a.tag===os.assetTag)?.costCenter],["Status",os.status],["Criticidade",os.criticality],["PCM",os.pcm],["Solicitação campo","2026-05-27 08:10"],["Checklist recebimento","2026-05-27 11:15"],["Fim planejado",os.replannedEnd || os.plannedEnd]].map(([l,v])=>`<div class="print-box"><label>${l}</label><b>${v}</b></div>`).join("")}</div>
  <h3>Descrição</h3><p>${os.description}</p>
  <h3>Tarefas</h3><table><thead><tr><th>Código</th><th>Descrição</th><th>Função</th><th>Responsável</th><th>Previsto</th><th>Status</th></tr></thead><tbody>${tasks.map(t=>`<tr><td>${t.code}</td><td>${t.desc}</td><td>${t.function}</td><td>${t.owner}</td><td>${t.plannedHours}h</td><td>${t.status}</td></tr>`).join("")}</tbody></table>
  <h3>Peças e Suprimentos</h3><table><tbody>${parts.map(p=>`<tr><td>${p.part}</td><td>Qtd ${p.qty}</td><td>${p.status}</td><td>${p.impact}</td></tr>`).join("")}</tbody></table>
  <h3>Checklists, RCA e Liberação</h3><p>Devolução, recebimento, teste e liberação possuem fotos obrigatórias, medições, assinatura e rastreabilidade.</p>
  <h3>Alerta IA</h3><p>${os.delayText || "Sem alerta."}</p>
  <h3>Assinaturas</h3><div class="print-grid"><div class="print-box"><label>Técnico</label><br><br></div><div class="print-box"><label>PCM</label><br><br></div><div class="print-box"><label>Gestor</label><br><br></div></div></div>`;
}

function openNewSS() {
  modal("Nova Solicitação de Serviço", `<div class="form-grid"><div class="field"><label>Equipamento/TAG</label><select id="ss-asset">${state.assets.map(a=>`<option>${a.tag}</option>`).join("")}</select></div><div class="field"><label>Solicitante</label><input id="ss-req" value="Operador Campo"></div><div class="field"><label>Setor</label><input id="ss-sector" value="Moagem"></div><div class="field"><label>Prioridade</label><select id="ss-priority"><option>ALTA</option><option>CRITICA</option><option>MEDIA</option></select></div><div class="field" style="grid-column:1/-1"><label>Sintoma / descrição</label><textarea id="ss-symptom">Ruído anormal e aquecimento no conjunto do mancal.</textarea></div><div class="field"><label>Origem</label><select id="ss-origin"><option>Campo</option><option>Checklist Devolucao</option><option>Checklist Recebimento</option></select></div><div class="field"><label>Fotos/evidências</label><input value="3 fotos anexadas (mock)"></div></div><div class="toolbar" style="margin-top:16px"><button class="btn primary" onclick="createSS()">Gerar S.S.</button></div>`);
}
function createSS() {
  const id = "SS-" + (7800 + state.serviceRequests.length + 1);
  state.serviceRequests.push({ id, assetTag: byId("ss-asset").value, origin: byId("ss-origin").value, requester: byId("ss-req").value, symptom: byId("ss-symptom").value, priority: byId("ss-priority").value, status: "APROVACAO_PCM", createdAt: "Agora", ai: "IA recomenda triagem imediata." });
  state.timelines.unshift({ at: "Agora", entity: id, text: "Nova S.S. criada pelo usuário e enviada ao PCM." });
  saveState(); closeModal(); toast(`${id} criada com sucesso.`); go("solicitacoes");
}
function openChecklistAi() { go("checklist-ia"); }
function openReplan(osId) {
  modal("Replanejar O.S.", `<div class="form-grid"><div class="field"><label>Nova data final</label><input id="rep-date" type="datetime-local" value="2026-06-01T18:00"></div><div class="field" style="grid-column:1/-1"><label>Justificativa obrigatória</label><textarea id="rep-reason">Aguardando transferência do Rolamento SKF 6205 da Unidade 02.</textarea></div></div><div class="toolbar" style="margin-top:16px"><button class="btn primary" onclick="saveReplan('${osId}')">Salvar replanejamento</button></div>`);
}
function saveReplan(osId) {
  const os = state.workOrders.find(o=>o.id===osId);
  os.replannedEnd = byId("rep-date").value.replace("T"," ");
  os.replanReason = byId("rep-reason").value;
  state.timelines.unshift({ at: "Agora", entity: osId, text: "PCM replanejou a O.S. com justificativa obrigatória." });
  saveState(); closeModal(); toast("Replanejamento salvo."); render();
}
function openPartRequest(osId, taskId = "") {
  modal("Solicitar Peça dentro da O.S.", `<div class="form-grid"><div class="field"><label>O.S.</label><input id="part-os" value="${osId}"></div><div class="field"><label>Tarefa</label><input id="part-task" value="${taskId}"></div><div class="field"><label>Peça</label><input id="part-name" value="Rolamento SKF 6205"></div><div class="field"><label>Quantidade</label><input id="part-qty" type="number" value="1"></div><div class="field"><label>Urgência</label><select id="part-urgency"><option>CRITICA</option><option>ALTA</option><option>MEDIA</option></select></div><div class="field" style="grid-column:1/-1"><label>Motivo</label><textarea id="part-reason">Peça necessária para concluir substituição do mancal.</textarea></div></div><div class="toolbar" style="margin-top:16px"><button class="btn primary" onclick="savePartRequest()">Enviar para aprovação</button></div>`);
}
function savePartRequest() {
  const id = "PR-" + Date.now().toString().slice(-5);
  state.partRequests.push({ id, osId: byId("part-os").value, taskId: byId("part-task").value, part: byId("part-name").value, qty: Number(byId("part-qty").value), requester: "Usuário Demo", urgency: byId("part-urgency").value, status: "AGUARDANDO_GESTOR", localStock: 0, otherUnit: "Unidade 02", otherStock: 2, eta: "", impact: "+4 dias se compra externa" });
  saveState(); closeModal(); toast(`${id} criada e enviada ao gestor.`); go("solicitacao-pecas");
}
function approvePart(id) {
  const p = state.partRequests.find(x=>x.id===id);
  p.status = "APROVADA_GESTOR";
  state.alerts.unshift({ id: "AI-" + Date.now(), level: "ALTA", title: `Peça aprovada para ${p.osId}`, text: `${p.part} sem estoque local. IA recomenda verificar outras unidades antes de comprar.`, action: "Ver estoque", osId: p.osId });
  saveState(); toast("Peça aprovada. Almoxarifado acionado."); render();
}
function transferPart(id) {
  const p = state.partRequests.find(x=>x.id===id);
  p.status = "TRANSFERENCIA_SOLICITADA";
  p.eta = "2026-05-28 16:00";
  const os = state.workOrders.find(o=>o.id===p.osId);
  if (os) { os.delayRisk = false; os.delayText = "Transferência interna solicitada. Risco de atraso reduzido."; }
  state.timelines.unshift({ at: "Agora", entity: id, text: `Transferência interna solicitada para ${p.part}.` });
  saveState(); toast("Transferência solicitada à Unidade 02."); render();
}
function createPurchase(id) {
  const p = state.partRequests.find(x=>x.id===id);
  p.status = "COMPRA_GERADA";
  const sc = "SC-" + Date.now().toString().slice(-4);
  state.purchases.push({ id: sc, osId: p.osId, part: p.part, supplier: "Fornecedor SKF", status: "REQUISICAO", eta: "2026-06-03", value: 5900 });
  const os = state.workOrders.find(o=>o.id===p.osId);
  if (os) { os.delayRisk = true; os.delayText = "Compra externa prevista para 03/06, impacto +4 dias na data final."; }
  saveState(); toast(`${sc} criada em Compras.`); render();
}
function setPurchaseEta(id) { const p = state.purchases.find(x=>x.id===id); p.eta = "2026-06-01"; p.status = "PEDIDO_EMITIDO"; saveState(); toast("Data de atendimento informada."); render(); }
function openTaskModal(osId) {
  modal("Adicionar tarefa na O.S.", `<div class="form-grid"><div class="field"><label>Função</label><select id="task-fn"><option>Mecanica</option><option>Eletrica</option><option>Usinagem</option><option>Solda</option><option>Instrumentacao</option></select></div><div class="field"><label>Responsável</label><input id="task-owner" value="Equipe Técnica"></div><div class="field" style="grid-column:1/-1"><label>Descrição</label><textarea id="task-desc">Nova tarefa técnica programada pelo PCM.</textarea></div></div><div class="toolbar" style="margin-top:16px"><button class="btn primary" onclick="saveTask('${osId}')">Adicionar</button></div>`);
}
function saveTask(osId) { state.tasks.push({ id:"T-"+Date.now(), osId, code:"PCM-"+state.tasks.length, desc:byId("task-desc").value, sector:"Manutencao", function:byId("task-fn").value, owner:byId("task-owner").value, plannedStart:"2026-05-29 08:00", plannedEnd:"2026-05-29 10:00", plannedHours:2, realHours:0, status:"PROGRAMADA", materials:"A definir", evidence:"Foto obrigatória" }); saveState(); closeModal(); toast("Tarefa adicionada na O.S."); render(); }
function startTask(id) { updateTask(id, "EM_EXECUCAO", "Tarefa iniciada."); }
function pauseTask(id) { updateTask(id, "PAUSADA", "Tarefa pausada com motivo obrigatório mock."); }
function finishTask(id) { updateTask(id, "CONCLUIDA", "Tarefa concluída com evidência mock."); }
function updateTask(id, status, msg) { const t = state.tasks.find(x=>x.id===id); t.status = status; if(status==="CONCLUIDA") t.realHours = t.plannedHours; saveState(); toast(msg); render(); }

function modal(title, body) {
  byId("modal-root").innerHTML = `<div class="modal-backdrop"><div class="modal"><div class="modal-head"><h3>${title}</h3><button class="btn red" onclick="closeModal()">Fechar</button></div><div class="modal-body">${body}</div></div></div>`;
}
function closeModal() { byId("modal-root").innerHTML = ""; }
function toast(msg) {
  byId("toast-root").innerHTML = `<div class="toast">${msg}</div>`;
  setTimeout(() => { byId("toast-root").innerHTML = ""; }, 2800);
}

render();
