// Grin: Limpar cache. O GitHub Pages deixa o navegador guardar a página por alguns minutos, e o Safari às vezes segura mais.
// clearCache() apaga o que a página pode apagar (Cache Storage e service workers) e recarrega com um endereço novo (?r=...),
// que o navegador não tem guardado. Não toca nos dados salvos da ferramenta (localStorage e IndexedDB).
// Antes de recarregar, avisa a ferramenta com o evento 'grin:clear-cache' no document: quem tem dados de exemplo
// apaga ali o que foi feito com eles, e o exemplo volta como era. Os dados próprios da pessoa ficam.
// Markup: um .menu-item com [data-clear-cache] dentro do .help-menu. Depois de recarregar, o ?r= sai do endereço e um toast confirma.
import { toast } from '../components/toast/toast.js';

export function clearCache() { return (async () => {
  try { document.dispatchEvent(new CustomEvent('grin:clear-cache')); } catch (e) { /* ouvinte da ferramenta falhou: recarrega mesmo assim */ }
  try { if (window.caches) for (const k of await caches.keys()) await caches.delete(k); } catch (e) { /* sem Cache Storage */ }
  try { if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch (e) { /* sem service worker */ }
  const u = new URL(location.href); u.searchParams.set('r', Date.now().toString(36));
  location.replace(u.toString());
})(); }

document.addEventListener('click', (e) => { if (e.target.closest?.('[data-clear-cache]')) { e.preventDefault(); clearCache(); } });

if (new URLSearchParams(location.search).has('r')) {
  const u = new URL(location.href); u.searchParams.delete('r');
  history.replaceState(null, '', u.pathname + u.search + u.hash);
  setTimeout(() => toast('Cache limpo.'), 300);
}
