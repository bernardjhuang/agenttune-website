# Privacy Policy

> Answer: AgentTune needs almost none of your data. Our 13 quizzes (six personality surveys and seven quick quizzes) and 10 browser tools run inside your browser tab—your answers and pasted instructions never reach our servers. Optional analytics only load if you click Allow analytics, and we never sell data or train models on it.

Source: https://agent-tune.com/privacy

Effective May 28, 2026. Last updated December 29, 2026.

## 1. Who we are

AgentTune (“we”, “us”) runs [agent-tune.com](https://agent-tune.com/) and the open-source AgentTune template library. Contact us anytime at [hello@agent-tune.com](mailto:hello@agent-tune.com).

## 2. What stays in your browser

**Tests and browser tools:** All 13 quizzes and surveys ([Tests](https://agent-tune.com/tests/)) and all 10 web tools ([Free tools](https://agent-tune.com/tools/)) score and process text locally in your browser tab. Your quiz answers, memory exports, and custom instructions never leave your device when using web pages.

**AI apps that connect to us.** If you connect an AI app to our [MCP server](https://agent-tune.com/guides/mcp-server-ai-preferences-portable-tuning) (`/mcp`), the server receives what the app sends in each tool or prompt call, such as search words and page or model names. For `check_instructions`, `convert_instructions`, `build_preferences` and the `audit-my-instructions` prompt, that includes your instruction text or file contents. We use it only to answer that call. Our code does not log or store it, and we do not sell it or train models on it. Cloudflare runs the server and handles ordinary request data such as IP address and time under its own privacy policy.

**Local 7-day drafts:** We use `localStorage` on your device to resume unfinished quizzes and generator drafts. Drafts expire seven days after your last edit. The tool checks for expired drafts when you return. Clear drafts in the generator or clear site storage to remove them sooner.

**Moving between tools.** When you choose to edit rules from the homepage or a guide, `sessionStorage` passes them to the editor in the same tab. The editor removes that transfer when it opens. Muse editor text stays in the page until you leave or clear it.

**Share links:** If you create a share link in the How to Work With Me card tool, the card text is placed in the URL’s `#card=...` hash fragment. That text is never stored on our servers, and the page strips the hash from the URL before any analytics script can see it. Because anyone with the link can read it, never put passwords or private keys in a shared card.

## 3. How we use data

We use the little data we have only:

- To reply when you email us;

- To answer calls from AI apps connected to our MCP server;

- To see which pages and tools are useful in aggregate so we can improve them.

## 4. Service providers

We do not sell personal data or train AI models on visitor data. We use two infrastructure providers:

- **Cloudflare** — hosts the site and the MCP server (Cloudflare Pages) and provides cookieless aggregate web traffic counts.

- **Google Analytics** — optional, consent-gated usage counts (only loaded if you click “Allow analytics”).

## 5. Analytics & cookies

Google Analytics is **off by default**. No Google Analytics script runs and no analytics cookies are set unless you click “Allow analytics” on the consent banner. If you allow analytics, we count high-level actions (like test starts, completions, and copy clicks) without ever sending your quiz answers, personality scores, search queries, or custom instruction text. Page query strings and URL fragments are excluded.

You can change or withdraw your choice anytime via [Analytics preferences](https://agent-tune.com/privacy#), which disables tracking immediately and clears first-party `_ga` cookies. Your Allow or Decline choice is saved in your browser's `localStorage` so we do not ask again, and Analytics preferences removes it. Google also provides a [browser opt-out add-on](https://tools.google.com/dlpage/gaoptout).

## 6. Retention & your rights

We do not store your quiz answers or tool inputs on our servers. Saved quiz and generator drafts stay in your browser as described above. If you email us, we keep the thread only as long as needed to help you. You can ask to access, export, or delete any correspondence we hold by emailing [hello@agent-tune.com](mailto:hello@agent-tune.com). We honor GDPR, CCPA, and equivalent privacy rights for all visitors regardless of location.

## 7. Security, children & updates

All pages are served over HTTPS. AgentTune is not directed to children under 13. When we update this policy, we will update the date at the top of the page. Questions? Email [hello@agent-tune.com](mailto:hello@agent-tune.com) or read our [Terms of Service](https://agent-tune.com/terms).
