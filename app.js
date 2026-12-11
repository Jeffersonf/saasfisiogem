import { INITIAL_STATE, TODAY, NOW_MIN, APARELHOS } from './data.js';
import { openOverlay, updateOverlay, closeOverlay, initOverlay, buildPixPayload, buildQrSvg } from './overlay.js';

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
  checkCircle: '<svg class="icon lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
  plus: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
  chevL: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  chevR: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  undo: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>',
  shield: '<svg class="icon lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
  copy: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
  printer: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>',
  download: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
  message: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  sparkle: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
  clock: '<svg class="icon lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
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

const CHECKIN_CYCLE = ['Aguardando', 'Confirmado', 'Na recepção', 'Em atendimento', 'Concluída', 'Falta'];
const ALL_PAIN_REGIONS = ['Cervical', 'Ombro direito', 'Ombro esquerdo', 'Torácica', 'Lombar', 'Glúteo direito', 'Posterior coxa D', 'Joelho esquerdo', 'Joelho direito', 'Tornozelo'];
const CLINICAL_PROCEDURES = ['Terapia manual', 'Cinesioterapia', 'Liberação miofascial', 'Mobilização neural', 'Eletroterapia', 'Reformer', 'Cadillac', 'Step Chair', 'Barrel'];
const DIAS_CURTOS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES_CURTOS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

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

/* ==========================================================================
   Helpers de Data, Formatação & Domínio
   ========================================================================== */

const $ = (sel) => document.querySelector(sel);
const formatBRL = (val) => Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const firstName = (nome = '') => String(nome).split(' ')[0];
const initials = (nome = '') => nome.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const toMin = (hhmm = '08:00') => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const hm = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
const parseIso = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const toIso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
const addDays = (iso, n) => { const d = parseIso(iso); d.setDate(d.getDate() + n); return toIso(d); };
const dow = (iso) => parseIso(iso).getDay();
const mondayOf = (iso) => addDays(iso, 1 - (dow(iso) === 0 ? 7 : dow(iso)));
const fmtBrDate = (iso) => { const [, m, d] = iso.split('-'); return `${d}/${m}`; };
const fmtFullDate = (iso) => { const d = parseIso(iso); return `${DIAS_CURTOS[d.getDay()]}, ${String(d.getDate()).padStart(2, '0')} ${MESES_CURTOS[d.getMonth()]}`; };
const waLink = (tel, msg) => `https://wa.me/55${String(tel || '').replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
const endTime = (horaInicio, dur = 50) => hm(toMin(horaInicio) + dur);
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;

function relDay(iso) {
  if (iso === TODAY) return 'Hoje';
  if (iso === addDays(TODAY, 1)) return 'Amanhã';
  if (iso === addDays(TODAY, -1)) return 'Ontem';
  return fmtFullDate(iso);
}

function minutesUntil(iso, hora) {
  const dayDiff = Math.round((parseIso(iso) - parseIso(TODAY)) / 86400000);
  return dayDiff * 1440 + (toMin(hora) - NOW_MIN);
}

function canAccessClinical() {
  return state.role === 'fisioterapeuta' || state.role === 'gestor';
}

function getSelectedPatient() {
  return state.patients.find((p) => p.id === state.selectedPatientId) || state.patients[0];
}

function findPatient(id) {
  return state.patients.find((p) => p.id === Number(id));
}

function statusBadgeClass(status) {
  if (['Concluída', 'Pago', 'Confirmado', 'Fechado'].includes(status)) return 'badge-success';
  if (['Em atendimento', 'Na recepção'].includes(status)) return 'badge-pilates';
  if (['Falta'].includes(status)) return 'badge-error';
  return 'badge-warning';
}

function statusCssKey(status) {
  if (status === 'Concluída') return 'st-realizado';
  if (status === 'Em atendimento') return 'st-em_atendimento';
  if (status === 'Falta') return 'st-faltou';
  if (status === 'Aguardando') return 'st-agendado';
  return '';
}

function avatarHtml(patient, size = '') {
  const mod = (patient?.modalidade || '').toLowerCase();
  const cls = mod === 'pilates' ? 'pilates' : mod === 'híbrido' ? 'hibrido' : 'fisio';
  return `<span class="avatar ${size} ${cls}" aria-hidden="true">${initials(patient?.nome || '?')}</span>`;
}

function heatClass(ocupados, cap) {
  if (!ocupados) return 'h0';
  const r = ocupados / cap;
  if (r <= 0.34) return 'h1';
  if (r <= 0.6) return 'h2';
  if (r < 1) return 'h3';
  return 'h4';
}

function showToast(msg, action = null) {
  const stack = $('#toastStack');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>${msg}</span>${action ? `<button type="button">${action.label}</button>` : ''}`;
  if (action?.run) {
    el.querySelector('button').addEventListener('click', () => { action.run(); el.remove(); });
  }
  stack.appendChild(el);
  setTimeout(() => el.remove(), action ? 6500 : 3400);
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
        closeOverlay();
        render();
        showToast('RBAC ativo: perfil Recepção recebe HTTP 403 em /api/clinical/*');
        return;
      }
      state.view = target;
      closeOverlay();
      render();
    });
  });

  document.querySelectorAll('.role-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.role === state.role);
  });
}

/* ==========================================================================
   View 1 — Dashboard (Painel de desempenho)
   ========================================================================== */

function renderDashboard() {
  const todaySessions = state.sessions.filter((s) => s.data === TODAY).sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));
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
        <button type="button" class="btn btn-primary" id="quickNewSessionBtn">${ICONS.plus} Novo agendamento</button>
      </div>
    </div>

    <section class="kpi-grid" aria-label="Indicadores principais">
      <article class="kpi-card">
        <div class="kpi-label"><span>Ocupação Fisioterapia</span><span class="badge badge-fisio">1:1</span></div>
        <div class="kpi-value">86%</div>
        <div class="kpi-meta"><span class="num">12/14</span> boxes ocupados hoje</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label"><span>Ocupação Estúdio Pilates</span><span class="badge badge-pilates">Aparelhos</span></div>
        <div class="kpi-value">92%</div>
        <div class="kpi-meta"><span class="num">10/16</span> vagas em 4 turmas</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label"><span>Atendimentos hoje</span><span class="badge badge-neutral">Concluídos</span></div>
        <div class="kpi-value">${completedCount}/${todaySessions.length}</div>
        <div class="kpi-meta">Check-in ao vivo na recepção</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label"><span>Recebimentos Pix (Dez)</span><span class="badge badge-success">Asaas</span></div>
        <div class="kpi-value">${formatBRL(paidTotal)}</div>
        <div class="kpi-meta"><span class="num">${pendingPayments.length}</span> cobranças pendentes</div>
      </article>
    </section>

    <div class="dashboard-split">
      <section class="card" aria-labelledby="checkin-heading">
        <div class="card-head">
          <div>
            <h2 class="section-title" id="checkin-heading">Fila de check-in do dia</h2>
            <span style="font-size:12.5px;color:var(--text-muted)">Clique no status para avançar ou abra os detalhes da sessão/turma</span>
          </div>
          <span class="badge badge-neutral num">10/12/2026</span>
        </div>
        <div>
          ${todaySessions.map((s) => {
            const isPilates = s.modalidade === 'pilates';
            const names = s.participantes.map((p) => p.nome).join(', ');
            return `
              <div class="checkin-row">
                <div class="num" style="font-weight:800;font-size:15px">${s.horaInicio}</div>
                <div style="min-width:0">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span style="font-weight:700">${s.titulo}</span>
                    <span class="badge ${isPilates ? 'badge-pilates' : 'badge-fisio'}">${isPilates ? `Pilates ${s.participantes.length}/${s.capacidade}` : s.sala}</span>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
                    ${names || 'Sem inscritos'} • ${s.profissional}
                  </div>
                </div>
                <button type="button" class="badge badge-pill ${statusBadgeClass(s.status)}" data-cycle-session="${s.id}" title="Avançar status de check-in" style="cursor:pointer">
                  <span class="dot"></span>${s.status}
                </button>
                <button type="button" class="btn btn-sm" data-open-session="${s.id}">Detalhes</button>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <aside style="display:flex;flex-direction:column;gap:16px">
        <section class="card">
          <div class="card-head">
            <h2 class="section-title">Pacotes acabando (&le; 2 sessões)</h2>
            <span class="badge badge-warning num">${lowPackages.length}</span>
          </div>
          <div>
            ${lowPackages.map((p) => `
              <div class="priority-item">
                <div>
                  <div style="font-weight:700;font-size:13.5px">${p.nome}</div>
                  <div style="font-size:12.5px;color:var(--text-muted)">${p.pacoteFisio.nome} • <span class="num">${p.pacoteFisio.usadas}/${p.pacoteFisio.total}</span></div>
                </div>
                <button type="button" class="btn btn-sm" data-toast="Lembrete de renovação enviado via WhatsApp para ${p.nome}.">Renovar</button>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="card">
          <div class="card-head">
            <h2 class="section-title">Cobranças Pix pendentes</h2>
            <span class="badge badge-error num">${pendingPayments.length}</span>
          </div>
          <div>
            ${pendingPayments.map((pay) => `
              <div class="priority-item">
                <div>
                  <div style="font-weight:700;font-size:13.5px">${pay.paciente}</div>
                  <div style="font-size:12.5px;color:var(--text-muted)">${pay.descricao} • <span class="num">${formatBRL(pay.valor)}</span></div>
                </div>
                <button type="button" class="btn btn-sm btn-primary" data-open-pix="${pay.id}">Cobrar Pix</button>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="card-low card-body">
          <div style="font-weight:700;font-size:13.5px;margin-bottom:4px">Reposições de Pilates expirando</div>
          <p style="margin:0 0 10px;font-size:12.5px;color:var(--text-muted)">Patrícia Gomes Neri (vence 13/12) e Fernanda Lemos Prado (vence 16/12) possuem créditos disponíveis.</p>
          <button type="button" class="btn btn-sm btn-secondary" data-open-makeup="s4">Encaixar em vaga livre</button>
        </section>
      </aside>
    </div>
  `;
}

/* ==========================================================================
   View 2 — Enhanced Time-Grid Agenda (Dia 07h–21h + Semana Heatmap + Mobile)
   ========================================================================== */

const H0 = 7, H1 = 21, ROW = 64;
const slotTop = (hhmm) => ((toMin(hhmm) - H0 * 60) / 60) * ROW;

function getAgendaCols() {
  return state.rooms.filter((r) => state.agendaFilter === 'todos' || r.kind === state.agendaFilter);
}

function renderAgendaDayGrid(daySessions) {
  const cols = getAgendaCols();
  const hours = Array.from({ length: H1 - H0 }, (_, i) => H0 + i);
  const isToday = state.agendaDate === TODAY;

  return `
    <div class="ag-wrap">
      <div class="ag-grid" style="--cols:${cols.length}">
        <div class="ag-head">
          <span></span>
          ${cols.map((c) => `
            <div class="ag-colhead ${c.kind === 'pilates' ? 'pilates' : ''}">
              <b>${c.nome}</b>
              <span>${c.sub}</span>
            </div>
          `).join('')}
        </div>
        <div class="ag-body" style="height:${hours.length * ROW}px">
          <div class="ag-hours">
            ${hours.map((h) => `<span style="top:${(h - H0) * ROW}px">${String(h).padStart(2, '0')}:00</span>`).join('')}
          </div>
          ${cols.map((c) => {
            const colItems = daySessions.filter((s) => s.salaId === c.id);
            return `
              <div class="ag-col">
                ${hours.map((h) => `<i class="ag-line" style="top:${(h - H0) * ROW}px"></i>`).join('')}
                ${colItems.map((s) => {
                  const isPil = s.modalidade === 'pilates';
                  const ocup = s.participantes.length;
                  const vagas = Math.max(0, s.capacidade - ocup);
                  const hPx = Math.max(44, ((s.dur || 50) / 60) * ROW - 4);
                  if (!isPil) {
                    const pName = s.participantes[0]?.nome || s.titulo;
                    return `
                      <button type="button" class="ag-blk ${statusCssKey(s.status)}" style="top:${slotTop(s.horaInicio)}px;height:${hPx}px" data-open-session="${s.id}">
                        <span class="ag-t">
                          <b>${s.horaInicio}</b>
                          ${s.tipo === 'avaliacao' ? '<span>Avaliação</span>' : ''}
                          <span class="ag-s"><span class="badge badge-pill ${statusBadgeClass(s.status)}" style="font-size:11px;padding:0 7px;line-height:16px">${s.status}</span></span>
                        </span>
                        <span class="ag-n">${pName}</span>
                      </button>
                    `;
                  }
                  const pips = Array.from({ length: s.capacidade }, (_, i) => `<i class="${i < ocup ? 'on' : ''}"></i>`).join('');
                  return `
                    <button type="button" class="ag-blk pilates ${statusCssKey(s.status)} ${vagas > 0 ? 'has-free' : ''}" style="top:${slotTop(s.horaInicio)}px;height:${hPx}px" data-open-session="${s.id}">
                      <span class="ag-t"><b>${s.horaInicio}</b><span>${firstName(s.profissional)}</span></span>
                      <span class="ag-n"><span class="pips">${pips}</span>${vagas > 0 ? plural(vagas, 'vaga', 'vagas') : 'Cheia'}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            `;
          }).join('')}
          ${isToday ? `<div class="ag-now" style="top:${((NOW_MIN - H0 * 60) / 60) * ROW}px"><span>${hm(NOW_MIN)}</span></div>` : ''}
        </div>
      </div>
    </div>
  `;
}

function renderAgendaMobileList(daySessions) {
  const sorted = daySessions.slice().sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));
  const hours = [...new Set(sorted.map((s) => s.horaInicio))];
  if (!sorted.length) {
    return `<div class="card-body" style="text-align:center;color:var(--text-muted);padding:32px">Nada marcado neste dia. Use <strong>Novo agendamento</strong> para marcar uma sessão.</div>`;
  }
  return `
    <ol class="ag-list">
      ${hours.map((h) => `
        <li>
          <time>${h}</time>
          <ul>
            ${sorted.filter((s) => s.horaInicio === h).map((s) => {
              const isPil = s.modalidade === 'pilates';
              if (!isPil) {
                return `<li><button type="button" class="ag-card" data-open-session="${s.id}">
                  <div style="flex:1;min-width:0"><strong>${s.participantes[0]?.nome || s.titulo}</strong><div style="font-size:12px;color:var(--text-muted)">${s.sala} • ${firstName(s.profissional)}</div></div>
                  <span class="badge badge-pill ${statusBadgeClass(s.status)}">${s.status}</span>
                </button></li>`;
              }
              const pips = Array.from({ length: s.capacidade }, (_, i) => `<i class="${i < s.participantes.length ? 'on' : ''}"></i>`).join('');
              return `<li><button type="button" class="ag-card pilates" data-open-session="${s.id}">
                <div style="flex:1;min-width:0"><strong>${s.titulo} (${s.participantes.length}/${s.capacidade})</strong><div style="font-size:12px;color:var(--text-muted)">${s.sala} • ${firstName(s.profissional)}</div></div>
                <span class="pips">${pips}</span>
              </button></li>`;
            }).join('')}
          </ul>
        </li>
      `).join('')}
    </ol>
  `;
}

function renderAgendaWeekGrid() {
  const mon = mondayOf(state.agendaDate);
  const days = Array.from({ length: 6 }, (_, i) => addDays(mon, i));
  const weekSessions = state.sessions.filter((s) => {
    if (!days.includes(s.data)) return false;
    if (state.agendaFilter !== 'todos' && s.modalidade !== state.agendaFilter) return false;
    if (state.role === 'fisioterapeuta' && state.agendaMine && s.profId !== 1) return false;
    return true;
  });
  const horas = [...new Set(weekSessions.map((s) => s.horaInicio))].sort();
  if (!horas.length) horas.push('08:00', '09:00', '10:00', '14:00', '18:00');

  return `
    <div class="table-wrap">
      <table class="wk">
        <thead>
          <tr>
            <th></th>
            ${days.map((d) => {
              const dt = parseIso(d);
              return `<th class="${d === TODAY ? 'today' : ''}"><button type="button" class="linkish" data-goday="${d}">${DIAS_CURTOS[dt.getDay()]} ${String(dt.getDate()).padStart(2, '0')}</button></th>`;
            }).join('')}
          </tr>
        </thead>
        <tbody>
          ${horas.map((h) => `
            <tr>
              <th>${h}</th>
              ${days.map((d) => {
                const k = weekSessions.find((s) => s.data === d && s.horaInicio === h && s.modalidade === 'pilates');
                const f = weekSessions.filter((s) => s.data === d && s.horaInicio === h && s.modalidade === 'fisioterapia');
                return `
                  <td class="${d === TODAY ? 'today' : ''}">
                    ${k ? `<button type="button" class="hc ${heatClass(k.participantes.length, k.capacidade)}" data-open-session="${k.id}" title="${k.titulo}: ${k.participantes.length} de ${k.capacidade}">${k.participantes.length}/${k.capacidade}</button>` : ''}
                    ${f.length ? `<button type="button" class="wk-fis" data-goday="${d}" title="${f.map((x) => x.participantes[0]?.nome || x.titulo).join(', ')}">${f.length} fisio</button>` : ''}
                  </td>
                `;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    <div class="card-body" style="padding-top:4px">
      <div class="heat-legend">
        <strong>Pilates:</strong>
        <i class="hc h1"></i><span>até 1/3</span>
        <i class="hc h2"></i><span>metade</span>
        <i class="hc h3"></i><span>quase cheia</span>
        <i class="hc h4"></i><span>cheia</span>
        <span class="sep"></span>
        <span class="wk-fis demo">2 fisio</span><span>sessões nos boxes</span>
      </div>
    </div>
  `;
}

function renderAgenda() {
  const mineActive = state.role === 'fisioterapeuta' && state.agendaMine;
  const daySessions = state.sessions.filter((s) => {
    if (s.data !== state.agendaDate) return false;
    if (state.agendaFilter !== 'todos' && s.modalidade !== state.agendaFilter) return false;
    if (mineActive && s.profId !== 1) return false;
    return true;
  });

  const fisioCount = daySessions.filter((s) => s.modalidade === 'fisioterapia').length;
  const pilatesList = daySessions.filter((s) => s.modalidade === 'pilates');
  const ocup = pilatesList.reduce((acc, k) => acc + k.participantes.length, 0);
  const cap = pilatesList.reduce((acc, k) => acc + k.capacidade, 0);
  const mon = mondayOf(state.agendaDate);
  const subtitle = state.agendaRange === 'dia'
    ? `${relDay(state.agendaDate)} (${fmtFullDate(state.agendaDate)}) • ${plural(fisioCount, 'sessão de fisioterapia', 'sessões de fisioterapia')}, ${plural(pilatesList.length, 'turma de Pilates', 'turmas de Pilates')} (${ocup}/${cap} vagas)`
    : `Semana de ${fmtBrDate(mon)} a ${fmtBrDate(addDays(mon, 5))} • Mapa de ocupação de Pilates e sessões nos boxes`;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Agenda de sessões e turmas</h1>
        <p class="page-subtitle">${subtitle}</p>
      </div>
      <div class="toolbar-group">
        <button type="button" class="btn btn-primary" id="newBookingBtn">${ICONS.plus} Novo agendamento</button>
      </div>
    </div>

    <div class="toolbar">
      <div class="toolbar-group">
        <button type="button" class="icon-btn" id="agPrevBtn" aria-label="Período anterior">${ICONS.chevL}</button>
        <button type="button" class="btn" id="agTodayBtn" ${state.agendaDate === TODAY ? 'disabled' : ''}>Hoje</button>
        <button type="button" class="icon-btn" id="agNextBtn" aria-label="Próximo período">${ICONS.chevR}</button>
        <label class="sr-only" for="agDateInput">Data da agenda</label>
        <input id="agDateInput" type="date" class="input datein" value="${state.agendaDate}" />
      </div>

      <div class="toolbar-group">
        <div class="segmented" role="group" aria-label="Filtrar modalidade">
          <button type="button" class="${state.agendaFilter === 'todos' ? 'active' : ''}" data-agenda-filter="todos">Tudo</button>
          <button type="button" class="${state.agendaFilter === 'fisioterapia' ? 'active' : ''}" data-agenda-filter="fisioterapia">Fisioterapia</button>
          <button type="button" class="${state.agendaFilter === 'pilates' ? 'active' : ''}" data-agenda-filter="pilates">Pilates</button>
        </div>
        ${state.role === 'fisioterapeuta' ? `
          <div class="segmented" role="group" aria-label="Filtro de profissional">
            <button type="button" class="${mineActive ? 'active' : ''}" data-agenda-mine="1">Minha agenda</button>
            <button type="button" class="${!mineActive ? 'active' : ''}" data-agenda-mine="0">Clínica toda</button>
          </div>
        ` : ''}
        <div class="segmented" role="group" aria-label="Visualização">
          <button type="button" class="${state.agendaRange === 'dia' ? 'active' : ''}" data-agenda-range="dia">Dia</button>
          <button type="button" class="${state.agendaRange === 'semana' ? 'active' : ''}" data-agenda-range="semana">Semana</button>
        </div>
      </div>
    </div>

    <section class="card" style="overflow:hidden">
      ${state.agendaRange === 'dia'
        ? `<div class="only-wide">${renderAgendaDayGrid(daySessions)}</div><div class="only-narrow">${renderAgendaMobileList(daySessions)}</div>`
        : renderAgendaWeekGrid()}
    </section>

    <p style="margin:12px 0 0;font-size:13px;color:var(--text-muted)">
      Desmarcações de Pilates com <strong>${state.clinica.pilatesAntecedenciaH} horas ou mais</strong> de antecedência liberam a vaga no estúdio e geram crédito de reposição válido por ${state.clinica.creditoValidadeDias} dias.
    </p>
  `;
}

/* ==========================================================================
   Enhanced Drawers & Modals (Ported & Adapted to FisioCore)
   ========================================================================== */

function openSessionDrawer(sessionId) {
  const s = state.sessions.find((x) => x.id === sessionId);
  if (!s) return;
  if (s.modalidade === 'pilates') openAulaDrawer(sessionId);
  else openApptDrawer(sessionId);
}

/* 1. Gaveta de Sessão de Fisioterapia 1:1 */
function openApptDrawer(sessionId) {
  const build = () => {
    const s = state.sessions.find((x) => x.id === sessionId);
    const part = s.participantes[0];
    const pat = findPatient(part?.patientId) || state.patients[0];
    const openPays = state.payments.filter((p) => p.patientId === pat.id && p.status === 'Pendente');
    const clin = canAccessClinical();
    const isActive = !['Concluída', 'Falta'].includes(s.status);

    return `
      <div class="dr-head">
        ${avatarHtml(pat, 'lg')}
        <div style="flex:1;min-width:0">
          <h2>${pat.nome}</h2>
          <p>${s.tipo === 'avaliacao' ? 'Avaliação fisioterapêutica (60 min)' : 'Sessão de fisioterapia 1:1 (50 min)'}</p>
        </div>
      </div>

      <div class="dr-when">
        <b>${s.horaInicio}</b>
        <div>${relDay(s.data)}, ${fmtFullDate(s.data)}<br>${s.sala} com ${s.profissional}</div>
        <span class="badge badge-pill ${statusBadgeClass(s.status)}"><span class="dot"></span>${s.status}</span>
      </div>

      ${clin ? `
        <div class="alert-banner">${ICONS.alert}<div><strong>Restrição clínica:</strong> ${pat.alergias}</div></div>
        <div style="font-size:13.5px"><strong>Diagnóstico:</strong> ${pat.diagnostico}</div>
      ` : `
        <div class="card-low card-body" style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-muted)">
          ${ICONS.lock} <span>Alerta clínico registrado (visível somente ao fisioterapeuta).</span>
        </div>
      `}

      ${pat.pacoteFisio ? `
        <div class="card card-body" style="display:grid;gap:6px">
          <div style="display:flex;justify-content:space-between;font-size:13px">
            <strong>${pat.pacoteFisio.nome}</strong>
            <span class="num">${pat.pacoteFisio.total - pat.pacoteFisio.usadas} de ${pat.pacoteFisio.total} restantes</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${(pat.pacoteFisio.usadas / pat.pacoteFisio.total) * 100}%"></div></div>
        </div>
      ` : ''}

      ${openPays.length ? `
        <div class="card-low card-body" style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13px">
          <span>${plural(openPays.length, 'cobrança em aberto', 'cobranças em aberto')} • <strong class="num">${formatBRL(openPays.reduce((a, b) => a + b.valor, 0))}</strong></span>
          <button type="button" class="btn btn-sm btn-primary" data-action="cobrar" data-id="${openPays[0].id}">Cobrar Pix</button>
        </div>
      ` : ''}

      <div class="dr-actions">
        ${isActive && s.status !== 'Na recepção' && s.status !== 'Em atendimento' ? `<button type="button" class="btn btn-ok btn-lg" data-action="checkin">${ICONS.check} Fazer check-in</button>` : ''}
        ${s.status === 'Aguardando' ? `<button type="button" class="btn" data-action="confirmar">Confirmar presença</button>` : ''}
        ${clin ? `<button type="button" class="btn btn-primary btn-lg" data-action="prontuario">${ICONS.clinical} ${s.status === 'Em atendimento' ? 'Abrir prontuário' : 'Iniciar atendimento'}</button>` : ''}
        <button type="button" class="btn" data-action="ficha">Ficha do paciente</button>
        <a class="btn" href="${waLink(pat.telefone, `Olá, ${firstName(pat.nome)}! Lembrete da sua sessão na FisioCore em ${fmtFullDate(s.data)} às ${s.horaInicio}.`)}" target="_blank" rel="noopener">${ICONS.message} WhatsApp</a>
        ${isActive ? `<button type="button" class="btn btn-danger" data-action="desmarcar">${ICONS.undo} Desmarcar</button>` : ''}
        ${isActive && s.status !== 'Em atendimento' ? `<button type="button" class="btn btn-danger" data-action="falta">Registrar falta</button>` : ''}
      </div>
    `;
  };

  openOverlay({
    kind: 'drawer',
    label: 'Detalhes da sessão de fisioterapia',
    body: build(),
    actions: {
      checkin: () => {
        const s = state.sessions.find((x) => x.id === sessionId);
        s.status = 'Na recepção';
        if (s.participantes[0]) s.participantes[0].presenca = 'Na recepção';
        showToast(`Check-in realizado! ${firstName(s.profissional)} avisada no consultório.`);
        updateOverlay({ body: build() });
        renderMain();
      },
      confirmar: () => {
        const s = state.sessions.find((x) => x.id === sessionId);
        s.status = 'Confirmado';
        if (s.participantes[0]) s.participantes[0].presenca = 'Confirmado';
        showToast('Presença confirmada.');
        updateOverlay({ body: build() });
        renderMain();
      },
      prontuario: () => {
        const s = state.sessions.find((x) => x.id === sessionId);
        s.status = 'Em atendimento';
        state.selectedPatientId = s.participantes[0]?.patientId || 1;
        state.view = 'clinical';
        closeOverlay();
        render();
      },
      ficha: () => {
        const s = state.sessions.find((x) => x.id === sessionId);
        state.selectedPatientId = s.participantes[0]?.patientId || 1;
        state.view = 'patients';
        closeOverlay();
        render();
      },
      cobrar: (el) => openPixModal(el.dataset.id),
      desmarcar: () => openCancelModal({ sessionId, patientId: state.sessions.find((x) => x.id === sessionId)?.participantes[0]?.patientId }),
      falta: () => {
        const s = state.sessions.find((x) => x.id === sessionId);
        s.status = 'Falta';
        const pat = findPatient(s.participantes[0]?.patientId);
        if (pat?.pacoteFisio && pat.pacoteFisio.usadas < pat.pacoteFisio.total) pat.pacoteFisio.usadas += 1;
        showToast('Falta registrada. Sessão descontada do pacote conforme política da clínica.');
        updateOverlay({ body: build() });
        renderMain();
      }
    }
  });
}

/* 2. Gaveta de Turma de Pilates (Aparelho por aparelho + Encaixar vaga livre) */
function openAulaDrawer(sessionId) {
  const build = () => {
    const k = state.sessions.find((x) => x.id === sessionId);
    const livres = Math.max(0, k.capacidade - k.participantes.length);
    const clin = canAccessClinical();
    const seats = [
      ...k.participantes.map((pt, i) => ({ vaga: false, aparelho: APARELHOS[i] || 'Solo', pt, idx: i })),
      ...Array.from({ length: livres }, (_, j) => ({ vaga: true, aparelho: APARELHOS[k.participantes.length + j] || 'Solo' }))
    ];

    return `
      <div class="dr-head">
        <div class="seatsbig" aria-hidden="true">${seats.map((st) => `<i class="${st.vaga ? 'free' : ''}"></i>`).join('')}</div>
        <div style="flex:1;min-width:0">
          <h2>${k.titulo}, ${k.horaInicio}</h2>
          <p>${relDay(k.data)}, ${fmtFullDate(k.data)} • ${k.sala} com ${k.profissional}</p>
        </div>
      </div>

      <p style="margin:0;font-size:13.5px">
        <strong>${k.participantes.length} de ${k.capacidade}</strong> aparelhos ocupados${livres > 0 ? `, <strong style="color:var(--on-secondary-soft)">${plural(livres, 'vaga livre', 'vagas livres')}</strong>` : ', turma cheia'}.
      </p>

      <ul class="seats">
        ${seats.map((st) => {
          if (st.vaga) {
            return `
              <li class="seat free">
                <span class="ap">${st.aparelho}</span>
                <span style="flex:1;color:var(--text-muted);font-size:13.5px">Vaga livre</span>
                <button type="button" class="btn btn-sm btn-secondary" data-action="encaixar">${ICONS.plus} Encaixar</button>
              </li>
            `;
          }
          const pat = findPatient(st.pt.patientId);
          return `
            <li class="seat">
              <span class="ap">${st.aparelho}</span>
              <div style="flex:1;min-width:0;display:grid;gap:3px">
                <strong style="font-size:13.5px">${st.pt.nome}</strong>
                <span style="font-size:12px;color:var(--text-muted)">${st.pt.origem}${pat?.modalidade === 'Híbrido' ? ' • também faz fisioterapia' : ''}</span>
                ${pat ? (clin
                  ? `<span style="font-size:11.5px;color:var(--on-error-soft)">Restrição: ${pat.alergias.slice(0, 68)}...</span>`
                  : `<span style="font-size:11.5px;color:var(--text-muted)">Alerta clínico protegido (RBAC)</span>`) : ''}
              </div>
              <div class="seat-act">
                <span class="badge badge-pill ${statusBadgeClass(st.pt.presenca)}">${st.pt.presenca}</span>
                <div style="display:flex;gap:4px">
                  ${st.pt.presenca !== 'Na recepção' && st.pt.presenca !== 'Concluída' ? `<button type="button" class="btn btn-sm btn-ok" data-action="checkinSeat" data-idx="${st.idx}">Check-in</button>` : ''}
                  <button type="button" class="btn btn-sm btn-ghost" data-action="desmarcarSeat" data-idx="${st.idx}" aria-label="Desmarcar ${st.pt.nome}" title="Desmarcar">${ICONS.undo}</button>
                </div>
              </div>
            </li>
          `;
        }).join('')}
      </ul>

      ${k.desmarcados?.length ? `
        <div>
          <h3 class="section-title" style="font-size:14.5px;margin-bottom:8px">Desmarcaram</h3>
          <div class="card-low card-body" style="display:grid;gap:8px;font-size:12.5px">
            ${k.desmarcados.map((d) => `
              <div>
                <strong style="text-decoration:line-through;color:var(--text-muted)">${d.nome}</strong>
                <div style="color:var(--text-muted)">${d.gerouCredito ? `Crédito de reposição gerado (válido até ${d.validadeCredito})` : 'Fora do prazo — sem crédito'} • ${d.motivo}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="dr-actions">
        ${clin ? `<button type="button" class="btn btn-primary" data-action="registrarPilates">${ICONS.clinical} Registrar evolução da turma</button>` : ''}
        ${livres > 0 ? `<button type="button" class="btn btn-secondary" data-action="encaixar">${ICONS.plus} Encaixar reposição</button>` : ''}
      </div>
    `;
  };

  openOverlay({
    kind: 'drawer',
    label: 'Turma de Pilates',
    body: build(),
    actions: {
      checkinSeat: (el) => {
        const k = state.sessions.find((x) => x.id === sessionId);
        const pt = k.participantes[Number(el.dataset.idx)];
        if (pt) pt.presenca = 'Na recepção';
        k.status = 'Na recepção';
        showToast(`Check-in confirmado para ${pt.nome}.`);
        updateOverlay({ body: build() });
        renderMain();
      },
      desmarcarSeat: (el) => {
        const k = state.sessions.find((x) => x.id === sessionId);
        const idx = Number(el.dataset.idx);
        const pt = k.participantes[idx];
        openCancelModal({ sessionId, seatIndex: idx, patientId: pt?.patientId, patientName: pt?.nome });
      },
      encaixar: () => openMakeupModal(sessionId),
      registrarPilates: () => {
        const k = state.sessions.find((x) => x.id === sessionId);
        state.selectedPatientId = k.participantes.find((p) => p.patientId < 90)?.patientId || 1;
        state.ehrMode = 'pilates';
        state.view = 'clinical';
        closeOverlay();
        render();
      }
    }
  });
}

/* 3. Modal Novo Agendamento com Pills de Horários Livres */
function getFreeSlots(profId, isoDate) {
  const allSlots = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];
  const busy = new Set(
    state.sessions
      .filter((s) => s.data === isoDate && s.profId === Number(profId))
      .map((s) => s.horaInicio)
  );
  return allSlots.filter((h) => !busy.has(h));
}

function openNewBookingModal(defaultDate = state.agendaDate) {
  const fisioProfs = state.professionals.filter((p) => p.modalidades.includes('fisioterapia'));
  const renderSlotPills = (profId, d) => {
    const free = getFreeSlots(profId, d);
    if (!free.length) return `<p style="margin:0;font-size:13px;color:var(--text-muted)">Sem horários livres neste dia. Tente outra data ou profissional.</p>`;
    return `<div class="slots" role="radiogroup" aria-label="Horários livres">${free.map((h, i) => `
      <label class="slot-pill"><input type="radio" name="hora" value="${h}" ${i === 0 ? 'checked' : ''} /><span>${h}</span></label>
    `).join('')}</div>`;
  };

  openOverlay({
    title: 'Novo agendamento de fisioterapia',
    sub: 'Turmas de Pilates são gerenciadas pela grade do estúdio ou como encaixe de reposição.',
    body: `
      <form id="fNovo" class="form-grid-2" data-submit="salvar">
        <div class="field full">
          <label for="nvPac">Paciente</label>
          <select id="nvPac" name="patientId" class="select" required>
            ${state.patients.map((p) => `<option value="${p.id}">${p.nome} (${p.modalidade})</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="nvTipo">Tipo de sessão</label>
          <select id="nvTipo" name="tipo" class="select">
            <option value="sessao">Sessão 1:1 (50 min)</option>
            <option value="avaliacao">Avaliação inicial (60 min)</option>
          </select>
        </div>
        <div class="field">
          <label for="nvProf">Profissional</label>
          <select id="nvProf" name="profId" class="select" data-change="recalc">
            ${fisioProfs.map((p) => `<option value="${p.id}">${p.nome}</option>`).join('')}
          </select>
        </div>
        <div class="field full">
          <label for="nvData">Data</label>
          <input id="nvData" name="data" type="date" class="input" value="${defaultDate}" min="${TODAY}" data-change="recalc" />
        </div>
        <div class="field full">
          <span>Horário livre (sem conflito de sala/profissional)</span>
          <div id="slotbox">${renderSlotPills(fisioProfs[0].id, defaultDate)}</div>
        </div>
      </form>
    `,
    foot: `<button type="button" class="btn" data-close>Cancelar</button><button type="button" class="btn btn-primary" data-action="salvar">${ICONS.check} Agendar</button>`,
    actions: {
      recalc: () => {
        const f = new FormData(document.getElementById('fNovo'));
        document.getElementById('slotbox').innerHTML = renderSlotPills(f.get('profId'), f.get('data'));
      },
      salvar: () => {
        const f = new FormData(document.getElementById('fNovo'));
        const hora = f.get('hora');
        if (!hora) { showToast('Selecione um horário livre.'); return; }
        const prof = state.professionals.find((p) => p.id === Number(f.get('profId')));
        const pat = findPatient(f.get('patientId'));
        const sala = state.rooms.find((r) => r.id === prof.sala) || state.rooms[0];
        const tipo = f.get('tipo');
        state.sessions.push({
          id: `s_${Date.now()}`,
          data: f.get('data'),
          horaInicio: hora,
          dur: tipo === 'avaliacao' ? 60 : 50,
          modalidade: 'fisioterapia',
          tipo,
          titulo: tipo === 'avaliacao' ? 'Avaliação Inicial' : 'Sessão Fisioterapia 1:1',
          profId: prof.id,
          profissional: prof.nome,
          salaId: sala.id,
          sala: sala.nome,
          capacidade: 1,
          status: 'Aguardando',
          participantes: [{ patientId: pat.id, nome: pat.nome, origem: pat.pacoteFisio ? `Pacote ${pat.pacoteFisio.usadas}/${pat.pacoteFisio.total}` : 'Avulso', presenca: 'Aguardando' }],
          desmarcados: []
        });
        state.agendaDate = f.get('data');
        state.agendaRange = 'dia';
        state.view = 'agenda';
        closeOverlay();
        render();
        showToast(`${pat.nome} agendado para ${relDay(f.get('data'))} às ${hora} (${sala.nome}).`);
      }
    }
  });
}

/* 4. Modal Desmarcação com Política ao Vivo (Libera vaga + Crédito) */
function openCancelModal({ sessionId, seatIndex = 0, patientId, patientName, fromPortal = false }) {
  const s = state.sessions.find((x) => x.id === sessionId);
  if (!s) return;
  const isPil = s.modalidade === 'pilates';
  const pat = findPatient(patientId);
  const nome = pat?.nome || patientName || 'Paciente';
  const mins = minutesUntil(s.data, s.horaInicio);
  const limiteH = isPil ? state.clinica.pilatesAntecedenciaH : state.clinica.fisioAntecedenciaH;
  const noPrazo = mins >= limiteH * 60;
  const horasRest = Math.max(0, Math.round(mins / 60));

  openOverlay({
    title: fromPortal ? 'Desmarcar horário' : `Desmarcar ${nome}`,
    inPortal: fromPortal,
    body: `
      <div class="policy ${noPrazo ? 'ok' : 'warn'}">
        ${noPrazo ? ICONS.checkCircle : ICONS.alert}
        <div>
          <strong>${isPil ? `Turma de Pilates (${relDay(s.data)} às ${s.horaInicio})` : `Sessão de Fisioterapia (${relDay(s.data)} às ${s.horaInicio})`}</strong>
          <p>${noPrazo
            ? (isPil
              ? `Antecedência de ~${horasRest}h (dentro do prazo de ${limiteH}h): a vaga será liberada no estúdio e ${fromPortal ? 'você receberá' : `${firstName(nome)} receberá`} 1 crédito de reposição válido por 30 dias.`
              : `Antecedência de ~${horasRest}h (acima de ${limiteH}h): a sessão não será descontada do pacote.`)
            : (isPil
              ? `Faltam menos de ${limiteH} horas: a vaga será liberada no estúdio, sem crédito automático de reposição.`
              : `Faltam menos de ${limiteH} horas: conforme política da clínica, a sessão é descontada do pacote.`)}
          </p>
        </div>
      </div>

      <form id="fDesm" style="display:grid;gap:14px" data-submit="confirmar">
        <div class="field">
          <label for="dmMotivo">Motivo</label>
          <select id="dmMotivo" name="motivo" class="select">
            <option>Compromisso de trabalho</option>
            <option>Saúde</option>
            <option>Viagem</option>
            <option>Imprevisto pessoal</option>
          </select>
        </div>
        ${!fromPortal && isPil && !noPrazo ? `
          <label class="check-row">
            <input type="checkbox" name="cortesia" />
            <span>Gerar crédito de reposição como cortesia (registrado no log de auditoria)</span>
          </label>
        ` : ''}
      </form>
    `,
    foot: `<button type="button" class="btn" data-close>Manter horário</button><button type="button" class="btn btn-danger" data-action="confirmar">${isPil && noPrazo ? 'Desmarcar e gerar crédito' : 'Confirmar desmarcação'}</button>`,
    actions: {
      confirmar: () => {
        const f = new FormData(document.getElementById('fDesm'));
        const cortesia = f.get('cortesia') === 'on';
        const geraCredito = isPil && (noPrazo || cortesia);

        if (isPil) {
          const removed = s.participantes.splice(seatIndex, 1)[0];
          s.desmarcados = s.desmarcados || [];
          s.desmarcados.push({
            patientId: removed?.patientId,
            nome: removed?.nome || nome,
            motivo: f.get('motivo'),
            gerouCredito: geraCredito,
            validadeCredito: '10/01/2027'
          });
          if (geraCredito && pat?.planoPilates) pat.planoPilates.creditosReposicao += 1;
        } else {
          state.sessions = state.sessions.filter((x) => x.id !== sessionId);
          if (!noPrazo && pat?.pacoteFisio && pat.pacoteFisio.usadas < pat.pacoteFisio.total) {
            pat.pacoteFisio.usadas += 1;
          }
        }

        closeOverlay();
        renderMain();
        showToast(
          geraCredito
            ? `Vaga liberada! ${firstName(nome)} recebeu +1 crédito de reposição válido por 30 dias.`
            : (isPil ? 'Vaga liberada no estúdio.' : 'Sessão desmarcada.'),
          isPil && !fromPortal ? { label: 'Encaixar alguém', run: () => openMakeupModal(sessionId) } : null
        );
      }
    }
  });
}

/* 5. Modal Encaixe de Reposição numa Vaga Livre */
function openMakeupModal(sessionId) {
  const k = state.sessions.find((x) => x.id === sessionId);
  if (!k) return;
  const inscritos = new Set(k.participantes.map((p) => p.patientId));
  const comCredito = state.patients.filter((p) => p.planoPilates?.creditosReposicao > 0 && !inscritos.has(p.id));
  const semCredito = state.patients.filter((p) => (!p.planoPilates || p.planoPilates.creditosReposicao === 0) && !inscritos.has(p.id));
  const sug = comCredito[0];

  const renderList = (q = '') => {
    const nq = q.trim().toLowerCase();
    const l = comCredito.filter((p) => !nq || p.nome.toLowerCase().includes(nq));
    const o = nq ? semCredito.filter((p) => p.nome.toLowerCase().includes(nq)) : semCredito.slice(0, 2);
    return `
      ${sug && !nq ? `<div class="suggest">${ICONS.sparkle}<div><strong>Sugestão inteligente:</strong> ${sug.nome} tem crédito vencendo em ${sug.planoPilates.expiraReposicao}.</div></div>` : ''}
      <div class="card" style="margin-top:10px">
        ${l.map((p) => `
          <div class="priority-item">
            <div style="display:flex;align-items:center;gap:10px">
              ${avatarHtml(p, 'sm')}
              <div>
                <div style="font-weight:700;font-size:13.5px">${p.nome}</div>
                <div style="font-size:12px;color:var(--text-muted)">${plural(p.planoPilates.creditosReposicao, 'crédito', 'créditos')} • vence ${p.planoPilates.expiraReposicao}</div>
              </div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" data-action="pick" data-pid="${p.id}">Encaixar</button>
          </div>
        `).join('') || `<div class="card-body" style="font-size:13px;color:var(--text-muted)">Nenhum aluno com crédito encontrado.</div>`}
      </div>
      ${o.length ? `
        <h3 class="section-title" style="font-size:14px;margin:14px 0 8px">Sem crédito (Aula avulsa — R$ 85,00)</h3>
        <div class="card">
          ${o.map((p) => `
            <div class="priority-item">
              <div style="display:flex;align-items:center;gap:10px">
                ${avatarHtml(p, 'sm')}
                <div>
                  <div style="font-weight:700;font-size:13.5px">${p.nome}</div>
                  <div style="font-size:12px;color:var(--text-muted)">Gera cobrança avulsa Pix automaticamente</div>
                </div>
              </div>
              <button type="button" class="btn btn-sm" data-action="pick" data-pid="${p.id}" data-avulsa="1">Encaixar avulso</button>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  };

  openOverlay({
    title: `Encaixar na turma das ${k.horaInicio}`,
    sub: `${relDay(k.data)}, ${fmtFullDate(k.data)} • ${plural(Math.max(0, k.capacidade - k.participantes.length), 'vaga livre', 'vagas livres')}`,
    body: `
      <div class="field">
        <label class="sr-only" for="encSearch">Buscar aluno</label>
        <input id="encSearch" type="search" class="input" placeholder="Buscar aluno pelo nome..." data-input="filtrar" autocomplete="off" autofocus />
      </div>
      <div id="encList">${renderList()}</div>
    `,
    actions: {
      filtrar: (el) => { document.getElementById('encList').innerHTML = renderList(el.value); },
      pick: (el) => {
        const pat = findPatient(el.dataset.pid);
        const avulsa = el.dataset.avulsa === '1';
        if (!pat) return;
        k.participantes.push({ patientId: pat.id, nome: pat.nome, origem: avulsa ? 'Avulsa' : 'Reposição', presenca: 'Confirmado' });
        if (!avulsa && pat.planoPilates) pat.planoPilates.creditosReposicao = Math.max(0, pat.planoPilates.creditosReposicao - 1);
        if (avulsa) {
          state.payments.unshift({
            id: `p_${Date.now()}`,
            patientId: pat.id,
            paciente: pat.nome,
            cpf: pat.cpf,
            telefone: pat.telefone,
            descricao: `Aula avulsa de Pilates (${fmtBrDate(k.data)} ${k.horaInicio})`,
            modalidade: 'Pilates',
            vencimento: fmtBrDate(k.data) + '/2026',
            valor: 85.0,
            status: 'Pendente',
            forma: 'Pix',
            txid: `FISIO${Date.now().toString().slice(-8)}`,
            recibo: `REC-2026-0${415 + state.payments.length}`,
            pagoEm: null
          });
        }
        closeOverlay();
        renderMain();
        showToast(`Encaixe feito: ${firstName(pat.nome)} às ${k.horaInicio} (${avulsa ? 'aula avulsa R$ 85' : '1 crédito usado'}).`);
      }
    }
  });
}

/* 6. Modal Cobrança Pix com QR Code SVG real + Webhook animado */
function openPixModal(paymentId, { fromPortal = false } = {}) {
  const pay = state.payments.find((p) => p.id === paymentId);
  if (!pay) return;
  if (pay.status === 'Pago') { openReceiptModal(paymentId); return; }

  const payload = buildPixPayload({
    chave: state.clinica.chavePix,
    nome: state.clinica.razao,
    cidade: state.clinica.cidade,
    valor: pay.valor,
    txid: pay.txid
  });
  const qrHtml = buildQrSvg(payload, fromPortal ? 176 : 196);
  const waMsg = `Olá, ${firstName(pay.paciente)}! Segue o Pix da FisioCore para ${pay.descricao} (${formatBRL(pay.valor)}):\n\n${payload}`;

  const confirmPaid = (metodo) => {
    pay.status = 'Pago';
    pay.forma = metodo;
    pay.pagoEm = '10/12/2026 15:22';
    updateOverlay({
      body: `
        <div class="paid">
          <div class="paid-ico">${ICONS.check}</div>
          <h2 style="margin:0">Pagamento confirmado</h2>
          <p style="margin:0;color:var(--text-muted);font-size:14px">${formatBRL(pay.valor)} recebido via ${metodo}. Recibo <strong>${pay.recibo}</strong> emitido automaticamente.</p>
        </div>
      `,
      foot: `<button type="button" class="btn" data-close>Fechar</button><button type="button" class="btn btn-primary" data-action="verRecibo">Ver recibo oficial</button>`
    });
    renderMain();
  };

  openOverlay({
    title: fromPortal ? 'Pagar com Pix' : `Cobrar ${pay.paciente}`,
    sub: pay.descricao,
    wide: !fromPortal,
    inPortal: fromPortal,
    body: fromPortal ? `
      <div style="display:grid;gap:14px">
        <div><span style="font-size:12.5px;color:var(--text-muted)">Valor</span><div class="pixval">${formatBRL(pay.valor)}</div><span style="font-size:12.5px;color:var(--text-muted)">Vencimento ${pay.vencimento}</span></div>
        <button type="button" class="btn btn-primary btn-lg btn-block" data-action="copiar" autofocus>${ICONS.copy} Copiar código Pix</button>
        <div class="field"><label class="sr-only" for="pixTa">Pix Copia e Cola</label><textarea id="pixTa" class="textarea pixcode" readonly rows="3">${payload}</textarea></div>
        <details><summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--text-muted)">Mostrar QR Code para outro aparelho</summary><div class="qr" style="margin-top:10px">${qrHtml}</div></details>
      </div>
    ` : `
      <div class="pixbox">
        <div class="qr">${qrHtml}<span>Aponte a câmera do app do banco</span></div>
        <div style="display:grid;gap:14px">
          <div><span style="font-size:12.5px;color:var(--text-muted)">Valor da cobrança</span><div class="pixval">${formatBRL(pay.valor)}</div><span style="font-size:12.5px;color:var(--text-muted)">Vencimento ${pay.vencimento} • TxID <span class="mono">${pay.txid}</span></span></div>
          <div class="field"><label for="pixTa">Pix Copia e Cola</label><textarea id="pixTa" class="textarea pixcode" readonly rows="4">${payload}</textarea></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-primary" data-action="copiar" autofocus>${ICONS.copy} Copiar código</button>
            <a class="btn" href="${waLink(pay.telefone, waMsg)}" target="_blank" rel="noopener">${ICONS.message} Enviar no WhatsApp</a>
          </div>
          <p style="margin:0;font-size:12px;color:var(--text-muted)">Recebedor: ${state.clinica.razao} • CNPJ ${state.clinica.cnpj}</p>
        </div>
      </div>
    `,
    foot: fromPortal
      ? `<button type="button" class="btn btn-ok btn-block" data-action="webhook">${ICONS.check} Já paguei</button>`
      : `<button type="button" class="btn btn-ghost" data-action="dinheiro">Recebi em dinheiro</button><button type="button" class="btn btn-ghost" data-action="cartao">Recebi no cartão</button><button type="button" class="btn btn-ok" data-action="webhook">${ICONS.check} Simular confirmação do banco</button>`,
    actions: {
      copiar: async () => { try { await navigator.clipboard.writeText(payload); } catch (_) {} showToast('Código Pix Copia e Cola copiado.'); },
      dinheiro: () => confirmPaid('Dinheiro'),
      cartao: () => confirmPaid('Cartão'),
      webhook: () => {
        if (fromPortal) {
          updateOverlay({ body: `<div class="paid"><div class="paid-ico wait">${ICONS.clock}</div><h2 style="margin:0">Aguardando o banco</h2><p style="margin:0;color:var(--text-muted)">Confirmando recebimento via webhook Asaas...</p></div>`, foot: '' });
          setTimeout(() => confirmPaid('Pix (Webhook Asaas)'), 900);
        } else {
          confirmPaid('Pix (Webhook Asaas)');
        }
      },
      verRecibo: () => openReceiptModal(paymentId, { fromPortal })
    }
  });
}

/* 7. Modal Recibo Oficial em Papel */
function openReceiptModal(paymentId, { fromPortal = false } = {}) {
  const pay = state.payments.find((p) => p.id === paymentId);
  if (!pay) return;
  const c = state.clinica;
  const plainText = `RECIBO Nº ${pay.recibo}\n\nRecebi de ${pay.paciente}, CPF ${pay.cpf}, a importância de ${formatBRL(pay.valor)}, referente a ${pay.descricao}, quitada via ${pay.forma} em ${pay.pagoEm || '10/12/2026'}.\n\n${c.razao}\nCNPJ ${c.cnpj}\n${c.endereco}\nResponsável técnica: ${c.responsavelTecnico}`;

  openOverlay({
    title: `Recibo nº ${pay.recibo}`,
    inPortal: fromPortal,
    body: `
      <article class="receipt" aria-label="Recibo ${pay.recibo}">
        <header>
          <div><b>${c.razao}</b><span>CNPJ ${c.cnpj}</span><span>${c.endereco}</span></div>
          <div class="rnum"><span>Recibo nº</span><b>${pay.recibo}</b></div>
        </header>
        <div class="ramount">${formatBRL(pay.valor)}</div>
        <p style="margin:0">Recebi de <strong>${pay.paciente}</strong>, CPF <span class="num">${pay.cpf}</span>, a importância de <strong>${formatBRL(pay.valor)}</strong>, referente a ${pay.descricao}, quitada via ${pay.forma} em <span class="num">${pay.pagoEm || '10/12/2026'}</span>. Documento válido para reembolso de convênio e declaração de IRPF.</p>
        <footer>
          <div class="sigline"></div>
          <strong>${c.razao}</strong>
          <span style="font-size:12px;color:var(--text-muted)">Responsável técnica: ${c.responsavelTecnico}</span>
        </footer>
      </article>
    `,
    foot: `
      <button type="button" class="btn" data-action="copiar">${ICONS.copy} Copiar texto</button>
      <a class="btn" href="${waLink(pay.telefone, plainText)}" target="_blank" rel="noopener">${ICONS.message} WhatsApp</a>
      <button type="button" class="btn btn-primary" data-action="imprimir">${ICONS.printer} Imprimir / PDF</button>
    `,
    actions: {
      copiar: async () => { try { await navigator.clipboard.writeText(plainText); } catch (_) {} showToast('Texto do recibo copiado.'); },
      imprimir: () => window.print()
    }
  });
}

/* 8. Modal Assinatura Imutável de Evolução com PIN */
function openSignModal(onConfirm) {
  openOverlay({
    title: 'Assinar e travar evolução',
    sub: 'Após assinada, a evolução fica bloqueada contra edição. Correções futuras são registradas apenas como adendo.',
    body: `
      <div class="signcard">
        ${ICONS.shield}
        <div><b>Dra. Camila Nogueira</b><span>CREFITO-3/184920-F • Carimbo digital com hash SHA-256</span></div>
      </div>
      <form id="fSign" style="display:grid;gap:14px" data-submit="assinar">
        <div class="field">
          <label for="signPin">PIN de assinatura <span class="hint">(no protótipo, use 1234)</span></label>
          <input id="signPin" name="pin" type="password" inputmode="numeric" maxlength="6" class="input" value="1234" required autofocus />
        </div>
        <label class="check-row">
          <input type="checkbox" name="ciente" checked required />
          <span>Revisei o registro clínico e confirmo a autoria técnica para bloqueio definitivo.</span>
        </label>
      </form>
    `,
    foot: `<button type="button" class="btn" data-close>Voltar</button><button type="button" class="btn btn-primary" data-action="assinar">${ICONS.check} Assinar agora</button>`,
    actions: {
      assinar: () => {
        const f = new FormData(document.getElementById('fSign'));
        if (String(f.get('pin')).trim() !== '1234') { showToast('PIN inválido. Use 1234 no protótipo.'); return; }
        closeOverlay();
        onConfirm();
      }
    }
  });
}

/* 9. Modal Busca Rápida (Ctrl + K) */
function openSearchModal() {
  const renderMatches = (q = '') => {
    const nq = q.trim().toLowerCase();
    const list = state.patients.filter((p) => !nq || p.nome.toLowerCase().includes(nq) || p.cpf.includes(nq) || p.modalidade.toLowerCase().includes(nq));
    return list.map((p) => `
      <button type="button" class="patient-list-item" data-action="pickPat" data-pid="${p.id}">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div style="display:flex;align-items:center;gap:10px">${avatarHtml(p, 'sm')}<strong>${p.nome}</strong></div>
          <span class="badge ${p.modalidade === 'Pilates' ? 'badge-pilates' : 'badge-fisio'}">${p.modalidade}</span>
        </div>
        <div style="font-size:12px;color:var(--text-muted);padding-left:40px">${p.telefone} • ${p.profissional}</div>
      </button>
    `).join('') || `<div class="card-body" style="font-size:13px;color:var(--text-muted)">Nenhum paciente encontrado.</div>`;
  };

  openOverlay({
    title: 'Busca rápida',
    sub: 'Acesse direto o prontuário ou a ficha cadastral de qualquer paciente',
    body: `
      <input type="search" id="qSearch" class="input" placeholder="Digite nome, CPF ou modalidade..." data-input="filtrar" autofocus />
      <div id="qResults" class="card">${renderMatches()}</div>
    `,
    actions: {
      filtrar: (el) => { document.getElementById('qResults').innerHTML = renderMatches(el.value); },
      pickPat: (el) => {
        state.selectedPatientId = Number(el.dataset.pid);
        state.view = canAccessClinical() ? 'clinical' : 'patients';
        closeOverlay();
        render();
      }
    }
  });
}

/* 10. Modal Impressão (Prontuário / Declaração) */
function openPrintModal(kind) {
  const pat = getSelectedPatient();
  openOverlay({
    title: kind === 'prontuario' ? 'Prévia de impressão — Prontuário' : 'Declaração de comparecimento',
    body: `
      <article class="receipt">
        <header>
          <div><b>${state.clinica.razao}</b><span>CNPJ ${state.clinica.cnpj}</span></div>
          <div class="rnum"><span>Emitido em</span><b>10/12/2026</b></div>
        </header>
        <div style="margin-top:14px;display:grid;gap:8px">
          <div><strong>Paciente:</strong> ${pat.nome} • CPF <span class="num">${pat.cpf}</span></div>
          ${kind === 'prontuario' ? `
            <div><strong>Diagnóstico fisioterapêutico:</strong> ${pat.diagnostico}</div>
            <div><strong>Objetivo terapêutico:</strong> ${pat.objetivo}</div>
            <div><strong>Evoluções assinadas:</strong> <span class="num">${pat.evolucoes.length}</span> registros com hash SHA-256.</div>
          ` : `
            <p style="margin:0">Declaro para os devidos fins que o(a) paciente acima compareceu a atendimento fisioterapêutico nesta clínica em <strong>10/12/2026</strong>, das <strong>08:00</strong> às <strong>08:50</strong>.</p>
          `}
        </div>
        <footer>
          <div class="sigline"></div>
          <strong>${state.clinica.responsavelTecnico}</strong>
          <span style="font-size:11.5px;color:var(--text-muted)">Evento registrado em audit_logs (LGPD Art. 11)</span>
        </footer>
      </article>
    `,
    foot: `<button type="button" class="btn" data-close>Fechar</button><button type="button" class="btn btn-primary" data-action="imprimir">${ICONS.printer} Imprimir / Salvar PDF</button>`,
    actions: { imprimir: () => window.print() }
  });
}

/* ==========================================================================
   View 3 — Patients & Initial Evaluation (Mantida organizadinha!)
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
          <span class="badge badge-neutral num">${list.length}</span>
        </div>
        <div>
          ${list.map((p) => `
            <button type="button" class="patient-list-item ${p.id === activePat.id ? 'active' : ''}" data-select-patient="${p.id}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                <div style="display:flex;align-items:center;gap:8px">${avatarHtml(p, 'sm')}<span style="font-weight:700;font-size:13.5px">${p.nome}</span></div>
                <span class="badge ${p.modalidade === 'Pilates' ? 'badge-pilates' : 'badge-fisio'}">${p.modalidade}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);padding-left:38px">${p.telefone} • ${p.profissional}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;padding-left:38px">
                ${p.pacoteFisio ? `<span class="badge badge-neutral num">Fisio ${p.pacoteFisio.usadas}/${p.pacoteFisio.total}</span>` : ''}
                ${p.planoPilates ? `<span class="badge badge-pilates">${p.planoPilates.fixo}</span>` : ''}
              </div>
            </button>
          `).join('')}
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <div style="display:flex;align-items:center;gap:12px">
            ${avatarHtml(activePat)}
            <div>
              <h2 class="section-title">${activePat.nome}</h2>
              <span style="font-size:12.5px;color:var(--text-muted)">CPF <span class="num">${activePat.cpf}</span> • ${activePat.idade} anos • ${activePat.convenio}</span>
            </div>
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
              <div class="field"><label>Queixa principal</label><textarea class="textarea" rows="2">${activePat.queixa}</textarea></div>
              <div class="field"><label>Objetivo terapêutico</label><textarea class="textarea" rows="2">${activePat.objetivo}</textarea></div>
            </div>

            <div>
              <div style="font-size:13px;font-weight:700;margin-bottom:6px">Mapa de dor por região anatômica</div>
              <div class="pain-regions">
                ${ALL_PAIN_REGIONS.map((reg) => `<button type="button" class="chip ${activePat.regioesDor.includes(reg) ? 'active' : ''}" data-toggle-region="${reg}">${reg}</button>`).join('')}
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field"><label>Goniometria / ADM registrada</label><input class="input num" value="${activePat.admInicial}" /></div>
              <div class="field"><label>Diagnóstico fisioterapêutico</label><input class="input" value="${activePat.diagnostico}" /></div>
            </div>

            <div style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn" data-open-print="declaracao">Emitir declaração</button>
              <button type="button" class="btn btn-primary" data-toast="Avaliação inicial de ${activePat.nome} salva com sucesso.">Salvar avaliação</button>
            </div>
          ` : `
            <div class="card-low card-body" style="display:flex;align-items:center;gap:12px">
              ${ICONS.lock}
              <div style="font-size:13.5px">
                <strong>Dados clínicos protegidos por RBAC (LGPD Art. 11).</strong>
                <div style="color:var(--text-muted);font-size:12.5px;margin-top:2px">O perfil Recepção visualiza apenas dados cadastrais, convênio, pacotes e horários fixos.</div>
              </div>
            </div>
            <div class="form-grid-2">
              <div class="card-low card-body">
                <div style="font-size:12.5px;color:var(--text-muted)">Pacote de Fisioterapia</div>
                <div style="font-weight:700;margin-top:4px">${activePat.pacoteFisio ? `${activePat.pacoteFisio.nome} (${activePat.pacoteFisio.usadas}/${activePat.pacoteFisio.total})` : 'Sem pacote ativo'}</div>
              </div>
              <div class="card-low card-body">
                <div style="font-size:12.5px;color:var(--text-muted)">Plano de Pilates</div>
                <div style="font-weight:700;margin-top:4px">${activePat.planoPilates ? `${activePat.planoPilates.nome} • ${activePat.planoPilates.fixo}` : 'Sem plano ativo'}</div>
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
      <polyline fill="none" stroke="var(--secondary)" stroke-width="2.2" points="${polyline}" />
      ${pts.map((p) => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.8" fill="var(--primary)" />
        <text x="${p.x.toFixed(1)}" y="${(p.y - 7).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" font-family="Atkinson Hyperlegible Next" fill="var(--text)">${p.eva}/10</text>
        <text x="${p.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" font-size="9.5" font-family="Atkinson Hyperlegible Next" fill="var(--text-muted)">${p.data}</text>
      `).join('')}
    </svg>
  `;
}

function renderClinical() {
  if (!canAccessClinical()) {
    return `
      <div class="card rbac-blocked">
        <div class="badge badge-error mono">HTTP 403 • ACESSO RESTRITO</div>
        <h1 class="page-title" style="font-size:24px">Prontuário protegido por sigilo clínico</h1>
        <p style="margin:0;color:var(--text-muted);font-size:14px">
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
      <aside style="display:flex;flex-direction:column;gap:16px">
        <div class="alert-banner">
          ${ICONS.alert}
          <div><strong>Restrições e alergias:</strong> ${pat.alergias}</div>
        </div>

        <section class="card card-body" style="display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <h2 class="section-title" style="font-size:15.5px">Evolução da dor (EVA)</h2>
            <span class="badge badge-pilates num">ADM ${pat.evaHistory.at(-1)?.adm || 120}°</span>
          </div>
          ${buildEvaSvg(pat.evaHistory)}
          <div style="font-size:12.5px;color:var(--text-muted)"><strong>Objetivo:</strong> ${pat.objetivo}</div>
        </section>

        <section style="display:flex;flex-direction:column;gap:8px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <h2 class="section-title" style="font-size:15.5px">Histórico de evoluções</h2>
            <span class="badge badge-neutral num">${pat.evolucoes.length}</span>
          </div>
          ${pat.evolucoes.length === 0 ? `<div class="card card-body" style="font-size:13px;color:var(--text-muted)">Nenhuma evolução assinada ainda.</div>` : pat.evolucoes.map((ev, i) => `
            <details class="history-card" ${i === 0 ? 'open' : ''}>
              <summary>
                <div>
                  <div class="num" style="font-weight:700">${ev.data}</div>
                  <div style="color:var(--text-muted)">${ev.profissional} • ${ev.crefito}</div>
                </div>
                <span class="badge badge-success">Assinada</span>
              </summary>
              <div class="history-card-body">
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <span class="badge badge-neutral num">EVA ${ev.evaPre} → ${ev.evaPos}</span>
                  ${ev.procedimentos.map((pr) => `<span class="badge badge-fisio">${pr}</span>`).join('')}
                </div>
                <div><strong>S:</strong> ${ev.subjetivo}</div>
                <div><strong>O:</strong> ${ev.objetivo}</div>
                <div><strong>A:</strong> ${ev.avaliacao}</div>
                <div><strong>P:</strong> ${ev.plano}</div>
                <div class="mono" style="font-size:11px;color:var(--text-muted)">Integridade: ${ev.hash}</div>
                ${ev.adendos.map((ad) => `
                  <div class="addendum-box">
                    <div class="num" style="font-size:11px;font-weight:700">ADENDO • ${ad.data} • ${ad.autor}</div>
                    <div style="margin-top:3px">${ad.texto}</div>
                  </div>
                `).join('')}
                <button type="button" class="btn btn-sm" data-add-addendum="${ev.id}" style="align-self:flex-start">Adicionar adendo</button>
              </div>
            </details>
          `).join('')}
        </section>
      </aside>

      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="section-title">Registro da sessão atual • 10/12/2026</h2>
            <span style="font-size:12.5px;color:var(--text-muted)">${isLocked ? 'Evolução assinada e travada contra edição (somente adendos)' : 'Rascunho aberto — salve ou assine com PIN ao concluir'}</span>
          </div>
          <div class="segmented" role="group" aria-label="Modo de registro clínico">
            <button type="button" class="${state.ehrMode === 'soap' ? 'active' : ''}" data-ehr-mode="soap">Evolução SOAP (Fisio)</button>
            <button type="button" class="${state.ehrMode === 'pilates' ? 'active' : ''}" data-ehr-mode="pilates">Registro Pilates</button>
          </div>
        </div>

        <div class="card-body" style="display:flex;flex-direction:column;gap:16px">
          <div class="form-grid-2">
            <div>
              <div style="font-size:13px;font-weight:700;margin-bottom:6px">EVA Pré-sessão: <span class="num">${ehrDraft.evaPre}/10</span></div>
              <div class="eva-scale">
                ${Array.from({ length: 11 }, (_, n) => `<button type="button" class="eva-btn ${ehrDraft.evaPre === n ? 'active' : ''}" data-eva-pre="${n}" ${isLocked ? 'disabled' : ''}>${n}</button>`).join('')}
              </div>
            </div>
            <div>
              <div style="font-size:13px;font-weight:700;margin-bottom:6px">EVA Pós-sessão: <span class="num">${ehrDraft.evaPos}/10</span></div>
              <div class="eva-scale">
                ${Array.from({ length: 11 }, (_, n) => `<button type="button" class="eva-btn ${ehrDraft.evaPos === n ? 'active' : ''}" data-eva-pos="${n}" ${isLocked ? 'disabled' : ''}>${n}</button>`).join('')}
              </div>
            </div>
          </div>

          <div>
            <div style="font-size:13px;font-weight:700;margin-bottom:6px">Procedimentos e recursos aplicados (1 clique)</div>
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
            <textarea id="homeGuide" class="textarea" style="min-height:60px" ${isLocked ? 'disabled' : ''}>${ehrDraft.orientacoes}</textarea>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:10px;border-top:1px solid var(--border)">
            <div style="font-size:13px;color:var(--text-muted)">Responsável: <strong>Dra. Camila Nogueira</strong> • <span class="num">CREFITO-3/184920-F</span></div>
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
        <p class="page-subtitle">Conciliação Pix Asaas com QR Code real, saldo de sessões/reposições e fechamento por modalidade</p>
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
          <button type="button" class="btn btn-sm" data-toast="Relatório CSV (UTF-8 BOM / Excel PT-BR) exportado.">${ICONS.download} Exportar CSV Excel</button>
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
                  <td style="font-weight:700">${pay.paciente}</td>
                  <td>${pay.descricao}</td>
                  <td><span class="badge ${pay.modalidade === 'Pilates' ? 'badge-pilates' : 'badge-fisio'}">${pay.modalidade}</span></td>
                  <td class="num">${pay.vencimento}</td>
                  <td class="num" style="font-weight:700">${formatBRL(pay.valor)}</td>
                  <td><span class="badge badge-pill ${statusBadgeClass(pay.status)}"><span class="dot"></span>${pay.status}</span></td>
                  <td>
                    <button type="button" class="btn btn-sm ${pay.status === 'Pendente' ? 'btn-primary' : ''}" data-open-pix="${pay.id}">${pay.status === 'Pendente' ? 'Cobrar Pix' : 'Ver recibo'}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    ` : ''}

    ${state.financeTab === 'pacotes' ? `
      <div class="kpi-grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
        ${state.patients.map((p) => `
          <article class="card card-body" style="display:flex;flex-direction:column;gap:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <div style="display:flex;align-items:center;gap:8px">${avatarHtml(p, 'sm')}<strong>${p.nome}</strong></div>
              <span class="badge ${p.modalidade === 'Pilates' ? 'badge-pilates' : 'badge-fisio'}">${p.modalidade}</span>
            </div>
            ${p.pacoteFisio ? `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px">
                  <span>${p.pacoteFisio.nome}</span>
                  <span class="num" style="font-weight:700">${p.pacoteFisio.usadas}/${p.pacoteFisio.total} sessões</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${(p.pacoteFisio.usadas / p.pacoteFisio.total) * 100}%"></div></div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px">Validade: <span class="num">${p.pacoteFisio.validade}</span></div>
              </div>
            ` : ''}
            ${p.planoPilates ? `
              <div class="card-low" style="padding:10px;border-radius:var(--radius)">
                <div style="display:flex;justify-content:space-between;font-size:12.5px;align-items:center">
                  <strong>${p.planoPilates.nome}</strong>
                  <span class="badge badge-pilates num">${p.planoPilates.creditosReposicao} reposição</span>
                </div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:3px">Horário fixo: ${p.planoPilates.fixo} • Validade crédito: <span class="num">${p.planoPilates.expiraReposicao}</span></div>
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
                    <div style="font-weight:700">${pr.nome}</div>
                    <div class="num" style="font-size:12px;color:var(--text-muted)">${pr.crefito}</div>
                  </td>
                  <td>${pr.repasseFisio}</td>
                  <td class="num">${pr.sessoesFisioMes} sessões (${formatBRL(pr.valorRepasseFisio)})</td>
                  <td>${pr.repassePilates}</td>
                  <td class="num">${pr.alunosPilatesMes} presenças (${formatBRL(pr.valorRepassePilates)})</td>
                  <td class="num" style="font-weight:800">${formatBRL(pr.valorRepasseFisio + pr.valorRepassePilates)}</td>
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
   View 6 — Patient / Student Mobile Portal PWA (with In-Phone Bottom Sheets)
   ========================================================================== */

function renderPortal() {
  const pat = state.patients[0]; // Mariana (Híbrida: Fisio + Pilates)
  const pay = state.payments[0];

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Portal do paciente e aluno (PWA)</h1>
        <p class="page-subtitle">Os modais de Pix e desmarcação abrem como bottom sheet dentro da própria moldura do celular</p>
      </div>
      <span class="badge badge-pilates num">Viewport 390×844</span>
    </div>

    <div class="portal-stage">
      <aside class="card card-body" style="display:flex;flex-direction:column;gap:12px">
        <h2 class="section-title">Regras de segurança no portal</h2>
        <ul style="margin:0;padding-left:18px;font-size:13.5px;color:var(--text-muted);display:flex;flex-direction:column;gap:8px">
          <li>Login com telefone + OTP de 6 dígitos enviado via WhatsApp (validade 5 min).</li>
          <li>Exibe apenas agenda, saldo de pacote, Pix/recibos e orientações liberadas — <strong>nunca</strong> expõe notas internas do prontuário.</li>
          <li>Desmarcar aula de Pilates dentro do prazo libera a vaga na hora e permite escolher outro horário livre.</li>
        </ul>
      </aside>

      <div class="phone-frame" role="region" aria-label="Prévia mobile do Portal do Paciente">
        <div class="phone-header">
          <div>
            <div style="font-weight:800;font-size:16px">Olá, Mariana</div>
            <div style="font-size:12px;color:var(--text-muted)">FisioCore • Sessão autenticada OTP</div>
          </div>
          <span class="badge badge-pilates num">${pat.planoPilates.creditosReposicao} reposição</span>
        </div>

        <div class="phone-body">
          ${state.portalTab === 'horarios' ? `
            <div class="card card-body" style="display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="badge badge-fisio">Fisioterapia 1:1</span>
                <span class="num" style="font-size:12.5px;font-weight:700">Sex, 11 Dez • 09:00</span>
              </div>
              <div style="font-weight:700">Ortopedia — Dra. Camila Nogueira</div>
              <div style="font-size:12.5px;color:var(--text-muted)">Box 1 • Pacote <span class="num">${pat.pacoteFisio.usadas}/${pat.pacoteFisio.total}</span></div>
              <button type="button" class="btn btn-primary btn-sm" data-toast="Presença confirmada na sessão de sexta às 09:00.">Confirmar presença</button>
            </div>

            <div class="card card-body" style="display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="badge badge-pilates">Pilates Fixo</span>
                <span class="num" style="font-size:12.5px;font-weight:700">Qui, 10 Dez • 18:00</span>
              </div>
              <div style="font-weight:700">Turma Pilates — Dra. Beatriz</div>
              <div style="font-size:12.5px;color:var(--text-muted)">Estúdio Pilates • Desmarcação sem perda até 12h antes</div>
              <div style="display:flex;gap:6px">
                <button type="button" class="btn btn-sm btn-secondary" style="flex:1" data-toast="Presença na turma de Pilates confirmada.">Confirmar</button>
                <button type="button" class="btn btn-sm" style="flex:1" id="portalCancelBtn">Desmarcar</button>
              </div>
            </div>

            <div class="card-low card-body" style="display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong style="font-size:13.5px">Agendar reposição de Pilates</strong>
                <span class="badge badge-success num">${pat.planoPilates.creditosReposicao} disponível</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted)">Horários reais com aparelho livre no estúdio:</div>
              ${state.portalMakeupSlots.map((slot) => `
                <div class="card" style="padding:10px;display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <div>
                    <div class="num" style="font-size:13px;font-weight:700">${slot.data} • ${slot.hora}</div>
                    <div style="font-size:12px;color:var(--text-muted)">${slot.instrutora} • ${plural(slot.vagasLivres, 'vaga livre', 'vagas livres')}</div>
                  </div>
                  <button type="button" class="btn btn-sm btn-secondary" data-book-makeup="${slot.id}" ${pat.planoPilates.creditosReposicao <= 0 || slot.vagasLivres <= 0 ? 'disabled' : ''}>Agendar</button>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${state.portalTab === 'pacote' ? `
            <div class="card card-body" style="display:flex;flex-direction:column;gap:10px">
              <div style="font-weight:700;font-size:13.5px">Saldo de sessões — Fisioterapia</div>
              <div style="display:flex;justify-content:space-between;font-size:12.5px">
                <span>${pat.pacoteFisio.nome}</span>
                <span class="num">${pat.pacoteFisio.usadas}/${pat.pacoteFisio.total}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${(pat.pacoteFisio.usadas / pat.pacoteFisio.total) * 100}%"></div></div>
              <div style="font-size:12px;color:var(--text-muted)">Restam <span class="num">${pat.pacoteFisio.total - pat.pacoteFisio.usadas}</span> sessões • Válido até <span class="num">${pat.pacoteFisio.validade}</span></div>
            </div>

            <div class="card card-body" style="display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span style="font-weight:700;font-size:13.5px">${pay.descricao}</span>
                <span class="badge ${statusBadgeClass(pay.status)}">${pay.status}</span>
              </div>
              <div class="num" style="font-size:22px;font-weight:800">${formatBRL(pay.valor)}</div>
              <button type="button" class="btn btn-primary btn-sm" id="portalPixBtn">${pay.status === 'Pendente' ? 'Pagar com Pix Copia e Cola' : 'Ver recibo oficial'}</button>
            </div>
          ` : ''}

          ${state.portalTab === 'orientacoes' ? `
            <div class="card card-body" style="display:flex;flex-direction:column;gap:10px">
              <div style="font-weight:700;font-size:13.5px">Exercícios prescritos para casa</div>
              <div style="font-size:12px;color:var(--text-muted)">Liberado por Dra. Camila Nogueira • CREFITO-3/184920-F</div>
              <ol style="margin:0;padding-left:18px;font-size:13px;display:flex;flex-direction:column;gap:8px">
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

        <!-- Bottom-Sheet Host inside Phone Frame -->
        <div class="ovhost" data-ovhost></div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Main Render & Event Binding
   ========================================================================== */

function bindCommonActions(root) {
  root.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => { state.view = el.dataset.go; closeOverlay(); render(); });
  });
  root.querySelectorAll('[data-open-session]').forEach((el) => {
    el.addEventListener('click', () => openSessionDrawer(el.dataset.openSession));
  });
  root.querySelectorAll('[data-open-makeup]').forEach((el) => {
    el.addEventListener('click', () => openMakeupModal(el.dataset.openMakeup));
  });
  root.querySelectorAll('[data-open-pix]').forEach((el) => {
    el.addEventListener('click', () => openPixModal(el.dataset.openPix));
  });
  root.querySelectorAll('[data-open-print]').forEach((el) => {
    el.addEventListener('click', () => openPrintModal(el.dataset.openPrint));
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

  // Dashboard
  main.querySelectorAll('[data-cycle-session]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = state.sessions.find((x) => x.id === btn.dataset.cycleSession);
      s.status = CHECKIN_CYCLE[(CHECKIN_CYCLE.indexOf(s.status) + 1) % CHECKIN_CYCLE.length];
      showToast(`${s.titulo} atualizado para "${s.status}".`);
      renderMain();
    });
  });
  main.querySelector('#quickNewSessionBtn')?.addEventListener('click', () => openNewBookingModal(TODAY));

  // Agenda controls
  main.querySelector('#newBookingBtn')?.addEventListener('click', () => openNewBookingModal(state.agendaDate));
  main.querySelector('#agPrevBtn')?.addEventListener('click', () => {
    const step = state.agendaRange === 'dia' ? (dow(state.agendaDate) === 1 ? -2 : -1) : -7;
    state.agendaDate = addDays(state.agendaDate, step);
    renderMain();
  });
  main.querySelector('#agNextBtn')?.addEventListener('click', () => {
    const step = state.agendaRange === 'dia' ? (dow(state.agendaDate) === 6 ? 2 : 1) : 7;
    state.agendaDate = addDays(state.agendaDate, step);
    renderMain();
  });
  main.querySelector('#agTodayBtn')?.addEventListener('click', () => { state.agendaDate = TODAY; renderMain(); });
  main.querySelector('#agDateInput')?.addEventListener('change', (e) => { if (e.target.value) { state.agendaDate = e.target.value; renderMain(); } });
  main.querySelectorAll('[data-agenda-filter]').forEach((b) => {
    b.addEventListener('click', () => { state.agendaFilter = b.dataset.agendaFilter; renderMain(); });
  });
  main.querySelectorAll('[data-agenda-range]').forEach((b) => {
    b.addEventListener('click', () => { state.agendaRange = b.dataset.agendaRange; renderMain(); });
  });
  main.querySelectorAll('[data-agenda-mine]').forEach((b) => {
    b.addEventListener('click', () => { state.agendaMine = b.dataset.agendaMine === '1'; renderMain(); });
  });
  main.querySelectorAll('[data-goday]').forEach((b) => {
    b.addEventListener('click', () => { state.agendaDate = b.dataset.goday; state.agendaRange = 'dia'; renderMain(); });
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
    ehrDraft.subjetivo = main.querySelector('#soapS')?.value ?? ehrDraft.subjetivo;
    ehrDraft.objetivo = main.querySelector('#soapO')?.value ?? ehrDraft.objetivo;
    ehrDraft.avaliacao = main.querySelector('#soapA')?.value ?? ehrDraft.avaliacao;
    ehrDraft.plano = main.querySelector('#soapP')?.value ?? ehrDraft.plano;
    openSignModal(() => {
      const pat = getSelectedPatient();
      ehrDraft.signedCurrent = true;
      pat.evolucoes.unshift({
        id: Date.now(),
        data: '10/12/2026 10:20',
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
      showToast('Evolução assinada com PIN + CREFITO e travada contra edição.');
      renderMain();
    });
  });
  main.querySelectorAll('[data-add-addendum]').forEach((b) => {
    b.addEventListener('click', () => {
      const pat = getSelectedPatient();
      const ev = pat.evolucoes.find((x) => x.id === Number(b.dataset.addAddendum));
      if (!ev) return;
      openOverlay({
        title: 'Adicionar adendo à evolução',
        sub: `Registro original de ${ev.data} permanece intacto`,
        body: `<form id="fAdendo" data-submit="salvar"><div class="field"><label for="adTxt">Texto do adendo</label><textarea id="adTxt" name="texto" class="textarea" required autofocus placeholder="Descreva a observação complementar ou retificação..."></textarea></div></form>`,
        foot: `<button type="button" class="btn" data-close>Cancelar</button><button type="button" class="btn btn-primary" data-action="salvar">${ICONS.check} Registrar adendo</button>`,
        actions: {
          salvar: () => {
            const txt = String(new FormData(document.getElementById('fAdendo')).get('texto') || '').trim();
            if (!txt) { showToast('Digite o texto do adendo.'); return; }
            ev.adendos.push({ data: '10/12/2026 15:25', autor: 'Dra. Camila Nogueira • CREFITO-3/184920-F', texto: txt });
            closeOverlay();
            renderMain();
            showToast('Adendo registrado (evolução original preservada).');
          }
        }
      });
    });
  });

  // Finance tabs
  main.querySelectorAll('[data-fin-tab]').forEach((b) => {
    b.addEventListener('click', () => { state.financeTab = b.dataset.finTab; renderMain(); });
  });

  // Portal tabs & bottom sheets inside phone frame
  main.querySelectorAll('[data-portal-tab]').forEach((b) => {
    b.addEventListener('click', () => { state.portalTab = b.dataset.portalTab; closeOverlay(); renderMain(); });
  });
  main.querySelector('#portalCancelBtn')?.addEventListener('click', () => {
    openCancelModal({ sessionId: 'w8', seatIndex: 0, patientId: 1, patientName: 'Mariana Costa Ribeiro', fromPortal: true });
  });
  main.querySelector('#portalPixBtn')?.addEventListener('click', () => openPixModal('p1', { fromPortal: true }));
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
initOverlay();

document.querySelectorAll('.role-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    state.role = pill.dataset.role;
    closeOverlay();
    render();
    showToast(`Perfil ativo: ${pill.textContent}`);
  });
});

$('#themeToggleBtn').addEventListener('click', () => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = state.theme;
  $('#themeIcon').outerHTML = (state.theme === 'dark' ? ICONS.sun : ICONS.moon).replace('class="icon"', 'class="icon" id="themeIcon"');
});

$('#openSearchBtn').addEventListener('click', openSearchModal);

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearchModal();
  }
});

render();
