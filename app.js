import { INITIAL_STATE } from './data.js';

const state = structuredClone(INITIAL_STATE);

const ICONS = {
  dashboard: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>',
  agenda: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',
  patients: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  clinical: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/></svg>',
  finance: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>',
  portal: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
  lock: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  alert: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  check: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  close: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  printer: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>',
  message: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  sun: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
};

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Painel de desempenho', icon: ICONS.dashboard },
  { id: 'agenda', label: 'Agenda Fisio e Pilates', icon: ICONS.agenda },
  { id: 'patients', label: 'Pacientes e avaliação', icon: ICONS.patients },
  { id: 'clinical', label: 'Prontuário e evolução', icon: ICONS.clinical, clinicalOnly: true },
  { id: 'finance', label: 'Pacotes, Pix e repasses', icon: ICONS.finance },
  { id: 'portal', label: 'Portal do paciente (PWA)', icon: ICONS.portal }
];

const CHECKIN_CYCLE = ['Aguardando', 'Na recepção', 'Em atendimento', 'Concluída', 'Falta'];
const ALL_PAIN_REGIONS = ['Cervical', 'Ombro direito', 'Ombro esquerdo', 'Torácica', 'Lombar', 'Glúteo direito', 'Posterior coxa D', 'Joelho esquerdo', 'Joelho direito', 'Tornozelo'];
const CLINICAL_PROCEDURES = ['Terapia manual', 'Cinesioterapia', 'Liberação miofascial', 'Mobilização neural', 'Eletroterapia', 'Reformer', 'Cadillac', 'Step Chair', 'Barrel'];

const ehrDraft = {
  evaPre: 2,
  evaPos: 1,
  procedimentos: new Set(['Terapia manual', 'Cinesioterapia', 'Reformer']),
  subjetivo: 'Paciente refere redução da rigidez lombar ao acordar; executou orientações domiciliares sem desconforto.',
  objetivo: 'Flexão ativa do quadril D 125° sem compensação pélvica. Teste de estabilidade de core mantido por 45s.',
  avaliacao: 'Boa tolerância à progressão de carga; transição segura para fortalecimento no Pilates Clínico.',
  plano: 'Progredir ponte unilateral com controle respiratório e iniciar footwork leve no Reformer (2 molas vermelhas).',
  orientacoes: 'Manter ponte bipodal 3×12 e pausas ativas de 2 min a cada 50 min sentado.',
  aparelhosPilates: 'Reformer (2 molas vermelhas), Cadillac (barra torre), Barrel (extensão axial assistida).',
  cargaEsforco: 'RPE 6/10 — controle escapular e lombo-pélvico preservados.',
  signedCurrent: false
};

const $ = (sel) => document.querySelector(sel);
const formatBRL = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function canAccessClinical() {
  return state.role === 'fisioterapeuta' || state.role === 'gestor';
}

function showToast(msg) {
  const stack = $('#toastStack');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function statusBadgeClass(status) {
  if (['Concluída', 'Pago', 'Confirmado', 'Fechado'].includes(status)) return 'badge-success';
  if (['Em atendimento', 'Na recepção'].includes(status)) return 'badge-pilates';
  if (['Falta'].includes(status)) return 'badge-error';
  return 'badge-warning';
}

function getSelectedPatient() {
  return state.patients.find((p) => p.id === state.selectedPatientId) || state.patients[0];
}

/* ==========================================================================
   Navigation, Role & Theme
   ========================================================================== */

function renderRail() {
  const nav = $('#railNav');
  nav.innerHTML = NAV_ITEMS.map((item) => {
    const locked = item.clinicalOnly && !canAccessClinical();
    const active = state.view === item.id;
    const tip = locked ? `${item.label} (restrito ao fisioterapeuta)` : item.label;
    return `
      <button
        type="button"
        class="rail-btn ${active ? 'active' : ''} ${locked ? 'locked' : ''}"
        data-nav="${item.id}"
        data-tooltip="${tip}"
        aria-label="${tip}"
        aria-current="${active ? 'page' : 'false'}"
      >
        ${locked ? ICONS.lock : item.icon}
      </button>
    `;
  }).join('');

  nav.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.nav;
      if (target === 'clinical' && !canAccessClinical()) {
        state.view = 'clinical';
        render();
        showToast('RBAC ativo: perfil Recepção recebe 403 em /api/clinical/*');
        return;
      }
      state.view = target;
      closeDrawer();
      render();
    });
  });

  document.querySelectorAll('.role-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.role === state.role);
  });
}

/* ==========================================================================
   View 1 — Dashboard
   ========================================================================== */

function renderDashboard() {
  const todaySessions = state.sessions;
  const completedCount = todaySessions.filter((s) => s.status === 'Concluída').length;
  const lowPackages = state.patients.filter((p) => p.pacoteFisio && (p.pacoteFisio.total - p.pacoteFisio.usadas) <= 2);
  const pendingPayments = state.payments.filter((p) => p.status === 'Pendente');
  const paidTotal = state.payments.filter((p) => p.status === 'Pago').reduce((a, b) => a + b.valor, 0) + 23450;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Painel de desempenho da clínica</h1>
        <p class="page-subtitle">Quinta-feira, 10/12/2026 • Operação integrada Fisioterapia 1:1 e Estúdio de Pilates</p>
      </div>
      <div class="toolbar-group">
        <button type="button" class="btn" data-go="agenda">Abrir agenda do dia</button>
        <button type="button" class="btn btn-primary" id="quickNewSessionBtn">Nova sessão ou turma</button>
      </div>
    </div>

    <section class="kpi-grid" aria-label="Indicadores principais">
      <article class="kpi-card">
        <div class="kpi-label"><span>Ocupação Fisioterapia</span><span class="badge badge-fisio">1:1</span></div>
        <div class="kpi-value mono">86%</div>
        <div class="kpi-meta"><span class="mono">12/14</span> boxes ocupados hoje</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label"><span>Ocupação Estúdio Pilates</span><span class="badge badge-pilates">Aparelhos</span></div>
        <div class="kpi-value mono">92%</div>
        <div class="kpi-meta"><span class="mono">11/12</span> vagas em 3 turmas</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label"><span>Atendimentos hoje</span><span class="badge badge-neutral">Concluídos</span></div>
        <div class="kpi-value mono">${completedCount}/${todaySessions.length}</div>
        <div class="kpi-meta">Check-in ao vivo na recepção</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label"><span>Recebimentos Pix (Dez)</span><span class="badge badge-success">Asaas</span></div>
        <div class="kpi-value mono">${formatBRL(paidTotal)}</div>
        <div class="kpi-meta"><span class="mono">${pendingPayments.length}</span> cobranças pendentes</div>
      </article>
    </section>

    <div class="dashboard-split">
      <section class="card" aria-labelledby="checkin-heading">
        <div class="card-head">
          <div>
            <h2 class="section-title" id="checkin-heading">Fila de check-in do dia</h2>
            <span style="font-size:12px;color:var(--text-muted)">Clique no status para avançar o fluxo da recepção ao consultório</span>
          </div>
          <span class="badge badge-neutral mono">10/12/2026</span>
        </div>
        <div>
          ${todaySessions.map((s) => {
            const isPilates = s.modalidade === 'pilates';
            const names = s.participantes.map((p) => p.nome).join(', ');
            return `
              <div class="checkin-row">
                <div class="mono" style="font-weight:600">${s.horaInicio}</div>
                <div style="min-width:0">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span style="font-weight:600">${s.titulo}</span>
                    <span class="badge ${isPilates ? 'badge-pilates' : 'badge-fisio'}">${isPilates ? `Pilates ${s.participantes.length}/${s.capacidade}` : s.sala}</span>
                  </div>
                  <div style="font-size:12px;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
                    ${names} • ${s.profissional}
                  </div>
                </div>
                <button type="button" class="badge badge-pill ${statusBadgeClass(s.status)}" data-cycle-session="${s.id}" title="Avançar status de check-in" style="cursor:pointer">
                  <span class="dot"></span>${s.status}
                </button>
                <button type="button" class="btn btn-sm" data-open-drawer="${s.id}">Detalhes</button>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <aside style="display:flex;flex-direction:column;gap:16px">
        <section class="card">
          <div class="card-head">
            <h2 class="section-title">Pacotes acabando (&le; 2 sessões)</h2>
            <span class="badge badge-warning mono">${lowPackages.length}</span>
          </div>
          <div>
            ${lowPackages.map((p) => `
              <div class="priority-item">
                <div>
                  <div style="font-weight:600;font-size:13px">${p.nome}</div>
                  <div style="font-size:12px;color:var(--text-muted)">${p.pacoteFisio.nome} • <span class="mono">${p.pacoteFisio.usadas}/${p.pacoteFisio.total}</span></div>
                </div>
                <button type="button" class="btn btn-sm" data-toast="Lembrete de renovação enviado via WhatsApp para ${p.nome}.">Renovar</button>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="card">
          <div class="card-head">
            <h2 class="section-title">Cobranças Pix pendentes</h2>
            <span class="badge badge-error mono">${pendingPayments.length}</span>
          </div>
          <div>
            ${pendingPayments.map((pay) => `
              <div class="priority-item">
                <div>
                  <div style="font-weight:600;font-size:13px">${pay.paciente}</div>
                  <div style="font-size:12px;color:var(--text-muted)">${pay.descricao} • <span class="mono">${formatBRL(pay.valor)}</span></div>
                </div>
                <button type="button" class="btn btn-sm btn-primary" data-open-pix="${pay.id}">Cobrar Pix</button>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="card-low card-body">
          <div style="font-weight:600;font-size:13px;margin-bottom:4px">Reposições de Pilates expirando</div>
          <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted)">Fernanda Lemos Prado possui <span class="mono">2</span> créditos válidos até <span class="mono">20/12/2026</span>.</p>
          <button type="button" class="btn btn-sm btn-secondary" data-go="portal">Simular auto-reposição no portal</button>
        </section>
      </aside>
    </div>
  `;
}

/* ==========================================================================
   View 2 — Agenda (Fisio 1:1 + Pilates)
   ========================================================================== */

function renderAgenda() {
  const filtered = state.sessions.filter((s) => state.agendaFilter === 'todos' || s.modalidade === state.agendaFilter);
  const cols = [
    { key: 'Box 1', title: 'Box 1 — Ortopedia / Esportiva', sub: 'Dra. Camila Nogueira', badge: '1:1' },
    { key: 'Box 2', title: 'Box 2 — Pós-Op / Coluna', sub: 'Dr. Rafael Mendes', badge: '1:1' },
    { key: 'Estúdio Pilates', title: 'Estúdio de Pilates', sub: 'Dra. Beatriz Alencar • 4 aparelhos', badge: 'Grupo' }
  ];

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Agenda de sessões e turmas</h1>
        <p class="page-subtitle">Terracotta indica Fisioterapia 1:1; Mineral Teal indica turmas de Pilates com lotação ao vivo</p>
      </div>
      <div class="toolbar-group">
        <div class="segmented" role="group" aria-label="Filtrar modalidade">
          <button type="button" class="${state.agendaFilter === 'todos' ? 'active' : ''}" data-agenda-filter="todos">Todas</button>
          <button type="button" class="${state.agendaFilter === 'fisioterapia' ? 'active' : ''}" data-agenda-filter="fisioterapia">Fisioterapia</button>
          <button type="button" class="${state.agendaFilter === 'pilates' ? 'active' : ''}" data-agenda-filter="pilates">Pilates</button>
        </div>
        <div class="segmented" role="group" aria-label="Alternar período">
          <button type="button" class="${state.agendaRange === 'dia' ? 'active' : ''}" data-agenda-range="dia">Dia</button>
          <button type="button" class="${state.agendaRange === 'semana' ? 'active' : ''}" data-agenda-range="semana">Semana</button>
        </div>
      </div>
    </div>

    ${state.agendaRange === 'semana' ? `
      <div class="card card-body" style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
        <div style="font-size:13px"><strong>Semana 07/12 a 12/12/2026:</strong> grade recorrente ativa com <span class="mono">64</span> sessões 1:1 e <span class="mono">28</span> turmas de Pilates (bloqueio automático de conflito por sala e profissional).</div>
        <span class="badge badge-pilates">Zero conflitos detectados</span>
      </div>
    ` : ''}

    <div class="agenda-grid">
      ${cols.map((col) => {
        const items = filtered.filter((s) => s.sala === col.key);
        return `
          <section class="agenda-col">
            <div class="agenda-col-head">
              <div>
                <div style="font-weight:600;font-size:13px">${col.title}</div>
                <div style="font-size:11px;color:var(--text-muted)">${col.sub}</div>
              </div>
              <span class="badge ${col.badge === 'Grupo' ? 'badge-pilates' : 'badge-fisio'}">${col.badge}</span>
            </div>
            <div class="agenda-col-body">
              ${items.length === 0 ? `<div style="padding:20px;text-align:center;font-size:12px;color:var(--text-muted)">Nenhum horário neste filtro.</div>` : items.map((s) => {
                const isPilates = s.modalidade === 'pilates';
                const vagasLivres = s.capacidade - s.participantes.length;
                return `
                  <button type="button" class="slot-card ${isPilates ? 'pilates' : ''} ${state.selectedSessionId === s.id ? 'selected' : ''}" data-open-drawer="${s.id}">
                    <div class="slot-top">
                      <span class="mono" style="font-weight:600;font-size:13px">${s.horaInicio}–${s.horaFim}</span>
                      <span class="badge badge-pill ${statusBadgeClass(s.status)}"><span class="dot"></span>${s.status}</span>
                    </div>
                    <div style="font-weight:600;font-size:13px">${s.titulo}</div>
                    ${isPilates ? `
                      <div style="display:flex;align-items:center;gap:6px">
                        <span class="badge badge-pilates mono">${s.participantes.length}/${s.capacidade} vagas</span>
                        ${vagasLivres > 0 ? `<span class="badge badge-success mono">${vagasLivres} livre${vagasLivres > 1 ? 's' : ''}</span>` : `<span class="badge badge-neutral">Lotada</span>`}
                      </div>
                    ` : ''}
                    <div class="slot-members">
                      ${s.participantes.map((pt) => `
                        <div class="slot-member-line">
                          <span>${pt.nome}</span>
                          <span class="badge ${pt.origem === 'Reposição' ? 'badge-warning' : pt.origem === 'Experimental' ? 'badge-pilates' : 'badge-neutral'}">${pt.origem}</span>
                        </div>
                      `).join('')}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </section>
        `;
      }).join('')}
    </div>
  `;
}

function openDrawer(sessionId) {
  state.selectedSessionId = sessionId;
  const s = state.sessions.find((item) => item.id === sessionId);
  if (!s) return;

  const isPilates = s.modalidade === 'pilates';
  const drawer = $('#inspectorDrawer');
  const backdrop = $('#drawerBackdrop');

  drawer.innerHTML = `
    <div class="drawer-head">
      <div>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="badge ${isPilates ? 'badge-pilates' : 'badge-fisio'}">${isPilates ? 'Pilates' : 'Fisioterapia 1:1'}</span>
          <span class="mono" style="font-size:12px;color:var(--text-muted)">${s.data} • ${s.horaInicio}–${s.horaFim}</span>
        </div>
        <h2 class="section-title" style="margin-top:4px">${s.titulo}</h2>
      </div>
      <button type="button" class="icon-btn" id="closeDrawerBtn" aria-label="Fechar painel lateral">${ICONS.close}</button>
    </div>

    <div class="drawer-body">
      <div class="card-low card-body" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12px">
        <div><span style="color:var(--text-muted)">Profissional</span><div style="font-weight:600">${s.profissional}</div></div>
        <div><span style="color:var(--text-muted)">Sala / Capacidade</span><div style="font-weight:600">${s.sala} (<span class="mono">${s.participantes.length}/${s.capacidade}</span>)</div></div>
      </div>

      <div>
        <div style="font-weight:600;font-size:13px;margin-bottom:8px">Participantes inscritos</div>
        <div class="card">
          ${s.participantes.map((pt, idx) => `
            <div class="priority-item" style="flex-direction:column;align-items:stretch;gap:8px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <div>
                  <div style="font-weight:600;font-size:13px">${pt.nome}</div>
                  <div style="font-size:11px;color:var(--text-muted)">Vínculo: ${pt.origem}</div>
                </div>
                <span class="badge ${statusBadgeClass(pt.presenca)}">${pt.presenca}</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${canAccessClinical() && pt.patientId < 90 ? `<button type="button" class="btn btn-sm btn-primary" data-go-ehr="${pt.patientId}">Registrar evolução</button>` : ''}
                ${isPilates ? `<button type="button" class="btn btn-sm" data-cancel-makeup="${s.id}:${idx}">Desmarcar no prazo (+1 reposição)</button>` : ''}
                <button type="button" class="btn btn-sm" data-toast="Lembrete WhatsApp enviado para ${pt.nome}.">WhatsApp</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card-low card-body" style="font-size:12px;color:var(--text-muted)">
        <strong>Regra operacional:</strong> cancelamento com antecedência &ge; 12h libera a vaga no estúdio automaticamente e credita 1 reposição válida por 30 dias.
      </div>
    </div>

    <div class="drawer-foot">
      <button type="button" class="btn btn-secondary" data-drawer-checkin="${s.id}">Confirmar chegada</button>
      <button type="button" class="btn" data-open-pix="p1">Cobrar Pix</button>
    </div>
  `;

  backdrop.classList.add('open');
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');

  $('#closeDrawerBtn').addEventListener('click', closeDrawer);
  drawer.querySelectorAll('[data-go-ehr]').forEach((b) => {
    b.addEventListener('click', () => {
      state.selectedPatientId = Number(b.dataset.goEhr);
      state.view = 'clinical';
      closeDrawer();
      render();
    });
  });
  drawer.querySelectorAll('[data-cancel-makeup]').forEach((b) => {
    b.addEventListener('click', () => {
      const [sid, idxStr] = b.dataset.cancelMakeup.split(':');
      const target = state.sessions.find((x) => x.id === sid);
      const removed = target.participantes.splice(Number(idxStr), 1)[0];
      const pat = state.patients.find((p) => p.id === removed.patientId);
      if (pat?.planoPilates) pat.planoPilates.creditosReposicao += 1;
      showToast(`Vaga liberada em ${target.horaInicio}! +1 crédito de reposição gerado para ${removed.nome}.`);
      openDrawer(sid);
      renderMain();
    });
  });
  drawer.querySelectorAll('[data-drawer-checkin]').forEach((b) => {
    b.addEventListener('click', () => {
      s.status = 'Na recepção';
      s.participantes.forEach((p) => { p.presenca = 'Na recepção'; });
      showToast(`Check-in confirmado para ${s.titulo}.`);
      openDrawer(s.id);
      renderMain();
    });
  });
  bindCommonActions(drawer);
}

function closeDrawer() {
  state.selectedSessionId = null;
  $('#drawerBackdrop').classList.remove('open');
  $('#inspectorDrawer').classList.remove('open');
  $('#inspectorDrawer').setAttribute('aria-hidden', 'true');
}

/* ==========================================================================
   View 3 — Patients & Initial Evaluation
   ========================================================================== */

function renderPatients() {
  const list = state.patients.filter((p) => {
    if (state.patientFilter === 'todos') return true;
    if (state.patientFilter === 'acabando') return p.pacoteFisio && (p.pacoteFisio.total - p.pacoteFisio.usadas) <= 2;
    return p.modalidade.toLowerCase() === state.patientFilter;
  });
  const activePat = getSelectedPatient();

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Cadastro e avaliação inicial</h1>
        <p class="page-subtitle">Cadastro único suportando pacientes de Fisioterapia, alunos de Pilates e planos híbridos</p>
      </div>
      <div class="segmented" role="group" aria-label="Filtrar pacientes">
        <button type="button" class="${state.patientFilter === 'todos' ? 'active' : ''}" data-pat-filter="todos">Todos</button>
        <button type="button" class="${state.patientFilter === 'fisioterapia' ? 'active' : ''}" data-pat-filter="fisioterapia">Fisioterapia</button>
        <button type="button" class="${state.patientFilter === 'pilates' ? 'active' : ''}" data-pat-filter="pilates">Pilates</button>
        <button type="button" class="${state.patientFilter === 'híbrido' ? 'active' : ''}" data-pat-filter="híbrido">Híbrido</button>
        <button type="button" class="${state.patientFilter === 'acabando' ? 'active' : ''}" data-pat-filter="acabando">Pacote acabando</button>
      </div>
    </div>

    <div class="patients-split">
      <section class="card">
        <div class="card-head">
          <h2 class="section-title">Pacientes e alunos</h2>
          <span class="badge badge-neutral mono">${list.length}</span>
        </div>
        <div>
          ${list.map((p) => `
            <button type="button" class="patient-list-item ${p.id === activePat.id ? 'active' : ''}" data-select-patient="${p.id}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                <span style="font-weight:600;font-size:13px">${p.nome}</span>
                <span class="badge ${p.modalidade === 'Pilates' ? 'badge-pilates' : 'badge-fisio'}">${p.modalidade}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted)">${p.telefone} • ${p.profissional}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                ${p.pacoteFisio ? `<span class="badge badge-neutral mono">Fisio ${p.pacoteFisio.usadas}/${p.pacoteFisio.total}</span>` : ''}
                ${p.planoPilates ? `<span class="badge badge-pilates">${p.planoPilates.fixo}</span>` : ''}
              </div>
            </button>
          `).join('')}
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="section-title">${activePat.nome}</h2>
            <span style="font-size:12px;color:var(--text-muted)">CPF <span class="mono">${activePat.cpf}</span> • ${activePat.idade} anos • ${activePat.convenio}</span>
          </div>
          ${canAccessClinical() ? `<button type="button" class="btn btn-primary btn-sm" data-go="clinical">Abrir prontuário completo</button>` : `<span class="badge badge-neutral">Visão administrativa (Recepção)</span>`}
        </div>

        <div class="card-body" style="display:flex;flex-direction:column;gap:16px">
          ${canAccessClinical() ? `
            <div class="alert-banner">
              ${ICONS.alert}
              <div><strong>Alertas e contraindicações clínicas:</strong> ${activePat.alergias}</div>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label>Queixa principal</label>
                <textarea class="textarea" rows="2">${activePat.queixa}</textarea>
              </div>
              <div class="field">
                <label>Objetivo terapêutico</label>
                <textarea class="textarea" rows="2">${activePat.objetivo}</textarea>
              </div>
            </div>

            <div>
              <div style="font-size:12px;font-weight:500;color:var(--text-muted);margin-bottom:6px">Mapa de dor por região anatômica (clique para marcar)</div>
              <div class="pain-regions">
                ${ALL_PAIN_REGIONS.map((reg) => `
                  <button type="button" class="chip ${activePat.regioesDor.includes(reg) ? 'active' : ''}" data-toggle-region="${reg}">${reg}</button>
                `).join('')}
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label>Goniometria / ADM registrada</label>
                <input class="input mono" value="${activePat.admInicial}" />
              </div>
              <div class="field">
                <label>Diagnóstico fisioterapêutico</label>
                <input class="input" value="${activePat.diagnostico}" />
              </div>
            </div>

            <div style="display:flex;justify-content:flex-end;gap:8px">
              <button type="button" class="btn" data-open-print="declaracao">Emitir declaração</button>
              <button type="button" class="btn btn-primary" data-toast="Avaliação inicial de ${activePat.nome} salva com sucesso.">Salvar avaliação</button>
            </div>
          ` : `
            <div class="card-low card-body" style="display:flex;align-items:center;gap:12px">
              ${ICONS.lock}
              <div style="font-size:13px">
                <strong>Dados clínicos protegidos por RBAC (LGPD Art. 11).</strong>
                <div style="color:var(--text-muted);font-size:12px;margin-top:2px">O perfil Recepção visualiza apenas dados cadastrais, convênio, pacotes e horários fixos.</div>
              </div>
            </div>
            <div class="form-grid-2">
              <div class="card-low card-body">
                <div style="font-size:12px;color:var(--text-muted)">Pacote de Fisioterapia</div>
                <div style="font-weight:600;margin-top:4px">${activePat.pacoteFisio ? `${activePat.pacoteFisio.nome} (${activePat.pacoteFisio.usadas}/${activePat.pacoteFisio.total})` : 'Sem pacote ativo'}</div>
              </div>
              <div class="card-low card-body">
                <div style="font-size:12px;color:var(--text-muted)">Plano de Pilates</div>
                <div style="font-weight:600;margin-top:4px">${activePat.planoPilates ? `${activePat.planoPilates.nome} • ${activePat.planoPilates.fixo}` : 'Sem plano ativo'}</div>
              </div>
            </div>
          `}
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   View 4 — Clinical EHR (2-Column Physiotherapist Workspace)
   ========================================================================== */

function buildEvaSvg(history) {
  if (!history || history.length < 2) return '';
  const w = 310, h = 96, padX = 24, padY = 14;
  const pts = history.map((item, i) => {
    const x = padX + (i * (w - padX * 2)) / (history.length - 1);
    const y = padY + ((10 - item.eva) / 10) * (h - padY * 2 - 14);
    return { x, y, ...item };
  });
  const polyline = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  return `
    <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Evolução da escala de dor EVA">
      <line x1="${padX}" y1="${h - 18}" x2="${w - padX}" y2="${h - 18}" stroke="var(--border)" stroke-width="1" />
      <polyline fill="none" stroke="var(--secondary)" stroke-width="2" points="${polyline}" />
      ${pts.map((p) => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="var(--primary)" />
        <text x="${p.x.toFixed(1)}" y="${(p.y - 7).toFixed(1)}" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="var(--text)">${p.eva}/10</text>
        <text x="${p.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" font-size="9" font-family="IBM Plex Mono" fill="var(--text-muted)">${p.data}</text>
      `).join('')}
    </svg>
  `;
}

function renderClinical() {
  if (!canAccessClinical()) {
    return `
      <div class="card rbac-blocked">
        <div class="badge badge-error mono">HTTP 403 • ACESSO RESTRITO</div>
        <h1 class="page-title" style="font-size:22px">Prontuário protegido por sigilo clínico</h1>
        <p style="margin:0;color:var(--text-muted);font-size:13px">
          O perfil <strong>Recepção</strong> não tem permissão para ler ou editar avaliações, evoluções SOAP ou anexos de exames (LGPD Art. 11 e normas COFFITO). Alterne para <strong>Fisioterapeuta</strong> na barra superior para testar o prontuário.
        </p>
        <button type="button" class="btn btn-primary" data-switch-role="fisioterapeuta">Alternar para Fisioterapeuta</button>
      </div>
    `;
  }

  const pat = getSelectedPatient();
  const isLocked = ehrDraft.signedCurrent;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Prontuário e evolução funcional</h1>
        <p class="page-subtitle">${pat.nome} • ${pat.profissional} • Registro auditado e imutável após assinatura</p>
      </div>
      <div class="toolbar-group">
        <select class="select" id="ehrPatientSelect" aria-label="Trocar paciente no prontuário" style="width:auto">
          ${state.patients.map((p) => `<option value="${p.id}" ${p.id === pat.id ? 'selected' : ''}>${p.nome}</option>`).join('')}
        </select>
        <button type="button" class="btn" data-open-print="prontuario">${ICONS.printer} Imprimir prontuário</button>
      </div>
    </div>

    <div class="ehr-split">
      <!-- Fixed Clinical Context Column -->
      <aside style="display:flex;flex-direction:column;gap:16px">
        <div class="alert-banner">
          ${ICONS.alert}
          <div><strong>Restrições e alergias:</strong> ${pat.alergias}</div>
        </div>

        <section class="card card-body" style="display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <h2 class="section-title" style="font-size:15px">Evolução da dor (EVA)</h2>
            <span class="badge badge-pilates mono">ADM ${pat.evaHistory.at(-1)?.adm || 120}°</span>
          </div>
          ${buildEvaSvg(pat.evaHistory)}
          <div style="font-size:12px;color:var(--text-muted)"><strong>Objetivo:</strong> ${pat.objetivo}</div>
        </section>

        <section style="display:flex;flex-direction:column;gap:8px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <h2 class="section-title" style="font-size:15px">Histórico de evoluções</h2>
            <span class="badge badge-neutral mono">${pat.evolucoes.length}</span>
          </div>
          ${pat.evolucoes.length === 0 ? `<div class="card card-body" style="font-size:12px;color:var(--text-muted)">Nenhuma evolução assinada ainda.</div>` : pat.evolucoes.map((ev, i) => `
            <details class="history-card" ${i === 0 ? 'open' : ''}>
              <summary>
                <div>
                  <div class="mono" style="font-weight:600">${ev.data}</div>
                  <div style="color:var(--text-muted)">${ev.profissional} • ${ev.crefito}</div>
                </div>
                <span class="badge badge-success">Assinada</span>
              </summary>
              <div class="history-card-body">
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <span class="badge badge-neutral mono">EVA ${ev.evaPre} → ${ev.evaPos}</span>
                  ${ev.procedimentos.map((pr) => `<span class="badge badge-fisio">${pr}</span>`).join('')}
                </div>
                <div><strong>S:</strong> ${ev.subjetivo}</div>
                <div><strong>O:</strong> ${ev.objetivo}</div>
                <div><strong>A:</strong> ${ev.avaliacao}</div>
                <div><strong>P:</strong> ${ev.plano}</div>
                <div class="mono" style="font-size:10px;color:var(--text-muted)">Integridade: ${ev.hash}</div>
                ${ev.adendos.map((ad) => `
                  <div class="addendum-box">
                    <div class="mono" style="font-size:10px;font-weight:600">ADENDO • ${ad.data} • ${ad.autor}</div>
                    <div style="margin-top:3px">${ad.texto}</div>
                  </div>
                `).join('')}
                <button type="button" class="btn btn-sm" data-add-addendum="${ev.id}" style="align-self:flex-start">Adicionar adendo</button>
              </div>
            </details>
          `).join('')}
        </section>
      </aside>

      <!-- Active Session Recording Column -->
      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="section-title">Registro da sessão atual • 10/12/2026</h2>
            <span style="font-size:12px;color:var(--text-muted)">${isLocked ? 'Evolução assinada e travada contra edição (somente adendos)' : 'Rascunho aberto — salve ou assine ao concluir'}</span>
          </div>
          <div class="segmented" role="group" aria-label="Modo de registro clínico">
            <button type="button" class="${state.ehrMode === 'soap' ? 'active' : ''}" data-ehr-mode="soap">Evolução SOAP (Fisio)</button>
            <button type="button" class="${state.ehrMode === 'pilates' ? 'active' : ''}" data-ehr-mode="pilates">Registro Pilates</button>
          </div>
        </div>

        <div class="card-body" style="display:flex;flex-direction:column;gap:16px">
          <div class="form-grid-2">
            <div>
              <div style="font-size:12px;font-weight:500;color:var(--text-muted);margin-bottom:6px">EVA Pré-sessão: <span class="mono" style="color:var(--text)">${ehrDraft.evaPre}/10</span></div>
              <div class="eva-scale">
                ${Array.from({ length: 11 }, (_, n) => `<button type="button" class="eva-btn ${ehrDraft.evaPre === n ? 'active' : ''}" data-eva-pre="${n}" ${isLocked ? 'disabled' : ''}>${n}</button>`).join('')}
              </div>
            </div>
            <div>
              <div style="font-size:12px;font-weight:500;color:var(--text-muted);margin-bottom:6px">EVA Pós-sessão: <span class="mono" style="color:var(--text)">${ehrDraft.evaPos}/10</span></div>
              <div class="eva-scale">
                ${Array.from({ length: 11 }, (_, n) => `<button type="button" class="eva-btn ${ehrDraft.evaPos === n ? 'active' : ''}" data-eva-pos="${n}" ${isLocked ? 'disabled' : ''}>${n}</button>`).join('')}
              </div>
            </div>
          </div>

          <div>
            <div style="font-size:12px;font-weight:500;color:var(--text-muted);margin-bottom:6px">Procedimentos e recursos aplicados (1 clique)</div>
            <div class="pain-regions">
              ${CLINICAL_PROCEDURES.map((proc) => {
                const isPil = ['Reformer', 'Cadillac', 'Step Chair', 'Barrel'].includes(proc);
                const active = ehrDraft.procedimentos.has(proc);
                return `<button type="button" class="chip ${active ? (isPil ? 'active-teal' : 'active') : ''}" data-toggle-proc="${proc}" ${isLocked ? 'disabled' : ''}>${proc}</button>`;
              }).join('')}
            </div>
          </div>

          ${state.ehrMode === 'soap' ? `
            <div class="form-grid-2">
              <div class="field"><label for="soapS">S — Subjetivo</label><textarea id="soapS" class="textarea" ${isLocked ? 'disabled' : ''}>${ehrDraft.subjetivo}</textarea></div>
              <div class="field"><label for="soapO">O — Objetivo (ADM, testes, sinais)</label><textarea id="soapO" class="textarea" ${isLocked ? 'disabled' : ''}>${ehrDraft.objetivo}</textarea></div>
              <div class="field"><label for="soapA">A — Avaliação funcional</label><textarea id="soapA" class="textarea" ${isLocked ? 'disabled' : ''}>${ehrDraft.avaliacao}</textarea></div>
              <div class="field"><label for="soapP">P — Plano e conduta</label><textarea id="soapP" class="textarea" ${isLocked ? 'disabled' : ''}>${ehrDraft.plano}</textarea></div>
            </div>
          ` : `
            <div class="form-grid-2">
              <div class="field"><label for="pilAp">Aparelhos e molas utilizados</label><textarea id="pilAp" class="textarea" ${isLocked ? 'disabled' : ''}>${ehrDraft.aparelhosPilates}</textarea></div>
              <div class="field"><label for="pilRpe">Esforço (RPE), postura e tolerância</label><textarea id="pilRpe" class="textarea" ${isLocked ? 'disabled' : ''}>${ehrDraft.cargaEsforco}</textarea></div>
            </div>
          `}

          <div class="field">
            <label for="homeGuide">Orientações domiciliares (visível ao paciente no Portal PWA)</label>
            <textarea id="homeGuide" class="textarea" style="min-height:58px" ${isLocked ? 'disabled' : ''}>${ehrDraft.orientacoes}</textarea>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border)">
            <div style="font-size:12px;color:var(--text-muted)">Responsável: <strong>Dra. Camila Nogueira</strong> • <span class="mono">CREFITO-3/184920-F</span></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn" id="saveDraftBtn" ${isLocked ? 'disabled' : ''}>Salvar rascunho</button>
              <button type="button" class="btn btn-primary" id="signEvolutionBtn" ${isLocked ? 'disabled' : ''}>${ICONS.check} ${isLocked ? 'Assinada e concluída' : 'Assinar e concluir sessão'}</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   View 5 — Finance, Packages & Payouts
   ========================================================================== */

function renderFinance() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Pacotes, financeiro Pix e repasses</h1>
        <p class="page-subtitle">Conciliação Pix Asaas, saldo de sessões/reposições e fechamento por modalidade</p>
      </div>
      <div class="segmented" role="group" aria-label="Seção financeira">
        <button type="button" class="${state.financeTab === 'cobrancas' ? 'active' : ''}" data-fin-tab="cobrancas">Cobranças e Pix</button>
        <button type="button" class="${state.financeTab === 'pacotes' ? 'active' : ''}" data-fin-tab="pacotes">Pacotes e Pilates</button>
        <button type="button" class="${state.financeTab === 'repasses' ? 'active' : ''}" data-fin-tab="repasses">Repasses da equipe</button>
      </div>
    </div>

    ${state.financeTab === 'cobrancas' ? `
      <section class="card">
        <div class="card-head">
          <h2 class="section-title">Lançamentos de Dezembro/2026</h2>
          <button type="button" class="btn btn-sm" data-toast="Relatório CSV (UTF-8 BOM / Excel PT-BR) exportado.">Exportar CSV Excel</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Paciente / Aluno</th>
                <th>Descrição</th>
                <th>Modalidade</th>
                <th>Vencimento</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              ${state.payments.map((pay) => `
                <tr>
                  <td style="font-weight:600">${pay.paciente}</td>
                  <td>${pay.descricao}</td>
                  <td><span class="badge ${pay.modalidade === 'Pilates' ? 'badge-pilates' : 'badge-fisio'}">${pay.modalidade}</span></td>
                  <td class="mono">${pay.vencimento}</td>
                  <td class="mono" style="font-weight:600">${formatBRL(pay.valor)}</td>
                  <td><span class="badge badge-pill ${statusBadgeClass(pay.status)}"><span class="dot"></span>${pay.status}</span></td>
                  <td>
                    <div style="display:flex;gap:6px">
                      <button type="button" class="btn btn-sm ${pay.status === 'Pendente' ? 'btn-primary' : ''}" data-open-pix="${pay.id}">${pay.status === 'Pendente' ? 'Pix / Baixa' : 'Recibo'}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    ` : ''}

    ${state.financeTab === 'pacotes' ? `
      <div class="kpi-grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr))">
        ${state.patients.map((p) => `
          <article class="card card-body" style="display:flex;flex-direction:column;gap:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <div style="font-weight:600">${p.nome}</div>
              <span class="badge ${p.modalidade === 'Pilates' ? 'badge-pilates' : 'badge-fisio'}">${p.modalidade}</span>
            </div>
            ${p.pacoteFisio ? `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px">
                  <span>${p.pacoteFisio.nome}</span>
                  <span class="mono" style="font-weight:600">${p.pacoteFisio.usadas}/${p.pacoteFisio.total} sessões</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${(p.pacoteFisio.usadas / p.pacoteFisio.total) * 100}%"></div></div>
                <div style="font-size:11px;color:var(--text-muted);margin-top:4px">Validade: <span class="mono">${p.pacoteFisio.validade}</span></div>
              </div>
            ` : ''}
            ${p.planoPilates ? `
              <div class="card-low" style="padding:10px;border-radius:var(--radius)">
                <div style="display:flex;justify-content:space-between;font-size:12px">
                  <strong>${p.planoPilates.nome}</strong>
                  <span class="badge badge-pilates mono">${p.planoPilates.creditosReposicao} reposição</span>
                </div>
                <div style="font-size:11px;color:var(--text-muted);margin-top:3px">Horário fixo: ${p.planoPilates.fixo} • Validade crédito: <span class="mono">${p.planoPilates.expiraReposicao}</span></div>
              </div>
            ` : ''}
          </article>
        `).join('')}
      </div>
    ` : ''}

    ${state.financeTab === 'repasses' ? `
      <section class="card">
        <div class="card-head">
          <h2 class="section-title">Fechamento de repasses — Competência 12/2026</h2>
          <span class="badge badge-neutral">Regras separadas Fisio vs. Pilates</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Profissional</th>
                <th>Regra Fisio</th>
                <th>Produção Fisio</th>
                <th>Regra Pilates</th>
                <th>Produção Pilates</th>
                <th>Total a repassar</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${state.professionals.map((pr) => `
                <tr>
                  <td>
                    <div style="font-weight:600">${pr.nome}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-muted)">${pr.crefito}</div>
                  </td>
                  <td>${pr.repasseFisio}</td>
                  <td class="mono">${pr.sessoesFisioMes} sessões (${formatBRL(pr.valorRepasseFisio)})</td>
                  <td>${pr.repassePilates}</td>
                  <td class="mono">${pr.alunosPilatesMes} presenças (${formatBRL(pr.valorRepassePilates)})</td>
                  <td class="mono" style="font-weight:600">${formatBRL(pr.valorRepasseFisio + pr.valorRepassePilates)}</td>
                  <td><span class="badge ${statusBadgeClass(pr.statusRepasse)}">${pr.statusRepasse}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    ` : ''}
  `;
}

/* ==========================================================================
   View 6 — Patient / Student Mobile Portal PWA (390×844 Preview)
   ========================================================================== */

function renderPortal() {
  const pat = state.patients[0]; // Mariana (Híbrida: Fisio + Pilates)
  const pay = state.payments[0];

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Portal do paciente e aluno (PWA)</h1>
        <p class="page-subtitle">Acesso mobile via código OTP no WhatsApp — confirmação, auto-reposição de Pilates, Pix e orientações</p>
      </div>
      <span class="badge badge-pilates mono">Viewport 390×844</span>
    </div>

    <div class="portal-stage">
      <aside class="card card-body" style="display:flex;flex-direction:column;gap:12px">
        <h2 class="section-title">Regras de segurança no portal</h2>
        <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--text-muted);display:flex;flex-direction:column;gap:6px">
          <li>Login com telefone + OTP de 6 dígitos enviado via WhatsApp (validade 5 min).</li>
          <li>Exibe apenas agenda, saldo de pacote, Pix/recibos e orientações liberadas — <strong>nunca</strong> expõe notas internas do prontuário.</li>
          <li>Desmarcar aula de Pilates dentro do prazo libera a vaga na hora e permite escolher outro horário livre.</li>
        </ul>
      </aside>

      <div class="phone-frame" role="region" aria-label="Prévia mobile do Portal do Paciente">
        <div class="phone-header">
          <div>
            <div style="font-family:var(--font-display);font-weight:600;font-size:15px">Olá, Mariana</div>
            <div style="font-size:11px;color:var(--text-muted)">FisioCore • Sessão autenticada OTP</div>
          </div>
          <span class="badge badge-pilates mono">${pat.planoPilates.creditosReposicao} reposição</span>
        </div>

        <div class="phone-body">
          ${state.portalTab === 'horarios' ? `
            <div class="card card-body" style="display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="badge badge-fisio">Fisioterapia 1:1</span>
                <span class="mono" style="font-size:12px;font-weight:600">Hoje • 08:00</span>
              </div>
              <div style="font-weight:600">Ortopedia — Dra. Camila Nogueira</div>
              <div style="font-size:12px;color:var(--text-muted)">Box 1 • Pacote <span class="mono">${pat.pacoteFisio.usadas}/${pat.pacoteFisio.total}</span></div>
              <button type="button" class="btn btn-primary btn-sm" data-toast="Presença confirmada na sessão de hoje às 08:00.">Confirmar presença</button>
            </div>

            <div class="card card-body" style="display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="badge badge-pilates">Pilates Fixo</span>
                <span class="mono" style="font-size:12px;font-weight:600">Ter, 15 Dez • 09:00</span>
              </div>
              <div style="font-weight:600">Turma Pilates Clínico — Dra. Beatriz</div>
              <div style="font-size:12px;color:var(--text-muted)">Estúdio Pilates • Janela de desmarcação até 12h antes</div>
              <div style="display:flex;gap:6px">
                <button type="button" class="btn btn-sm btn-secondary" style="flex:1" data-toast="Presença na turma de Pilates confirmada.">Confirmar</button>
                <button type="button" class="btn btn-sm" style="flex:1" id="portalCancelBtn">Desmarcar</button>
              </div>
            </div>

            <div class="card-low card-body" style="display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong style="font-size:13px">Agendar reposição de Pilates</strong>
                <span class="badge badge-success mono">${pat.planoPilates.creditosReposicao} disponível</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted)">Horários reais com aparelho livre no estúdio:</div>
              ${state.portalMakeupSlots.map((slot) => `
                <div class="card" style="padding:10px;display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <div>
                    <div class="mono" style="font-size:12px;font-weight:600">${slot.data} • ${slot.hora}</div>
                    <div style="font-size:11px;color:var(--text-muted)">${slot.instrutora} • ${slot.vagasLivres} vaga livre</div>
                  </div>
                  <button type="button" class="btn btn-sm btn-secondary" data-book-makeup="${slot.id}" ${pat.planoPilates.creditosReposicao <= 0 ? 'disabled' : ''}>Agendar</button>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${state.portalTab === 'pacote' ? `
            <div class="card card-body" style="display:flex;flex-direction:column;gap:10px">
              <div style="font-weight:600;font-size:13px">Saldo de sessões — Fisioterapia</div>
              <div style="display:flex;justify-content:space-between;font-size:12px">
                <span>${pat.pacoteFisio.nome}</span>
                <span class="mono">${pat.pacoteFisio.usadas}/${pat.pacoteFisio.total}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${(pat.pacoteFisio.usadas / pat.pacoteFisio.total) * 100}%"></div></div>
              <div style="font-size:11px;color:var(--text-muted)">Restam <span class="mono">${pat.pacoteFisio.total - pat.pacoteFisio.usadas}</span> sessões • Válido até <span class="mono">${pat.pacoteFisio.validade}</span></div>
            </div>

            <div class="card card-body" style="display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span style="font-weight:600;font-size:13px">${pay.descricao}</span>
                <span class="badge ${statusBadgeClass(pay.status)}">${pay.status}</span>
              </div>
              <div class="mono" style="font-size:20px;font-weight:600">${formatBRL(pay.valor)}</div>
              <button type="button" class="btn btn-primary btn-sm" data-open-pix="${pay.id}">${pay.status === 'Pendente' ? 'Pagar com Pix Copia e Cola' : 'Baixar recibo oficial'}</button>
            </div>
          ` : ''}

          ${state.portalTab === 'orientacoes' ? `
            <div class="card card-body" style="display:flex;flex-direction:column;gap:10px">
              <div style="font-weight:600;font-size:13px">Exercícios prescritos para casa</div>
              <div style="font-size:11px;color:var(--text-muted)">Liberado por Dra. Camila Nogueira • CREFITO-3/184920-F</div>
              <ol style="margin:0;padding-left:18px;font-size:12px;display:flex;flex-direction:column;gap:8px">
                ${pat.orientacoes.map((item) => `<li>${item}</li>`).join('')}
              </ol>
            </div>
          ` : ''}
        </div>

        <nav class="phone-nav" aria-label="Navegação do portal do paciente">
          <button type="button" class="${state.portalTab === 'horarios' ? 'active' : ''}" data-portal-tab="horarios">Horários</button>
          <button type="button" class="${state.portalTab === 'pacote' ? 'active' : ''}" data-portal-tab="pacote">Pacote e Pix</button>
          <button type="button" class="${state.portalTab === 'orientacoes' ? 'active' : ''}" data-portal-tab="orientacoes">Orientações</button>
        </nav>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Native <dialog> Modals (Pix / Receipt / Search / Print)
   ========================================================================== */

function openPixDialog(paymentId) {
  const pay = state.payments.find((p) => p.id === paymentId);
  if (!pay) return;
  const dialog = $('#appDialog');
  const isPaid = pay.status === 'Pago';

  dialog.innerHTML = `
    <div class="dialog-head">
      <div>
        <div class="mono" style="font-size:11px;color:var(--text-muted)">${isPaid ? `RECIBO ${pay.recibo}` : `TXID ${pay.txid}`}</div>
        <h2 class="section-title">${isPaid ? 'Recibo oficial de pagamento' : 'Cobrança Pix — Asaas'}</h2>
      </div>
      <button type="button" class="icon-btn" id="closeDialogBtn" aria-label="Fechar modal">${ICONS.close}</button>
    </div>
    <div class="dialog-body">
      <div class="card-low card-body" style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div style="font-weight:600">${pay.paciente}</div>
          <div style="font-size:12px;color:var(--text-muted)">${pay.descricao}</div>
        </div>
        <div class="mono" style="font-size:20px;font-weight:600">${formatBRL(pay.valor)}</div>
      </div>

      ${isPaid ? `
        <div class="card card-body" style="font-size:12px;display:flex;flex-direction:column;gap:6px">
          <div><strong>Emissor:</strong> FisioCore Fisioterapia &amp; Pilates Ltda • CNPJ 42.819.104/0001-22</div>
          <div><strong>Responsável técnico:</strong> Dra. Camila Nogueira • CREFITO-3/184920-F</div>
          <div><strong>Forma de pagamento:</strong> ${pay.forma} • Quitado em <span class="mono">10/12/2026</span></div>
          <div style="color:var(--text-muted)">Documento válido para solicitação de reembolso de convênio e declaração de IRPF.</div>
        </div>
      ` : `
        <div>
          <div style="font-size:12px;font-weight:500;color:var(--text-muted);margin-bottom:6px">Código Pix Copia e Cola</div>
          <div class="pix-code-box">${pay.pixCode}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-sm" id="copyPixBtn">Copiar código Pix</button>
          <button type="button" class="btn btn-sm btn-secondary" id="simulateWebhookBtn">Simular baixa via Webhook Asaas</button>
        </div>
      `}
    </div>
    <div class="dialog-foot">
      <button type="button" class="btn" id="closeDialogFootBtn">Fechar</button>
      ${isPaid ? `<button type="button" class="btn btn-primary" onclick="window.print()">${ICONS.printer} Imprimir recibo</button>` : ''}
    </div>
  `;

  dialog.showModal();
  dialog.querySelector('#closeDialogBtn').addEventListener('click', () => dialog.close());
  dialog.querySelector('#closeDialogFootBtn').addEventListener('click', () => dialog.close());
  dialog.querySelector('#copyPixBtn')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(pay.pixCode); } catch (_) {}
    showToast('Código Pix Copia e Cola copiado.');
  });
  dialog.querySelector('#simulateWebhookBtn')?.addEventListener('click', () => {
    pay.status = 'Pago';
    pay.forma = 'Pix Asaas (Webhook)';
    showToast(`Pagamento ${pay.txid} baixado automaticamente via webhook! Recibo ${pay.recibo} liberado.`);
    openPixDialog(pay.id);
    renderMain();
  });
}

function openSearchDialog() {
  const dialog = $('#appDialog');
  dialog.innerHTML = `
    <div class="dialog-head">
      <h2 class="section-title">Busca rápida</h2>
      <button type="button" class="icon-btn" id="closeDialogBtn" aria-label="Fechar busca">${ICONS.close}</button>
    </div>
    <div class="dialog-body">
      <input type="search" id="quickSearchInput" class="input" placeholder="Digite nome do paciente, CPF ou modalidade..." autofocus />
      <div id="quickSearchResults" class="card"></div>
    </div>
  `;
  dialog.showModal();
  dialog.querySelector('#closeDialogBtn').addEventListener('click', () => dialog.close());

  const input = dialog.querySelector('#quickSearchInput');
  const results = dialog.querySelector('#quickSearchResults');

  const update = () => {
    const q = input.value.trim().toLowerCase();
    const matches = state.patients.filter((p) => !q || p.nome.toLowerCase().includes(q) || p.cpf.includes(q) || p.modalidade.toLowerCase().includes(q));
    results.innerHTML = matches.map((p) => `
      <button type="button" class="patient-list-item" data-pick-patient="${p.id}">
        <div style="display:flex;justify-content:space-between"><strong>${p.nome}</strong><span class="badge badge-fisio">${p.modalidade}</span></div>
        <div style="font-size:12px;color:var(--text-muted)">${p.telefone} • ${p.profissional}</div>
      </button>
    `).join('') || '<div class="card-body" style="font-size:12px;color:var(--text-muted)">Nenhum resultado encontrado.</div>';

    results.querySelectorAll('[data-pick-patient]').forEach((b) => {
      b.addEventListener('click', () => {
        state.selectedPatientId = Number(b.dataset.pickPatient);
        state.view = canAccessClinical() ? 'clinical' : 'patients';
        dialog.close();
        render();
      });
    });
  };
  input.addEventListener('input', update);
  update();
}

function openPrintPreview(kind) {
  const pat = getSelectedPatient();
  const dialog = $('#appDialog');
  dialog.innerHTML = `
    <div class="dialog-head">
      <h2 class="section-title">${kind === 'prontuario' ? 'Prévia de impressão — Prontuário' : 'Declaração de comparecimento'}</h2>
      <button type="button" class="icon-btn" id="closeDialogBtn" aria-label="Fechar">${ICONS.close}</button>
    </div>
    <div class="dialog-body">
      <div class="card card-body" style="font-size:12px;display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border);padding-bottom:8px">
          <strong>FisioCore — Clínica de Fisioterapia &amp; Pilates</strong>
          <span class="mono">10/12/2026</span>
        </div>
        <div><strong>Paciente:</strong> ${pat.nome} • CPF <span class="mono">${pat.cpf}</span></div>
        ${kind === 'prontuario' ? `
          <div><strong>Diagnóstico fisioterapêutico:</strong> ${pat.diagnostico}</div>
          <div><strong>Objetivo:</strong> ${pat.objetivo}</div>
          <div><strong>Evoluções assinadas:</strong> <span class="mono">${pat.evolucoes.length}</span> registros com hash de integridade.</div>
        ` : `
          <p style="margin:0">Declaro para os devidos fins que o(a) paciente acima esteve em atendimento fisioterapêutico nesta clínica no dia <span class="mono">10/12/2026</span>, das <span class="mono">08:00</span> às <span class="mono">08:50</span>.</p>
        `}
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border);color:var(--text-muted)">
          Dra. Camila Nogueira • CREFITO-3/184920-F • Evento registrado em <code>audit_logs</code>
        </div>
      </div>
    </div>
    <div class="dialog-foot">
      <button type="button" class="btn" id="closeDialogFootBtn">Fechar</button>
      <button type="button" class="btn btn-primary" onclick="window.print()">${ICONS.printer} Imprimir / Salvar PDF</button>
    </div>
  `;
  dialog.showModal();
  dialog.querySelector('#closeDialogBtn').addEventListener('click', () => dialog.close());
  dialog.querySelector('#closeDialogFootBtn').addEventListener('click', () => dialog.close());
}

/* ==========================================================================
   Main Render & Event Binding
   ========================================================================== */

function bindCommonActions(root) {
  root.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => { state.view = el.dataset.go; render(); });
  });
  root.querySelectorAll('[data-open-drawer]').forEach((el) => {
    el.addEventListener('click', () => openDrawer(el.dataset.openDrawer));
  });
  root.querySelectorAll('[data-open-pix]').forEach((el) => {
    el.addEventListener('click', () => openPixDialog(el.dataset.openPix));
  });
  root.querySelectorAll('[data-open-print]').forEach((el) => {
    el.addEventListener('click', () => openPrintPreview(el.dataset.openPrint));
  });
  root.querySelectorAll('[data-toast]').forEach((el) => {
    el.addEventListener('click', () => showToast(el.dataset.toast));
  });
  root.querySelectorAll('[data-switch-role]').forEach((el) => {
    el.addEventListener('click', () => { state.role = el.dataset.switchRole; render(); });
  });
}

function renderMain() {
  const main = $('#mainView');
  if (state.view === 'dashboard') main.innerHTML = renderDashboard();
  else if (state.view === 'agenda') main.innerHTML = renderAgenda();
  else if (state.view === 'patients') main.innerHTML = renderPatients();
  else if (state.view === 'clinical') main.innerHTML = renderClinical();
  else if (state.view === 'finance') main.innerHTML = renderFinance();
  else if (state.view === 'portal') main.innerHTML = renderPortal();

  bindCommonActions(main);

  // Dashboard check-in cycle
  main.querySelectorAll('[data-cycle-session]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = state.sessions.find((x) => x.id === btn.dataset.cycleSession);
      const next = CHECKIN_CYCLE[(CHECKIN_CYCLE.indexOf(s.status) + 1) % CHECKIN_CYCLE.length];
      s.status = next;
      showToast(`${s.titulo} atualizado para "${next}".`);
      renderMain();
    });
  });

  main.querySelector('#quickNewSessionBtn')?.addEventListener('click', () => {
    state.view = 'agenda';
    render();
    showToast('Selecione uma sala ou turma na agenda para inspecionar ou gerenciar.');
  });

  // Agenda filters
  main.querySelectorAll('[data-agenda-filter]').forEach((b) => {
    b.addEventListener('click', () => { state.agendaFilter = b.dataset.agendaFilter; renderMain(); });
  });
  main.querySelectorAll('[data-agenda-range]').forEach((b) => {
    b.addEventListener('click', () => { state.agendaRange = b.dataset.agendaRange; renderMain(); });
  });

  // Patients view
  main.querySelectorAll('[data-pat-filter]').forEach((b) => {
    b.addEventListener('click', () => { state.patientFilter = b.dataset.patFilter; renderMain(); });
  });
  main.querySelectorAll('[data-select-patient]').forEach((b) => {
    b.addEventListener('click', () => { state.selectedPatientId = Number(b.dataset.selectPatient); renderMain(); });
  });
  main.querySelectorAll('[data-toggle-region]').forEach((b) => {
    b.addEventListener('click', () => {
      const pat = getSelectedPatient();
      const reg = b.dataset.toggleRegion;
      const idx = pat.regioesDor.indexOf(reg);
      if (idx >= 0) pat.regioesDor.splice(idx, 1); else pat.regioesDor.push(reg);
      renderMain();
    });
  });

  // Clinical EHR view
  main.querySelector('#ehrPatientSelect')?.addEventListener('change', (e) => {
    state.selectedPatientId = Number(e.target.value);
    ehrDraft.signedCurrent = false;
    renderMain();
  });
  main.querySelectorAll('[data-ehr-mode]').forEach((b) => {
    b.addEventListener('click', () => { state.ehrMode = b.dataset.ehrMode; renderMain(); });
  });
  main.querySelectorAll('[data-eva-pre]').forEach((b) => {
    b.addEventListener('click', () => { ehrDraft.evaPre = Number(b.dataset.evaPre); renderMain(); });
  });
  main.querySelectorAll('[data-eva-pos]').forEach((b) => {
    b.addEventListener('click', () => { ehrDraft.evaPos = Number(b.dataset.evaPos); renderMain(); });
  });
  main.querySelectorAll('[data-toggle-proc]').forEach((b) => {
    b.addEventListener('click', () => {
      const p = b.dataset.toggleProc;
      if (ehrDraft.procedimentos.has(p)) ehrDraft.procedimentos.delete(p); else ehrDraft.procedimentos.add(p);
      renderMain();
    });
  });
  main.querySelector('#saveDraftBtn')?.addEventListener('click', () => {
    ehrDraft.subjetivo = main.querySelector('#soapS')?.value ?? ehrDraft.subjetivo;
    ehrDraft.objetivo = main.querySelector('#soapO')?.value ?? ehrDraft.objetivo;
    ehrDraft.avaliacao = main.querySelector('#soapA')?.value ?? ehrDraft.avaliacao;
    ehrDraft.plano = main.querySelector('#soapP')?.value ?? ehrDraft.plano;
    ehrDraft.orientacoes = main.querySelector('#homeGuide')?.value ?? ehrDraft.orientacoes;
    showToast('Rascunho clínico salvo.');
  });
  main.querySelector('#signEvolutionBtn')?.addEventListener('click', () => {
    const pat = getSelectedPatient();
    ehrDraft.subjetivo = main.querySelector('#soapS')?.value ?? ehrDraft.subjetivo;
    ehrDraft.objetivo = main.querySelector('#soapO')?.value ?? ehrDraft.objetivo;
    ehrDraft.avaliacao = main.querySelector('#soapA')?.value ?? ehrDraft.avaliacao;
    ehrDraft.plano = main.querySelector('#soapP')?.value ?? ehrDraft.plano;
    ehrDraft.signedCurrent = true;
    pat.evolucoes.unshift({
      id: Date.now(),
      data: '10/12/2026 08:50',
      tipo: state.ehrMode === 'soap' ? 'Fisioterapia (SOAP)' : 'Pilates Clínico',
      profissional: 'Dra. Camila Nogueira',
      crefito: 'CREFITO-3/184920-F',
      evaPre: ehrDraft.evaPre,
      evaPos: ehrDraft.evaPos,
      procedimentos: Array.from(ehrDraft.procedimentos),
      subjetivo: ehrDraft.subjetivo,
      objetivo: ehrDraft.objetivo,
      avaliacao: ehrDraft.avaliacao,
      plano: ehrDraft.plano,
      assinada: true,
      hash: `SHA256:${Math.random().toString(16).slice(2, 14)}`,
      adendos: []
    });
    pat.evaHistory.push({ data: '10/12', eva: ehrDraft.evaPos, adm: 128 });
    showToast('Evolução assinada com CREFITO e travada contra edição.');
    renderMain();
  });
  main.querySelectorAll('[data-add-addendum]').forEach((b) => {
    b.addEventListener('click', () => {
      const pat = getSelectedPatient();
      const ev = pat.evolucoes.find((x) => x.id === Number(b.dataset.addAddendum));
      if (!ev) return;
      ev.adendos.push({
        data: '10/12/2026 15:18',
        autor: 'Dra. Camila Nogueira • CREFITO-3/184920-F',
        texto: 'Adendo registrado: paciente confirmou boa resposta sem dor tardia 24h após os exercícios.'
      });
      showToast('Adendo anexado à evolução assinada (registro original preservado).');
      renderMain();
    });
  });

  // Finance tabs
  main.querySelectorAll('[data-fin-tab]').forEach((b) => {
    b.addEventListener('click', () => { state.financeTab = b.dataset.finTab; renderMain(); });
  });

  // Portal tabs & actions
  main.querySelectorAll('[data-portal-tab]').forEach((b) => {
    b.addEventListener('click', () => { state.portalTab = b.dataset.portalTab; renderMain(); });
  });
  main.querySelector('#portalCancelBtn')?.addEventListener('click', () => {
    state.patients[0].planoPilates.creditosReposicao += 1;
    showToast('Aula de Pilates desmarcada no prazo! Vaga liberada e +1 crédito de reposição creditado.');
    renderMain();
  });
  main.querySelectorAll('[data-book-makeup]').forEach((b) => {
    b.addEventListener('click', () => {
      const slot = state.portalMakeupSlots.find((s) => s.id === b.dataset.bookMakeup);
      if (state.patients[0].planoPilates.creditosReposicao <= 0 || !slot) return;
      state.patients[0].planoPilates.creditosReposicao -= 1;
      slot.vagasLivres = Math.max(0, slot.vagasLivres - 1);
      showToast(`Reposição agendada para ${slot.data} às ${slot.hora} (${slot.instrutora}).`);
      renderMain();
    });
  });
}

function render() {
  renderRail();
  renderMain();
}

// Global shell bindings
document.querySelectorAll('.role-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    state.role = pill.dataset.role;
    closeDrawer();
    render();
    showToast(`Perfil ativo: ${pill.textContent}`);
  });
});

$('#themeToggleBtn').addEventListener('click', () => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = state.theme;
  $('#themeIcon').outerHTML = (state.theme === 'dark' ? ICONS.sun : ICONS.moon).replace('class="icon"', 'class="icon" id="themeIcon"');
});

$('#openSearchBtn').addEventListener('click', openSearchDialog);
$('#drawerBackdrop').addEventListener('click', closeDrawer);

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearchDialog();
  } else if (e.key === 'Escape') {
    closeDrawer();
  }
});

// Fallback light-dismiss for browsers without closedby="any"
$('#appDialog').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) e.currentTarget.close();
});

render();
