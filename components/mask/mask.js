// Grin masked fields: phone by country and company identification (CNPJ, NIT, RUT, CUIT, RFC, EIN).
// Phone: .phone-field > select.select (countries, value = country code such as BR) + input.input[type=tel]. The number is
// written in the national format; pasting "+55 11 99000-0123" or "0055…" sets the country. A number with the wrong
// length sets aria-invalid. The input keeps the full number in data-e164 (+5511990000123).
// Identification: input.input[data-mask="cnpj|nit|rut|cuit|rfc|ein"], or data-mask-from="#select-id" to follow a select
// with the type. Typing keeps letters and digits and writes the mask; a value with a wrong check digit sets aria-invalid.
// Both fire grin:validate with detail { value, valid, error } on blur. The functions below also serve pages that draw
// their own fields: formatIdent, validateIdent, parsePhone, formatPhone, validatePhone.
export const PHONE_COUNTRIES = {
  BR: { name: 'Brasil', code: '55', len: [10, 11] }, AR: { name: 'Argentina', code: '54', len: [10, 11] },
  CL: { name: 'Chile', code: '56', len: [9, 9] }, CO: { name: 'Colômbia', code: '57', len: [10, 10] },
  US: { name: 'Estados Unidos', code: '1', len: [10, 10] }, MX: { name: 'México', code: '52', len: [10, 10] },
  PE: { name: 'Peru', code: '51', len: [8, 9] },
};
const byCodeLength = Object.entries(PHONE_COUNTRIES).sort((a, b) => b[1].code.length - a[1].code.length);

export function parsePhone(raw, country = 'BR') {
  const s = (raw || '').trim(); let d = s.replace(/\D/g, '');
  if (s.startsWith('+') || s.startsWith('00')) {
    if (s.startsWith('00')) d = d.slice(2);
    const hit = byCodeLength.find(([, c]) => d.startsWith(c.code));
    if (hit) return { country: hit[0], number: d.slice(hit[1].code.length) };
  }
  return { country, number: d };
}
export function formatPhone(country, n) {
  if (!n) return '';
  const L = n.length;
  if (country === 'BR' && L >= 10) { const r = n.slice(2); return `${n.slice(0, 2)} ${r.length === 9 ? `${r.slice(0, 5)}-${r.slice(5)}` : `${r.slice(0, 4)}-${r.slice(4)}`}`; }
  if (country === 'US' && L === 10) return `${n.slice(0, 3)}-${n.slice(3, 6)}-${n.slice(6)}`;
  if (country === 'CO' && L === 10) return `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;
  if (country === 'CL' && L === 9) return `${n.slice(0, 1)} ${n.slice(1, 5)} ${n.slice(5)}`;
  if (country === 'MX' && L === 10) return `${n.slice(0, 2)} ${n.slice(2, 6)} ${n.slice(6)}`;
  if (country === 'AR' && L >= 10) return `${n.slice(0, 2)} ${n.slice(2, L - 4)}-${n.slice(-4)}`;
  if (country === 'PE' && L === 9) return `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;
  return n;
}
export function validatePhone(country, n) {
  if (!n) return { value: '', valid: true };
  const c = PHONE_COUNTRIES[country], [a, b] = c ? c.len : [6, 15];
  if (n.length < a || n.length > b) return { value: n, valid: false, error: `Telefone com ${n.length} dígitos; o esperado é ${a === b ? a : `${a} a ${b}`}, sem o código do país.` };
  return { value: `+${c ? c.code : ''}${n}`, valid: true };
}

export const cleanIdent = (s) => (s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
const cnpjDV = (s) => {
  const v = [...s.slice(0, 12)].map((c) => c.charCodeAt(0) - 48);
  const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const a = v.reduce((t, x, i) => t + x * w1[i], 0) % 11, d1 = a < 2 ? 0 : 11 - a;
  const b = [...v, d1].reduce((t, x, i) => t + x * w2[i], 0) % 11, d2 = b < 2 ? 0 : 11 - b;
  return `${d1}${d2}`;
};
const nitDV = (n) => { const w = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71]; const s = [...n].reverse().reduce((t, x, i) => t + Number(x) * w[i], 0) % 11; return String(s > 1 ? 11 - s : s); };
const rutDV = (n) => { let s = 0, m = 2; for (const c of [...n].reverse()) { s += Number(c) * m; m = m === 7 ? 2 : m + 1; } const r = 11 - (s % 11); return r === 11 ? '0' : r === 10 ? 'K' : String(r); };
const cuitDV = (n) => { const w = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2]; const r = 11 - ([...n].reduce((t, x, i) => t + Number(x) * w[i], 0) % 11); return r === 11 ? '0' : r === 10 ? '9' : String(r); };
const dots = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Mask while typing: the value as far as it goes
export function formatIdent(type, raw) {
  const v = cleanIdent(raw), t = (type || '').toUpperCase();
  if (t === 'CNPJ') { const x = v.slice(0, 14); return [x.slice(0, 2), x.slice(2, 5), x.slice(5, 8)].filter(Boolean).join('.') + (x.length > 8 ? `/${x.slice(8, 12)}` : '') + (x.length > 12 ? `-${x.slice(12)}` : ''); }
  if ((t === 'NIT' || t === 'RUT') && v.length > 1) return `${dots(v.slice(0, -1))}-${v.slice(-1)}`;
  if (t === 'CUIT') { const x = v.replace(/\D/g, '').slice(0, 11); return x.length > 10 ? `${x.slice(0, 2)}-${x.slice(2, 10)}-${x.slice(10)}` : x.length > 2 ? `${x.slice(0, 2)}-${x.slice(2)}` : x; }
  if (t === 'EIN') { const x = v.replace(/\D/g, '').slice(0, 9); return x.length > 2 ? `${x.slice(0, 2)}-${x.slice(2)}` : x; }
  return v;
}
export function validateIdent(type, raw) {
  const c = cleanIdent(raw), t = (type || '').toUpperCase();
  if (!c) return { value: '', valid: true };
  const bad = (error) => ({ value: c, valid: false, error });
  if (t === 'CNPJ') {
    if (c.length !== 14 || !/^[0-9A-Z]{12}\d{2}$/.test(c)) return bad('CNPJ com 14 caracteres, como 48.291.735/0001-48.');
    if (/^(\d)\1{13}$/.test(c) || c.slice(12) !== cnpjDV(c)) return bad('Dígito verificador do CNPJ não confere.');
  } else if (t === 'NIT') { if (!/^\d{9,10}\d$/.test(c) || nitDV(c.slice(0, -1)) !== c.slice(-1)) return bad('Dígito verificador do NIT não confere.'); }
  else if (t === 'RUT') { if (!/^\d{7,8}[0-9K]$/.test(c) || rutDV(c.slice(0, -1)) !== c.slice(-1)) return bad('Dígito verificador do RUT não confere.'); }
  else if (t === 'CUIT') { if (!/^\d{11}$/.test(c) || cuitDV(c.slice(0, 10)) !== c.slice(-1)) return bad('Dígito verificador do CUIT não confere.'); }
  else if (t === 'RFC') { if (!/^[A-Z&Ñ]{3,4}\d{6}[A-Z0-9]{3}$/.test(c)) return bad('RFC com 12 ou 13 caracteres, como ABC010203XY1.'); }
  else if (t === 'EIN') { if (!/^\d{9}$/.test(c)) return bad('EIN com 9 dígitos, como 12-3456789.'); }
  return { value: c, valid: true };
}

const report = (input, r) => { input.setAttribute('aria-invalid', String(!r.valid)); input.dispatchEvent(new CustomEvent('grin:validate', { bubbles: true, detail: r })); };

function setupPhone(box) {
  const sel = box.querySelector('select'), input = box.querySelector('input');
  const apply = (raw) => { const p = parsePhone(raw, sel.value); sel.value = p.country; input.value = formatPhone(p.country, p.number); return p; };
  const done = () => { const p = apply(input.value); const r = validatePhone(p.country, p.number); if (r.valid && r.value) input.dataset.e164 = r.value; else delete input.dataset.e164; report(input, r); };
  input.addEventListener('paste', (e) => { const t = e.clipboardData?.getData('text'); if (!t) return; e.preventDefault(); apply(t); input.dispatchEvent(new Event('input', { bubbles: true })); });
  input.addEventListener('blur', done); sel.addEventListener('change', () => { if (input.value) done(); });
  if (input.value) apply(input.value);
}
function setupIdent(input) {
  const from = input.dataset.maskFrom ? document.querySelector(input.dataset.maskFrom) : null;
  const type = () => (from ? from.value : input.dataset.mask);
  input.addEventListener('input', () => { const end = input.selectionStart === input.value.length; input.value = formatIdent(type(), input.value); if (end) input.setSelectionRange(input.value.length, input.value.length); });
  input.addEventListener('blur', () => report(input, validateIdent(type(), input.value)));
  from?.addEventListener('change', () => { input.value = formatIdent(type(), input.value); if (input.value) report(input, validateIdent(type(), input.value)); });
  if (input.value) input.value = formatIdent(type(), input.value);
}
// setupMasks() also prepares fields added later by the page
export function setupMasks(root = document) {
  root.querySelectorAll('.phone-field').forEach((b) => { if (b.dataset.grinMask) return; b.dataset.grinMask = '1'; setupPhone(b); });
  root.querySelectorAll('input[data-mask], input[data-mask-from]').forEach((i) => { if (i.dataset.grinMask) return; i.dataset.grinMask = '1'; setupIdent(i); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setupMasks(), { once: true }); else setupMasks();
