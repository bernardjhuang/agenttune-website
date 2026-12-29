/* Guides work as plain HTML first. Preserve each source block until a reader
 * explicitly requests an adaptation. Test questions never acquire rule actions. */
(function () {
  "use strict";
  const button = (label, cls) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.textContent = label;
    return b;
  };
  const selector = document.querySelector("[data-guide-model]");
  const prompts = window.AT_PROMPTS;
  if (selector && prompts) {
    selector.append(new Option("Original wording", ""));
    prompts.models.filter(model => prompts.destinations(model.id).some(d => d.id === selector.dataset.guideTarget))
      .forEach(model => selector.append(new Option(model.name, model.id)));
    selector.value = "";
  }
  document.addEventListener("click", e => {
    if (e.target.closest('a[download][href$=".md"]')) window.atTrack?.("template_download");
  });
  // Name the place the rules went, so "No" sends the visitor to the right one.
  function recheck(block) {
    const dest = block.dataset.dest || "", app = block.dataset.app || "";
    const file = /SOUL\.md/.test(dest) || (!dest && /^Hermes/.test(app)) ? "SOUL.md"
      : /Soul\.md/.test(dest) || (!dest && block.dataset.editor === "muse") ? "Soul.md" : "";
    return "Reopen " + (file || (app ? "your " + app + " instructions" : "your instructions")) + " and check for conflicting rules.";
  }
  // Muse stays aware across chats, so compare before and after instead.
  function untried(block) {
    return /Muse/.test(block.dataset.app || "") || block.dataset.editor === "muse"
      ? "After saving, ask the same question again." : "After saving, try the question in a new chat.";
  }
  // Nothing can have changed yet at the moment of copying. The question waits until
  // the visitor has left the tab (to paste) and come back.
  const waiting = new Set();
  let away = false;
  function leave() { away = true; }
  function comeBack() {
    if (!away) return;
    away = false;
    waiting.forEach(askFeedback);
    waiting.clear();
  }
  document.addEventListener("visibilitychange", () => (document.visibilityState === "hidden" ? leave : comeBack)());
  window.addEventListener("blur", leave);
  window.addEventListener("focus", comeBack);
  function offerFeedback(block) {
    if (!block.closest("[data-guide-card]") || block.querySelector(".guide-feedback")) return;
    away = false;
    waiting.add(block);
    const card = block.closest("[data-guide-card]");
    const trial = [...document.querySelectorAll("[data-guide-trial]")].find(t => t.dataset.guideTrial === card.id) ||
      card.querySelector(".guide-try");
    if (trial) {
      if (!trial.id) trial.id = "try-" + card.id;
      trial.tabIndex = -1;
      const next = document.createElement("a");
      next.className = "trial-link";
      next.href = "#" + trial.id;
      next.textContent = "After saving, try this question ↓";
      next.addEventListener("click", event => {
        event.preventDefault();
        const example = trial.closest("details");
        if (example) example.open = true;
        trial.focus({preventScroll:true});
        trial.scrollIntoView({block:"center"});
      });
      if (!block.querySelector(".trial-link")) block.append(next);
    }
  }
  function askFeedback(block) {
    if (block.querySelector(".guide-feedback")) return;
    const feedback = document.createElement("span");
    feedback.className = "guide-feedback";
    feedback.setAttribute("role","group");
    feedback.setAttribute("aria-label","Did the reply change?");
    feedback.textContent = "Did the reply change?";
    for (const [label, event] of [["Yes","setup_useful"], ["No","setup_needs_work"], ["Not yet","setup_untried"]]) {
      const vote = button(label, "guide-edit");
      vote.addEventListener("click", () => {
        window.atTrack?.(event);
        feedback.setAttribute("role","status");
        feedback.removeAttribute("aria-label");
        feedback.textContent = event === "setup_needs_work" ? recheck(block) :
          event === "setup_untried" ? untried(block) : "Thanks for checking.";
      });
      feedback.append(vote);
    }
    block.append(feedback);
  }
  const headings = [...document.querySelectorAll("h2,h3,h4")];
  const labels = {rules:"Copy rules", question:"Copy question", restore:"Copy default", identity:"Copy identity", prompt:"Copy prompt", command:"Copy command"};
  const blocks = [...document.querySelectorAll(".guide-snippet")].map((block, index) => {
    const original = block.textContent.trim();
    const kind = block.dataset.guideKind || "rules";
    const title = headings.filter(h => h.compareDocumentPosition(block) & Node.DOCUMENT_POSITION_FOLLOWING).pop()?.textContent.trim() || "Example " + (index + 1);
    const content = document.createElement("span");
    content.className = "guide-snippet-content";
    const actions = document.createElement("span");
    actions.className = "guide-actions";
    const app = block.dataset.app || "";
    const label = app && (kind === "rules" || kind === "prompt" || kind === "identity") ? "Copy for " + app : labels[kind] || "Copy";
    const dest = block.dataset.dest || "";
    const limit = Number(block.dataset.limit) || 0;
    const limitNote = block.dataset.limitNote || "";
    const preceding = block.previousElementSibling;
    if (dest && preceding?.matches(".guide-snippet-dest")) preceding.classList.add("is-merged");
    let head = null, count = null;
    if (dest) {
      head = document.createElement("span");
      head.className = "guide-snippet-head";
      const where = document.createElement("span");
      where.className = "guide-snippet-where";
      where.textContent = "Paste into: " + dest;
      head.append(where);
    }
    if (limit || dest) {
      count = document.createElement("span");
      count.className = "guide-count";
      count.setAttribute("role", "status");
      count.setAttribute("aria-live", "polite");
    }
    const copy = button(label, "guide-snippet-copy");
    function copyLabel(value) {
      copy.textContent = value;
      copy.setAttribute("aria-label", value + " · " + title);
    }
    const status = document.createElement("span");
    status.className = "guide-copy-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    actions.append(copy);
    const file = block.nextElementSibling;
    if (file?.matches(".guide-file")) actions.append(file);
    else if (kind === "rules" && block.closest(".guide-role-picker")) {
      // Each role in a long picker can also be saved as a file.
      const save = document.createElement("a");
      save.className = "guide-file";
      save.textContent = "Save .md";
      save.href = "data:text/markdown;charset=utf-8," + encodeURIComponent(original + "\n");
      save.download = (block.closest("[data-guide-card]")?.id || "role") + ".md";
      actions.append(save);
    }
    block.replaceChildren(...[head, content, count, actions, status].filter(Boolean));
    let revision = 0, clearMessage;
    function render() {
      revision++;
      const adapted = kind === "rules" && block.hasAttribute("data-tuning-prompt") && selector?.value && prompts;
      const text = adapted ? prompts.snippet(original, selector.value, block.dataset.promptTarget || "anywhere") : original;
      content.textContent = text;
      copyLabel(label);
      if (count) {
        const n = text.length, fmt = x => x.toLocaleString("en-US");
        const over = limit && n > limit;
        count.classList.toggle("is-over", Boolean(over));
        count.textContent = limit
          ? fmt(n) + " / " + fmt(limit) + " characters" + (over ? " · over by " + fmt(n - limit) + ". Trim before pasting." : limitNote ? " · " + limitNote : "")
          : fmt(n) + " characters";
      }
      status.textContent = adapted ? "Adapted for " + prompts.modelFor(selector.value).name + " · " + text.length + " characters" : "";
    }
    function selectText() {
      const selection = window.getSelection(), range = document.createRange();
      range.selectNodeContents(content);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    copy.addEventListener("click", async () => {
      const version = revision;
      try {
        await navigator.clipboard.writeText(content.textContent);
      } catch {
        if (version !== revision) return;
        selectText();
        status.textContent = "Text selected. Use your device’s Copy command.";
        window.atTrack?.("copy_error");
        return;
      }
      if (kind === "question") window.atTrack?.("test_question_copy");
      else if (kind !== "restore") window.atTrack?.("guide_copy");
      if (version !== revision) return;
      clearTimeout(clearMessage);
      copyLabel("Copied ✓");
      if (kind === "rules") offerFeedback(block);
      status.textContent = "Copied to clipboard.";
      clearMessage = setTimeout(() => {
        if (version === revision) {
          copyLabel(label);
          status.textContent = "";
        }
      }, 2400);
    });
    const muse = block.dataset.editor === "muse";
    if (kind === "rules" && (muse || document.querySelector('script[src*="/template-gallery.js"]'))) {
      const href = muse ? "/tools/muse-soul-md-editor#from-guide" : "/tools/custom-instructions-generator#from-home";
      const edit = button(muse ? (file?.matches(".guide-file") ? "Edit →" : "Edit rules →") : "Customize →", "guide-edit");
      edit.addEventListener("click", () => {
        const text = content.textContent;
        try {
          sessionStorage.setItem(muse ? "at:muse-guide:v1" : "at:from-home:v1", JSON.stringify(muse ? {text} : {text,style:title}));
        } catch {
          selectText();
          status.textContent = "Copy the selected text, then paste it in the ";
          const link = document.createElement("a");
          link.href = href.split("#")[0];
          link.textContent = "editor";
          status.append(link, ".");
          return;
        }
        location.assign(href);
      });
      actions.append(edit);
    }
    render();
    return render;
  });
  if (selector) selector.addEventListener("change", () => {
    blocks.forEach(render => render());
    const generator = document.querySelector("[data-guide-generator]");
    if (generator) generator.href = "/tools/custom-instructions-generator#model=" + encodeURIComponent(selector.value || selector.dataset.guideModel) + "&target=" + encodeURIComponent(selector.dataset.guideTarget);
  });

  for (const group of document.querySelectorAll("[data-guide-choices]")) {
    const cards = [...group.querySelectorAll("[data-guide-card]")];
    // Only this picker's own test questions, so two pickers on one page stay independent.
    const trials = [...document.querySelectorAll("[data-guide-trial]")].filter(t => cards.some(c => c.id === t.dataset.guideTrial));
    const controls = document.createElement("div");
    controls.className = "guide-options";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", group.dataset.guideChoices || "Choose a reply style");
    function select(id) {
      cards.forEach((card, i) => {
        const active = card.id === id;
        controls.children[i].setAttribute("aria-pressed", String(active));
        card.hidden = !active;
      });
      trials.forEach(t => { t.hidden = t.dataset.guideTrial !== id; });
    }
    for (const card of cards) {
      const option = button(card.dataset.guideCard, "guide-choice");
      option.setAttribute("aria-controls", card.id);
      option.addEventListener("click", () => select(card.id));
      controls.append(option);
    }
    group.prepend(controls);
    group.classList.add("is-enhanced");
    function syncHash() {
      // An old anchor can sit inside a card, so open the card that holds it.
      const id = location.hash.slice(1), target = id && document.getElementById?.(id);
      const card = cards.find(c => c.id === id || (target && c.contains?.(target)));
      if (!card) return;
      select(card.id);
      // The card was hidden when the browser looked for it, so scroll once it shows.
      // A short picker stays in view with its buttons; in a long one, go to the card.
      (controls.offsetHeight > 160 ? card : group).scrollIntoView?.({block: "start"});
    }
    select(cards[0].id);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    document.addEventListener("click", event => {
      const anchor = event.target.closest('a[href^="#"]');
      if (anchor && cards.some(c => c.id === anchor.hash.slice(1))) select(anchor.hash.slice(1));
    }, true);
  }
  // Templates past the first three sit in closed disclosures. Open the one that holds a linked anchor.
  function openTarget() {
    const id = decodeURIComponent((location.hash || "").slice(1));
    const target = id ? document.getElementById(id) : null;
    for (let d = target?.closest("details"); d; d = d.parentElement?.closest("details")) d.open = true;
    if (target && target.closest("details")) target.scrollIntoView({block: "start"});
  }
  window.addEventListener("hashchange", openTarget);
  openTarget();
})();
/* Guides hub: app chips filter the cards on the page (they do not navigate). */
(function () {
  "use strict";
  const bar = document.querySelector("[data-guide-filter]");
  if (!bar) return;
  const cards = [...document.querySelectorAll(".guides-grid .hub-article-card")];
  const names = [["", "All"], ["chatgpt", "ChatGPT"], ["claude", "Claude"], ["gemini", "Gemini"], ["grok", "Grok"], ["muse", "Meta Muse"], ["coding", "Coding agents and open models"]];
  function apply(key) {
    for (const b of bar.children) b.setAttribute("aria-pressed", String(b.dataset.key === key));
    for (const card of cards) card.hidden = Boolean(key) && card.dataset.app !== key;
    // An app filter should show that app's cards at once, so the unfiltered rows step aside.
    for (const extra of document.querySelectorAll(".new-guides, .lab-hub")) extra.hidden = Boolean(key);
    for (const grid of document.querySelectorAll(".guides-grid")) {
      const label = grid.previousElementSibling;
      const any = [...grid.children].some(c => !c.hidden);
      grid.hidden = !any;
      if (label?.matches(".guides-section-label")) label.hidden = !any;
    }
  }
  for (const [key, name] of names) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.key = key;
    b.textContent = name;
    b.addEventListener("click", () => {
      apply(key);
      // On a short screen the chips can sit low, so bring the matching cards into view.
      const first = key && cards.find(card => !card.hidden);
      if (first && first.getBoundingClientRect().top > window.innerHeight - 160) bar.scrollIntoView({block: "start"});
    });
    bar.append(b);
  }
  apply("");
})();
