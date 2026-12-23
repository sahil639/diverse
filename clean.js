/* Clean mode, used by brand-explorations.html: page.html?clean=<part> shows only the design, with no notes or controls.
   phone = the phone · art = the animation alone · tx = the transcript alone · bg = the background alone · cel = the celebration alone (&cel=gather, ripple, halftone or burst picks one) · all = every screen in a row */
(() => {
  const part = (location.search.match(/[?&]clean=(\w+)/) || [])[1]; if (!part) return;
  const root = document.documentElement, jump = location.hash.slice(1), cel = (location.search.match(/[?&]cel=(\w+)/) || [])[1] || 'dots', $ = s => document.querySelector(s);
  root.classList.add('clean', 'clean-' + part);
  try { Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: undefined }); } catch (e) { /* stays silent where it can */ }
  const css = document.createElement('style');
  css.textContent = `
  .clean,.clean body{height:100%;margin:0;overflow:hidden;background:none!important}
  .clean .panel,.clean .cap:not(.keep),.clean .side{display:none!important}
  .clean .app{display:block!important;max-width:none!important;height:100%!important;padding:0!important}
  .clean .app>.stagewrap,.clean .app>.stage:not(#stage){position:absolute!important;inset:0;height:auto!important;min-height:0!important;border-radius:0!important}
  .clean-art .zoom .artbox{width:min(72%,620px,120vh)!important}
  .clean-phone .stagewrap.screen{background:none!important;overflow:visible}
  .clean-phone .phone{box-shadow:0 0 0 10px #101311!important;border-radius:48px!important}
  .clean-phone .stagewrap .phone{transform:translate(-50%,-50%) scale(var(--cz))!important}
  .clean .wrap{max-width:none!important;padding:0!important;min-height:100vh!important;grid-template-columns:auto!important;gap:0!important}
  .clean-phone :is(.wrap,.fit){overflow:visible!important}.clean-phone .wrap{display:grid!important;place-content:center!important;height:100vh}.clean-phone .fit{margin:0!important}
  .clean .device{position:fixed!important;left:50%!important;top:50%!important;margin:0!important;transform-origin:center!important;transform:translate(-50%,-50%) scale(var(--cz))!important;box-shadow:none!important}
  .clean-cel .device,.clean-tx .device,.clean-bg .device{inset:0!important;width:100%!important;height:100%!important;padding:0!important;border-radius:0!important;transform:none!important;background:none!important}
  .clean-cel .screen,.clean-tx .screen,.clean-bg .screen{width:100%!important;height:100%!important;border-radius:0!important}
  .clean-tx :is(#sb,.cam,.view,.gd-top,.gd-foot,.gd-mini,.f-ch,.f-txl,.gd-grad),.clean-bg :is(#sb,.cam,.view,.gd-top,.gd-foot,.gd-mini,.gd-body){display:none!important}
  .clean-cel :is(#sb,.cam,.view,.gd-top,.gd-foot,.gd-mini,.gd-grad,.f-cel-h,.gd-body>:not(.f-cel):not(.yay)){display:none!important}.clean-cel,.clean-cel body{background:linear-gradient(180deg,#2F6D35 0%,#14291E 62%,#14291E 100%)!important}.clean-cel :is(#gd,.screen,.stage,main){background:none!important}
  .clean-cel .f-cel-em{position:fixed!important;left:50%!important;top:50%!important;width:300px!important;height:190px!important;max-height:none!important;margin:-95px 0 0 -150px!important;opacity:1!important;overflow:visible!important;transform:scale(1.45);text-align:center}.clean-cel .f-cel-em:not(.mo-dots){line-height:190px!important}
  .clean-tx .gd-body{position:absolute!important;inset:0;padding:0 9% 9%!important}
  .clean-tx .f-cap.lyr{margin:0}.clean-tx .ly-win{gap:30px;-webkit-mask:linear-gradient(transparent,#000 34%);mask:linear-gradient(transparent,#000 34%)}
  .clean-tx .ly p{font-size:clamp(24px,4.6vw,38px)!important;line-height:1.24!important;letter-spacing:-.03em}.clean-tx .ly small{font-size:15px;line-height:20px}`;
  document.head.appendChild(css);

  const fit = () => { const d = $('.device'), w = d ? 380 : 413, h = d ? 820 : 872; root.style.setProperty('--cz', Math.min(innerWidth / w, innerHeight / h).toFixed(4)); };
  addEventListener('resize', fit);
  addEventListener('load', () => {
    fit();
    if ($('#slotScreen') && part === 'phone') $('#view').click(); // the pre-call page: show it inside the screen
    if (!$('.device')) return;
    // the prototype: use the new motion, go to the moment, and start again when it moves on
    ['[data-mo=after]', `[data-cel=${cel}]`].forEach(s => $(s).click());
    const go = () => $(`[data-jump="${jump}"]`).click(); go();
    if (jump === 'g-yay') setInterval(go, part === 'cel' ? 5200 : 9000);
    if (jump === 'f-lyrics') setInterval(() => { if (!$('#fCall')) go(); }, 700);
  });
  // the presentation's keys keep working after a click inside a phone
  addEventListener('keydown', e => { if (!/INPUT|TEXTAREA/.test(e.target.tagName) && ['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'r', 'f'].includes(e.key) && !e.metaKey && !e.ctrlKey) parent.postMessage({ deckKey: e.key }, '*'); });
})();
