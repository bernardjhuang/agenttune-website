/* Library install tabs and the one Copy: tuning pages, role pages, /subagents/ and /output-styles/.
 * Every Copy on a page copies the same text (the JSON in #lb-copy-text), except a button that names a
 * file URL (data-lb-src), which copies that file. Without JavaScript every panel is visible and the
 * Download links still work. */
(() => {
'use strict';
const dataEl = document.getElementById('lb-copy-text');
const TEXT = dataEl ? JSON.parse(dataEl.textContent) : '';
const files = new Map();
document.querySelectorAll('[data-lb-copy][hidden]').forEach(button => { button.hidden = false; });
const track = name => window.atTrack && window.atTrack(name);

function fetchFile(url) {
  if (!files.has(url)) {
    files.set(url, fetch(url).then(r => { if (!r.ok) throw new Error('unavailable'); return r.text(); }).catch(err => { files.delete(url); throw err; }));
  }
  return files.get(url);
}

function statusFor(button) {
  const scope = button.closest('[data-lb-panel], .lb-hero, .lb-pod, .lb-row, .lb-item') || document;
  return scope.querySelector('[data-lb-status]');
}

async function copy(button) {
  const status = statusFor(button);
  const src = button.dataset.lbSrc;
  const say = message => { if (status) status.textContent = message; };
  const label = button.dataset.lbLabel || (button.dataset.lbLabel = button.textContent);
  try {
    const text = button.dataset.lbText != null ? button.dataset.lbText : src ? await fetchFile(src) : TEXT;
    await navigator.clipboard.writeText(text.trim());
    say(button.dataset.lbText != null ? 'Command copied. Run it in your project folder.' : src ? 'File copied. Save it at the path shown.' : 'Copied. Paste it where the path above says.');
    button.textContent = 'Copied';
    setTimeout(() => { button.textContent = label; }, 1600);
    track(src ? 'integration_copy' : 'tuning_copy');
  } catch {
    say('Copy is blocked here. Use the Download link instead.');
    track('copy_error');
  }
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-lb-copy]');
  if (button) { copy(button); return; }
  const download = event.target.closest('[data-lb-download], a[download]');
  if (download) track('tuning_download');
});
// Warm the file a Claude Code Copy needs before the click, so the clipboard write keeps its user gesture.
document.addEventListener('pointerover', event => {
  const button = event.target.closest && event.target.closest('[data-lb-src]');
  if (button) fetchFile(button.dataset.lbSrc).catch(() => {});
});
document.addEventListener('focusin', event => {
  const button = event.target.closest && event.target.closest('[data-lb-src]');
  if (button) fetchFile(button.dataset.lbSrc).catch(() => {});
});

// Tabs
const root = document.querySelector('[data-lb-install]');
if (root) {
  const tabs = Array.from(root.querySelectorAll('[data-lb-tab]'));
  const panels = Array.from(root.querySelectorAll('[data-lb-panel]'));
  const list = root.querySelector('[data-lb-tabs]');
  const select = (id, focus) => {
    tabs.forEach(tab => {
      const on = tab.dataset.lbTab === id;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.lbPanel !== id; });
  };
  if (list && tabs.length) {
    list.hidden = false;
    root.classList.add('is-tabbed');
    select(tabs[0].dataset.lbTab);
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab.dataset.lbTab));
      tab.addEventListener('keydown', event => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (step) { event.preventDefault(); select(tabs[(i + step + tabs.length) % tabs.length].dataset.lbTab, true); }
        if (event.key === 'Home') { event.preventDefault(); select(tabs[0].dataset.lbTab, true); }
        if (event.key === 'End') { event.preventDefault(); select(tabs[tabs.length - 1].dataset.lbTab, true); }
      });
    });
    // #install-claude-code opens that tab.
    const fromHash = () => {
      const m = /^#install-([\w-]+)$/.exec(location.hash);
      if (m && tabs.some(t => t.dataset.lbTab === m[1])) { select(m[1]); root.scrollIntoView(); }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
  }
}

// An anchor into a collapsed section opens it.
function reveal() {
  if (!location.hash || location.hash.length < 2) return;
  let target = null;
  try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
  for (let node = target; node; node = node.parentElement) if (node.tagName === 'DETAILS') node.open = true;
  if (target && target.tagName === 'DETAILS') target.scrollIntoView();
}
reveal();
window.addEventListener('hashchange', reveal);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const target = document.getElementById(link.getAttribute('href').slice(1));
  if (!target) return;
  for (let node = target; node; node = node.parentElement) if (node.tagName === 'DETAILS') node.open = true;
});

// Highlight the section in view on the 4-item anchor row.
const anchors = Array.from(document.querySelectorAll('.lb-anchors a'));
if (anchors.length && 'IntersectionObserver' in window) {
  const byId = new Map(anchors.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      anchors.forEach(a => a.removeAttribute('aria-current'));
      byId.get(entry.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-20% 0px -65% 0px' });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}
})();
