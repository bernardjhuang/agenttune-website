/* AgentTune consent-gated analytics loader.
 *
 * Google Analytics loads ONLY after the visitor accepts the banner — no GA
 * script, cookies, or pings before an explicit "Allow" (EU ePrivacy
 * friendly). The choice persists in localStorage; visitors can change it
 * any time via the "Analytics preferences" link on /privacy, which calls
 * window.atConsentReset().
 *
 * Every page includes this file INSTEAD of the raw gtag snippet. Page code
 * that calls gtag()/track() already guards on `typeof gtag === "function"`,
 * so analytics events silently no-op until consent is granted.
 */
(function () {
  var KEY = "at_consent"; // "granted" | "denied"
  var GA_ID = "G-5MYEW2MEE1";
  var DISABLE_KEY = "ga-disable-" + GA_ID;
  var allowed = false;
  var started = false;
  window[DISABLE_KEY] = true;

  window.atTrack = function (event) {
    if (!allowed || !["quiz_start", "quiz_complete", "quiz_share", "tuning_copy", "tuning_download", "generator_copy", "guide_copy", "home_copy", "test_question_copy", "template_download", "editor_open", "setup_untried", "integration_copy", "setup_select", "copy_error", "quiz_resume", "setup_useful", "setup_needs_work", "resource_search", "resource_empty", "task_search", "task_empty", "counter_edit", "cite_copy", "quick_jump_open"].includes(event)) return;
    window.gtag("event", event);
  };

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* private mode: session-only */ }
  }

  function loadGA() {
    allowed = true;
    window[DISABLE_KEY] = false;
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      if (allowed) window.dataLayer.push(arguments);
    };
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true, page_location: location.origin + location.pathname, page_referrer: "", send_page_view: true });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  function disableGA() {
    allowed = false;
    // Google's opt-out flag also stops events from an already-loaded tag.
    window[DISABLE_KEY] = true;
    const cookies = document.cookie.split(";").map(function (cookie) {
      return cookie.trim().split("=")[0];
    }).filter(function (name) { return /^_ga(?:_|$)|^_gid$|^_gat/.test(name); });
    const parts = window.location.hostname.split(".");
    const domains = [""];
    for (let i = 0; i < parts.length - 1; i++) {
      domains.push(parts.slice(i).join("."));
      domains.push("." + parts.slice(i).join("."));
    }
    cookies.forEach(function (name) {
      domains.forEach(function (domain) {
        document.cookie = name + "=; Max-Age=0; path=/" + (domain ? "; domain=" + domain : "");
      });
    });
  }

  // On a phone the bar sits at the bottom of the screen. It steps aside while a
  // copy button is down there, and comes back afterwards. This only moves the
  // bar: the choice, and what loads before it, stay the same.
  var stopDodging = function () {};

  function isCopyButton(button) {
    var names = [button.className, button.id, button.textContent].concat(Array.prototype.map.call(button.attributes || [], function (a) {
      return a.name.indexOf("data-") === 0 ? a.name : "";
    }));
    return /copy|copied/i.test(names.join(" "));
  }

  function dodgeCopyButtons(bar) {
    stopDodging();
    if (typeof IntersectionObserver !== "function" || !window.matchMedia || !window.matchMedia("(max-width: 480px)").matches) return;
    var observer, low = new Set();
    function update() {
      low.forEach(function (button) { if (!button.isConnected) low.delete(button); });
      bar.classList.toggle("is-away", low.size > 0);
    }
    function scan() {
      document.querySelectorAll("button, [data-profile-action]").forEach(function (button) {
        if (!bar.contains(button) && (button.hasAttribute("data-profile-action") || isCopyButton(button))) observer.observe(button);
      });
      update();
    }
    function watch() {
      if (observer) observer.disconnect();
      low.clear();
      // The watched area is only the bottom 130 px of the screen.
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) low.add(entry.target);
          else low.delete(entry.target);
        });
        update();
      }, { rootMargin: "-" + Math.max(0, window.innerHeight - 130) + "px 0px 0px 0px" });
      scan();
    }
    // Some pages add their copy buttons after the bar is already showing.
    var queued = false;
    var changes = typeof MutationObserver === "function" ? new MutationObserver(function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; if (bar.isConnected) scan(); });
    }) : null;
    watch();
    if (changes) changes.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", watch);
    stopDodging = function () {
      observer.disconnect();
      if (changes) changes.disconnect();
      window.removeEventListener("resize", watch);
      stopDodging = function () {};
    };
  }

  function removeBanner() {
    stopDodging();
    var el = document.getElementById("at-consent");
    if (el) el.remove();
  }

  function showBanner() {
    if (document.getElementById("at-consent")) return;

    if (!document.getElementById("at-consent-style")) {
      injectStyle();
    }

    var el = document.createElement("div");
    el.id = "at-consent";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Analytics consent");
    el.innerHTML =
      "<p>Allow Google Analytics to measure site use? " +
      '<a href="/privacy">Privacy</a></p>' +
      '<div class="at-consent-row">' +
      '<button type="button" class="at-allow">Allow analytics</button>' +
      '<button type="button" class="at-decline">Decline</button>' +
      "</div>";

    el.querySelector(".at-allow").addEventListener("click", function () {
      setChoice("granted");
      removeBanner();
      loadGA();
    });
    el.querySelector(".at-decline").addEventListener("click", function () {
      setChoice("denied");
      disableGA();
      removeBanner();
    });

    const slot = document.getElementById("lab-consent");
    if (slot) el.setAttribute("role", "region");
    (slot || document.body).appendChild(el);
    if (!slot) dodgeCopyButtons(el);
  }

  function injectStyle() {
    var style = document.createElement("style");
    style.id = "at-consent-style";
    style.textContent =
      "#at-consent{position:fixed;right:16px;bottom:16px;z-index:9999;max-width:320px;" +
      "background:var(--bg,#f6f3ef);color:var(--ink,#2a2a26);border:1px solid var(--border,#ddd6cb);" +
      "border-radius:2px;padding:14px 16px;" +
      "font-family:var(--font-sans,system-ui,sans-serif);font-size:14px;line-height:1.5}" +
      "#at-consent p{margin:0 0 12px}" +
      "#at-consent a{color:inherit;text-decoration:underline}" +
      "#at-consent .at-consent-row{display:flex;gap:10px}" +
      "#at-consent button{font:inherit;font-size:13px;min-height:44px;padding:7px 14px;border-radius:7px;cursor:pointer}" +
      "#at-consent .at-allow{background:var(--ink,#2a2a26);color:var(--bg,#f6f3ef);border:1px solid var(--ink,#2a2a26)}" +
      "#at-consent .at-decline{background:transparent;color:inherit;border:1px solid var(--border,#ddd6cb)}" +
      "@media (max-width:480px){#at-consent{left:0;right:0;bottom:0;max-width:none;border-radius:0;border-left:0;border-right:0;border-bottom:0;padding:8px 12px;font-size:13px;line-height:1.35;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-bottom:max(8px,env(safe-area-inset-bottom))}body:has(#at-consent){padding-bottom:72px}#at-consent p{margin:0;flex:1 1 125px}#at-consent .at-consent-row{flex:0 0 auto;gap:6px}#at-consent button{font-size:12px;padding:6px 10px;min-height:44px}" +
      "#at-consent{transition:transform .2s,visibility 0s}#at-consent.is-away{transform:translateY(110%);visibility:hidden;transition:transform .2s,visibility 0s .2s}" +
      "body:has(#at-consent:not(.is-away)) .st-toast{bottom:5.5rem;z-index:10000}}" +
      "@media (prefers-reduced-motion:reduce){#at-consent,#at-consent.is-away{transition:none}}";
    document.head.appendChild(style);
  }

  // /privacy links here so visitors can change their mind later.
  window.atConsentReset = function () {
    disableGA();
    try { localStorage.removeItem(KEY); } catch (e) {}
    showBanner();
  };

  // A withdrawal in another tab must also stop this tab's analytics.
  window.addEventListener("storage", function (event) {
    if (event.key !== KEY && event.key !== null) return;
    if (getChoice() === "granted") loadGA();
    else disableGA();
  });

  // On a phone the bar would sit over the hero buttons, so it waits for the
  // first scroll (or a tap or key press, or 20 seconds). Nothing is measured
  // before the visitor answers, so waiting changes no data collection.
  function showWhenReady() {
    var phone = false;
    try { phone = !!(window.matchMedia && window.matchMedia("(max-width: 480px)").matches); } catch (e) {}
    if (!phone) { showBanner(); return; }
    var done = false;
    function go() {
      if (done) return;
      done = true;
      window.removeEventListener("scroll", go);
      window.removeEventListener("keydown", go);
      clearTimeout(timer);
      if (!getChoice()) showBanner();
    }
    var timer = setTimeout(go, 20000);
    window.addEventListener("scroll", go, { passive: true });
    window.addEventListener("keydown", go);
  }

  function init() {
    var c = getChoice();
    if (c === "granted") loadGA();
    else {
      disableGA();
      if (c !== "denied") showWhenReady();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
