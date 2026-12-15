(() => {
  'use strict';
  const demo = document.querySelector('[data-cr-cases]');
  if (!demo) return;
  const observations = JSON.parse(demo.dataset.crCases);
  const get = id => demo.querySelector('#cr-' + id);
  const files = Array.from(demo.querySelectorAll('[data-cr-tag]'));
  let chosen = 2;
  function refresh() {
    const state = get('mode').value;
    const cwd = get('cwd').value;
    const sample = observations.find(c => c.state === state && c.cwd === cwd);
    if (!sample) return;
    files.forEach((btn,i) => {
      btn.setAttribute('aria-pressed',String(i === chosen));
      const flag = btn.querySelector('.cr-flag');
      flag.dataset.state = sample.values[i];
      flag.textContent = sample.values[i];
    });
    const current = files[chosen];
    const outcome = sample.values[chosen];
    let reason = current.dataset.crNote;
    if (state === 'untrusted') reason = 'The inspector returned an empty list of project instructions in this new folder. Review the contents before trusting any folder.';
    else if (outcome === 'Disabled') reason = 'Cursor compatibility was switched off. The path was still visible in the output with a disabled flag.';
    else if (outcome === 'Absent') reason = 'The terminal started at the root. The nested file comes into scope when the working directory is recipes/.';
    get('count').textContent = sample.count+' of 5 files listed and enabled';
    get('name').textContent = current.firstElementChild.textContent;
    get('state').textContent = outcome+' in all three runs';
    get('reason').textContent = reason;
    get('token').textContent = 'Test tag · '+current.dataset.crTag;
  }
  files.forEach((btn,i)=>btn.addEventListener('click',()=>{chosen=i;refresh();}));
  for(const id of ['mode','cwd'])get(id).addEventListener('change',refresh);
  refresh();
})();
