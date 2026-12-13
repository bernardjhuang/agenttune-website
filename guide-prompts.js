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
  function offerFeedback(block) {
    if (!block.closest("[data-guide-card]") || block.querySelector(".guide-feedback")) return;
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
      block.append(next);
    }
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
        feedback.textContent = event === "setup_needs_work" ? "Reopen Soul.md and check for conflicting rules." :
          event === "setup_untried" ? "After saving, try the question in a new chat." : "Thanks for checking.";
      });
      feedback.append(vote);
    }
    block.append(feedback);
  }
  const headings = [...document.querySelectorAll("h2,h3,h4")];
  const labels = {rules:"Copy rules", question:"Copy question", restore:"Copy example", identity:"Copy identity", prompt:"Copy prompt"};
  const blocks = [...document.querySelectorAll(".guide-snippet")].map((block, index) => {
    const original = block.textContent.trim();
    const kind = block.dataset.guideKind || "rules";
    const title = headings.filter(h => h.compareDocumentPosition(block) & Node.DOCUMENT_POSITION_FOLLOWING).pop()?.textContent.trim() || "Example " + (index + 1);
    const content = document.createElement("span");
    content.className = "guide-snippet-content";
    const actions = document.createElement("span");
    actions.className = "guide-actions";
    const label = labels[kind] || "Copy";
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
    block.replaceChildren(content, actions, status);
    let revision = 0, clearMessage;
    function render() {
      revision++;
      const adapted = kind === "rules" && block.hasAttribute("data-tuning-prompt") && selector?.value && prompts;
      const text = adapted ? prompts.snippet(original, selector.value, block.dataset.promptTarget || "anywhere") : original;
      content.textContent = text;
      copyLabel(label);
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
    const trials = [...document.querySelectorAll("[data-guide-trial]")];
    const controls = document.createElement("div");
    controls.className = "guide-options";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Choose a reply style");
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
      const card = cards.find(c => c.id === location.hash.slice(1));
      if (card) select(card.id);
    }
    select(cards[0].id);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    document.addEventListener("click", event => {
      const anchor = event.target.closest('a[href^="#"]');
      if (anchor && cards.some(c => c.id === anchor.hash.slice(1))) select(anchor.hash.slice(1));
    }, true);
  }
})();
