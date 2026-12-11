// Gerenciador unificado de Modais, Gavetas Laterais, Bottom Sheets no Portal e Pix QR Code SVG

let current = null;
let lastFocus = null;

function getHost(inPortal = false) {
  if (inPortal) return document.querySelector('[data-ovhost]') || document.getElementById('overlay');
  return document.getElementById('overlay');
}

const CLOSE_SVG = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

export function openOverlay({
  kind = 'modal',
  title = '',
  sub = '',
  body = '',
  foot = '',
  wide = false,
  inPortal = false,
  actions = {},
  onMount = null,
  label = ''
}) {
  if (current) teardown();
  lastFocus = document.activeElement;
  const el = getHost(inPortal);
  const head = title
    ? `<div class="modal-head"><div><h2 id="ov-title">${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button type="button" class="icon-btn" data-close aria-label="Fechar">${CLOSE_SVG}</button></div>`
    : `<button type="button" class="icon-btn dr-close" data-close aria-label="Fechar">${CLOSE_SVG}</button>`;

  el.innerHTML = `
    <div class="scrim" data-close></div>
    <div class="${kind}${wide ? ' wide' : ''}" role="dialog" aria-modal="true" ${title ? 'aria-labelledby="ov-title"' : ''} aria-label="${label || title}">
      ${head}
      <div class="ov-body">${body}</div>
      <div class="modal-foot" ${foot ? '' : 'hidden'}>${foot}</div>
    </div>
  `;
  el.classList.add('open');
  current = { actions, el };
  if (el.id === 'overlay') document.body.style.overflow = 'hidden';

  const focusable = el.querySelector('[autofocus], .ov-body input:not([type=hidden]):not([type=checkbox]), .ov-body select, .ov-body textarea, .ov-body button, .ov-body a[href]');
  (focusable || el.querySelector('[data-close]:not(.scrim)'))?.focus({ preventScroll: true });
  onMount?.(el);
  return el;
}

export function updateOverlay({ body = null, foot = null, actions = null, onMount = null } = {}) {
  if (!current) return;
  const box = current.el.querySelector('.modal, .drawer');
  if (!box) return;
  if (body != null) box.querySelector('.ov-body').innerHTML = body;
  if (foot != null) {
    const f = box.querySelector('.modal-foot');
    f.innerHTML = foot;
    f.hidden = !foot;
  }
  if (actions) current.actions = { ...current.actions, ...actions };
  onMount?.(current.el);
}

function teardown() {
  const el = current?.el || getHost();
  el.classList.remove('open');
  el.innerHTML = '';
  current = null;
  document.body.style.overflow = '';
}

export function closeOverlay() {
  if (!current) return;
  teardown();
  if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
}

export function initOverlay() {
  const inside = (ev) => current && current.el.contains(ev.target);

  document.addEventListener('click', (ev) => {
    if (!inside(ev)) return;
    if (ev.target.closest('[data-close]')) {
      if (!ev.target.closest('a[href]')) ev.preventDefault();
      closeOverlay();
      return;
    }
    const a = ev.target.closest('[data-action]');
    if (a && current.actions[a.dataset.action]) {
      ev.preventDefault();
      ev.stopPropagation();
      current.actions[a.dataset.action](a, ev);
    }
  }, true);

  document.addEventListener('submit', (ev) => {
    if (!inside(ev)) return;
    const f = ev.target.closest('form[data-submit]');
    ev.preventDefault();
    ev.stopPropagation();
    if (f && current.actions[f.dataset.submit]) current.actions[f.dataset.submit](f, ev);
  }, true);

  document.addEventListener('input', (ev) => {
    if (!inside(ev)) return;
    const a = ev.target.closest('[data-input]');
    if (a && current.actions[a.dataset.input]) {
      ev.stopPropagation();
      current.actions[a.dataset.input](a, ev);
    }
  }, true);

  document.addEventListener('change', (ev) => {
    if (!inside(ev)) return;
    const a = ev.target.closest('[data-change]');
    if (a && current.actions[a.dataset.change]) {
      ev.stopPropagation();
      current.actions[a.dataset.change](a, ev);
    }
  }, true);

  document.addEventListener('keydown', (ev) => {
    if (!current) return;
    if (ev.key === 'Escape') {
      closeOverlay();
      return;
    }
    if (ev.key === 'Tab') {
      const f = [...current.el.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
        .filter((x) => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { last.focus(); ev.preventDefault(); }
      else if (!ev.shiftKey && document.activeElement === last) { first.focus(); ev.preventDefault(); }
    }
  });
}

/* ============ Pix BR Code (EMV CRC16-CCITT) + QR Code SVG ============ */

const emvField = (id, value) => `${id}${String(value.length).padStart(2, '0')}${value}`;

function crc16(payload) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

const cleanPix = (s, max) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 ]/g, '').toUpperCase().slice(0, max);

export function buildPixPayload({ chave, nome, cidade, valor, txid }) {
  const gui = emvField('00', 'br.gov.bcb.pix') + emvField('01', chave);
  const body =
    emvField('00', '01') +
    emvField('26', gui) +
    emvField('52', '0000') +
    emvField('53', '986') +
    emvField('54', Number(valor).toFixed(2)) +
    emvField('58', 'BR') +
    emvField('59', cleanPix(nome, 25)) +
    emvField('60', cleanPix(cidade, 15)) +
    emvField('62', emvField('05', cleanPix(txid, 25).replace(/ /g, '') || '***')) +
    '6304';
  return body + crc16(body);
}

export function buildQrSvg(text, size = 196) {
  const lib = globalThis.qrcode;
  if (!lib) {
    return `<svg viewBox="0 0 10 10" width="${size}" height="${size}" role="img" aria-label="QR Code"><rect width="10" height="10" rx="1" fill="currentColor" opacity=".1"/></svg>`;
  }
  const qr = lib(0, 'M');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) d += `M${c + 2} ${r + 2}h1v1h-1z`;
    }
  }
  return `<svg viewBox="0 0 ${n + 4} ${n + 4}" width="${size}" height="${size}" role="img" aria-label="QR Code Pix" shape-rendering="crispEdges"><rect width="${n + 4}" height="${n + 4}" fill="#ffffff"/><path d="${d}" fill="#231917"/></svg>`;
}
