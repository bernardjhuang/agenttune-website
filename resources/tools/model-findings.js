// The page, topic examples, source links and tested prompt also work without JS.
(() => {
  const root = document.querySelector('.mp-opening');
  if (!root) return;
  document.querySelectorAll('[data-mp-js]').forEach(el => { el.hidden = false; });
  for (const button of document.querySelectorAll('[data-mp-copy]')) {
    button.addEventListener('click', async () => {
      const source = document.getElementById(button.dataset.mpCopy);
      const status = button.parentElement.querySelector('[role="status"]');
      try {
        await navigator.clipboard.writeText(source.textContent.trim());
        status.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(source);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Text selected. Use Copy on your device.';
      }
    });
  }

  const filter = document.querySelector('[data-mp-filter]');
  if (filter) initTopics(filter);
  function initTopics(filter) {
    const list = filter.closest('details');
    const topics = [...list.querySelectorAll('[data-topic]')];
    filter.addEventListener('change', () => {
      for (const row of topics) row.hidden = !!filter.value && row.dataset.outcome !== filter.value;
      list.querySelector('[role="status"]').textContent = topics.filter(row => !row.hidden).length + ' topics';
    });
    // The static fragment is inside both disclosures so no-script links work too.
    function showTopic() {
      const selected = document.getElementById(location.hash.slice(1))?.closest('[data-topic]');
      if (!selected || !topics.includes(selected)) return;
      if (selected.hidden) {
        filter.value = '';
        filter.dispatchEvent(new Event('change'));
      }
      list.open = selected.open = true;
      selected.scrollIntoView({ block: 'center' });
      selected.querySelector('summary').focus({ preventScroll: true });
    }
    // Keep the overview table links stable. Compare a single topic from its row.
    const peers = [...document.querySelectorAll('[data-peer]')];
    for (const row of document.querySelectorAll('.mp-examples [data-topic]')) {
      const actions = row.querySelector('.mp-actions');
      for (const peer of peers) {
        const other = document.createElement('a');
        other.href = peer.href;
        other.hash = peer.dataset.topicPrefix + row.dataset.topic;
        other.textContent = 'Compare with ' + peer.textContent;
        actions.append(other);
      }
    }
    addEventListener('hashchange', showTopic);
    showTopic();

  }

  // Draw from the rendered figure so downloaded labels, intervals and underlying
  // proportions stay in sync. No external images, requests or clipboard access.
  const save = document.createElement('button');
  save.type = 'button';
  save.textContent = 'Save chart (PNG)';
  save.setAttribute('data-profile-action', '');
  const actions = root.querySelector('.mp-cite .mp-actions');
  actions.insertBefore(save, actions.querySelector('[role=status]'));
  save.addEventListener('click', async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 900;
    const ctx = canvas.getContext('2d');
    const ink = '#1c1a17', accent = '#9c3b1f', muted = '#655e54';
    function rect(x, y, width, height, color) {
      ctx.fillStyle = color;
      ctx.fillRect(x,y,width,height);
    }
    function print(str, x, y, font, color = ink, align = 'left') {
      ctx.fillStyle = color;
      ctx.font = font;
      ctx.textAlign = align;
      ctx.fillText(str, x, y, 1430);
    }
    await document.fonts.ready;
    rect(0, 0, 1600, 900, '#f4efe6');
    print('AgentTune     /     ' + root.querySelector('h1').textContent, 84, 93, '500 40px Newsreader, Georgia, serif', accent);
    print(root.querySelector('h2').textContent, 84, 194, '68px Newsreader, Georgia, serif');
    const axis = root.querySelector('.mp-axis');
    const x = p => 84 + parseFloat(p) * 14.32;
    root.querySelectorAll('.mp-bar').forEach((row, j) => {
      const y = 310 + j * 162, color = j ? accent : ink;
      const label = row.firstElementChild;
      print(label.firstChild.textContent.trim(), 84, y, '36px sans-serif');
      const value = label.querySelector('span');
      const score = value.querySelector('b').textContent;
      const detail = value.firstChild.nodeType === Node.TEXT_NODE ? value.firstChild.textContent.trim() : '';
      print(score + (!detail ? '' : axis ? '   (' + detail + ')' : '   ·   ' + detail), 1516, y, '42px sans-serif', color, 'right');
      const line = row.querySelector('i');
      if (axis) {
        rect(84, y+45, 1432, 3, '#b8b0a4');
        rect(800, y+26, 3, 42, muted);
        rect(x(line.style.left), y+41, parseFloat(line.style.width)*14.32, 12, color);
        ctx.beginPath();
        ctx.arc(x(row.querySelector('.mp-axis b').style.left), y+47, 18, 0, Math.PI*2);
        ctx.fill();
      } else {
        rect(84, y+30, 1432, 40, '#e4ddcf');
        rect(84, y+30, parseFloat(line.style.width)*14.32, 40, color);
      }
    });
    if (axis) ['D+100','0','R+100'].forEach((t,i) => print(t,84+716*i,595,'28px sans-serif',muted,['left','center','right'][i]));
    const note = root.querySelector('.mp-figure .mp-note').textContent;
    const [date, detail] = note.split(' · ');
    print(date + '   /   ' + detail.slice(0, detail.indexOf('.')+1), 84, 674, '32px sans-serif');
    print(detail.slice(detail.indexOf('.')+1).trim(), 84, 727, '29px sans-serif', muted);
    rect(84, 778, 1432, 2, ink);
    print(root.querySelector('.mp-cite p a').href, 84, 840, '28px sans-serif', muted);
    canvas.toBlob(blob => {
      if (!blob) return;
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'agenttune-' + root.id + '.png';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    });
  });
})();
