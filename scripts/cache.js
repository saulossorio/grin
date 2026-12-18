// Grin: Limpar cache. Apaga tudo o que a ferramenta guardou neste navegador e recarrega com um endereço novo (?r=...),
// que o navegador não tem guardado: a cópia da página (Cache Storage e service workers) e os dados da ferramenta,
// inclusive os salvos.
// Várias ferramentas podem dividir o mesmo endereço de origem (por exemplo, um usuário do GitHub Pages), e com ele o
// mesmo localStorage. Por isso a ferramenta declara o que é dela, e só isso sai:
//   <meta name="grin-storage" content="chave-exata prefixo.* idb:nome-do-banco">
// Chave exata, prefixo terminado em * (localStorage e sessionStorage) ou banco IndexedDB com idb:. As preferências do
// Grin (tema, contraste, densidade, fonte, barra lateral) valem para todas as ferramentas da origem e ficam.
// Antes de apagar, o evento 'grin:clear-cache-check' pede à ferramenta o que há de salvo: ela acrescenta textos em
// e.detail.saved (por exemplo, '3 empresas'). Com algum texto, um diálogo pede confirmação. Depois, o evento
// 'grin:clear-cache' avisa a ferramenta, que pode apagar o que a declaração não cobre.
// Markup: um botão com [data-clear-cache], na seção Sobre da página de Ajuda. Depois de recarregar, o ?r= sai do endereço e um toast confirma.
import { toast } from '../components/toast/toast.js';
import { closeDialog } from '../components/dialog/dialog.js';
import { paintIcons } from './utils.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const joinPt = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1]);

// o que a ferramenta declarou como dela
export function toolStorage() {
  const m = document.querySelector('meta[name="grin-storage"]');
  const items = (m?.content || '').split(/\s+/).filter(Boolean);
  return { keys: items.filter((x) => !x.startsWith('idb:') && !x.endsWith('*')), prefixes: items.filter((x) => x.endsWith('*')).map((x) => x.slice(0, -1)), dbs: items.filter((x) => x.startsWith('idb:')).map((x) => x.slice(4)) };
}

function eraseToolData() {
  const { keys, prefixes, dbs } = toolStorage();
  for (const st of [window.localStorage, window.sessionStorage]) {
    try {
      const all = []; for (let i = 0; i < st.length; i++) all.push(st.key(i));
      for (const k of all) if (keys.includes(k) || prefixes.some((p) => k.startsWith(p))) st.removeItem(k);
    } catch (e) { /* sem acesso ao armazenamento */ }
  }
  return Promise.all(dbs.map((n) => new Promise((ok) => { try { const r = indexedDB.deleteDatabase(n); r.onsuccess = r.onerror = r.onblocked = () => ok(); } catch (e) { ok(); } })));
}

// diálogo do Grin: o título e o botão destrutivo dizem o que sai; o foco começa em Cancelar
function confirmErase(saved) {
  return new Promise((resolve) => {
    const dlg = document.createElement('dialog');
    dlg.className = 'dialog'; dlg.id = 'grin-clear-cache'; dlg.setAttribute('aria-labelledby', 'grin-clear-cache-title');
    dlg.innerHTML = `<div class="dialog-header"><h2 id="grin-clear-cache-title">Limpar cache e apagar os dados salvos?</h2><button type="button" class="btn icon ghost xs" aria-label="Fechar" data-close><i data-icon="x"></i></button></div>
      <div class="dialog-body"><p>Também são apagados os dados salvos neste navegador (${esc(joinPt(saved))}). A ação não pode ser desfeita.</p></div>
      <div class="dialog-footer"><button type="button" class="btn" data-close autofocus>Cancelar</button><button type="button" class="btn danger" data-grin-erase>Apagar tudo</button></div>`;
    let yes = false;
    dlg.addEventListener('click', (e) => { if (e.target.closest('[data-grin-erase]')) { yes = true; closeDialog(dlg); } });
    dlg.addEventListener('close', () => { dlg.remove(); resolve(yes); });
    document.body.appendChild(dlg);
    paintIcons(dlg);
    dlg.showModal();
  });
}

export function clearCache() { return (async () => {
  const check = { saved: [] };
  try { document.dispatchEvent(new CustomEvent('grin:clear-cache-check', { detail: check })); } catch (e) { /* ouvinte da ferramenta falhou: segue sem a lista */ }
  const saved = check.saved.filter(Boolean);
  if (saved.length && !(await confirmErase(saved))) return false;
  await eraseToolData();
  try { document.dispatchEvent(new CustomEvent('grin:clear-cache')); } catch (e) { /* ouvinte da ferramenta falhou: recarrega mesmo assim */ }
  try { if (window.caches) for (const k of await caches.keys()) await caches.delete(k); } catch (e) { /* sem Cache Storage */ }
  try { if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch (e) { /* sem service worker */ }
  const u = new URL(location.href); u.searchParams.set('r', Date.now().toString(36));
  location.replace(u.toString());
  return true;
})(); }

document.addEventListener('click', (e) => { if (e.target.closest?.('[data-clear-cache]')) { e.preventDefault(); clearCache(); } });

if (new URLSearchParams(location.search).has('r')) {
  const u = new URL(location.href); u.searchParams.delete('r');
  history.replaceState(null, '', u.pathname + u.search + u.hash);
  setTimeout(() => toast('Cache limpo.'), 300);
}
