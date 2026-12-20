Source: https://agent-tune.com/guides/enneagram-test-react-typescript
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Developer resource · runnable starter & JS scorer

# Open-source Enneagram test & scorer (React + TypeScript + JS).

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 20, 2026

**Quick answer:** Download score.js and questions.json for a standalone Node or browser scorer, or grab enneagram-react-typescript.zip (npm ci && npm run dev) for a 6-page React + TypeScript app. Pass 36 integers (1–5) to score() to get all nine totals (4–20) and every tied leader. Code and demo inputs are MIT-licensed; see below for OEPS question-text terms.

## Download the JS scorer or React + TypeScript starter.

| Download | What it includes |
| --- | --- |
| [enneagram-react-typescript.zip](https://agent-tune.com/resources/enneagram/enneagram-react-typescript.zip) | Vite + React + TypeScript starter with accessible forms, validation, lockfile, and `public/score.js`. |
| [score.js](https://agent-tune.com/resources/enneagram/score.js) | Zero-dependency MIT JavaScript scorer for Node and browsers: input validation, 9 totals (4–20), and tie reporting. |
| [questions.json](https://agent-tune.com/resources/enneagram/questions.json) | 36 synthetic demo inputs, type keys (4 per type), and scale details. |
| [README.md](https://agent-tune.com/resources/enneagram/README.md) & [LICENSE-code.txt](https://agent-tune.com/resources/enneagram/LICENSE-code.txt) | Usage examples, API details, and MIT license boundary. |

Run the React starter locally with Node.js 22.12+:

```
cd enneagram-react-typescript
npm ci
npm run dev
```

Serve the built `dist/` folder over HTTP (not `file://`). Want to take the quiz without writing code? Try [the live 36-question Enneagram test](https://agent-tune.com/tests/enneagram).

Next step

[Try the Enneagram scoring playground →](https://agent-tune.com/tools/enneagram-scoring-playground)

## Try the JavaScript scorer live in your browser.

Edit the 36-item array or load a preset below. Everything runs locally in your browser using `score.js`—no answers are sent or saved.

**Answers in item order (JSON array)**

Exactly 36 whole numbers from 1 to 5 (synthetic test inputs).

[3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]Score answers

All neutral

Type 5 example

Types 1 + 5 tie

```

```

## Use the scorer in Node or a browser.

In Node CommonJS, load `score.js` directly:

```markdown
const { score } = require('./score.js');
const answers = Array(36).fill(3);
answers.fill(5, 16, 20); // Type 5 items (indices 16-19)
console.log(score(answers));
// leaders: [5], dominantType: 5, topScore: 20
```

In the React + TypeScript starter, `public/score.js` loads once and `src/scorer.ts` wraps it:

```
interface Score {
  version: string;
  scores: Record<string, number>;
  topScore: number;
  leaders: number[];
  tied: boolean;
  dominantType: number | null;
}
```

| Field | Meaning |
| --- | --- |
| `version` | `agenttune-enneagram-36-v1` (36-input, 9-type format). |
| `scores` | Raw totals (4–20) for types `1`–`9` (no reversed items). |
| `topScore` | Highest total across all nine types. |
| `leaders` | Sorted list of every type matching `topScore`. |
| `tied` | `true` when two or more types share `topScore`. |
| `dominantType` | Single winner `1`–`9`, or `null` when tied. |

The scorer rejects short arrays, strings, decimals, and numbers outside 1–5 so missing answers never silently turn into neutral.

## Keep ties honest and make forms keyboard-friendly.

Each type has four questions (raw score 4–20; no reversed items). When two or more types tie for first, the app lists every leader and sets `dominantType` to `null`—never breaking ties secretly by array order. That matters in practice: in our AI test runs, Claude Opus 5.5 tied on 65 of 100 runs and Fable 5.1 tied on 44 ([how we score](https://agent-tune.com/methods)).

For accessibility, every question uses a native `<fieldset>` and `<legend>` with labeled radio buttons so keyboard users can tab and arrow cleanly across 6-question pages. Incomplete submissions move focus straight to the first missed item.

## Files to customize & licensing notes.

- `src/App.tsx` — 6-page layout, radio state, validation, and results screen.
- `src/styles.css` — colors, spacing, and focus rings.
- `src/questions.json` — 36 synthetic demo inputs and type mapping.
- `src/scorer.ts` & `public/score.js` — TypeScript wrapper and scoring logic.

**Licensing note:** The MIT license covers our JavaScript scorer and synthetic demo inputs, not third-party questionnaire wording. Our live quiz at [/tests/enneagram](https://agent-tune.com/tests/enneagram) ([questions.json](https://agent-tune.com/resources/scoring/questions.json)) adapts 36 items attributed to the Open-Source Psychometrics Project's OEPS (upstream has 54 items). Check [instrument-rights.json](https://agent-tune.com/resources/content/instrument-rights.json) before redistributing wording, and see [/agents](https://agent-tune.com/agents) for all JSON endpoints.

## Questions people ask

### Does the starter ZIP include OEPS question text?

No. The starter uses 36 synthetic placeholder controls in src/questions.json under the MIT license. Check wording rights before adding third-party items.

### Where can I take the full interactive Enneagram test?

Take the 36-item test in your browser at /tests/enneagram, or pick communication rules directly in the generator.

## What changed

- November 16, 2026 Consolidated the standalone JS scorer download table, Node/browser code examples, scoring format, and live browser scorer widget into this page.

- September 26, 2026 Documented the React + TypeScript architecture, keyboard accessibility, and synthetic demo inputs.

## Sources

- [AgentTune Interactive 36-Item Enneagram Test (/tests/enneagram)](https://agent-tune.com/tests/enneagram)

- [React documentation: using TypeScript](https://react.dev/learn/typescript)

- [Vite documentation: getting started](https://vite.dev/guide/)

- [OpenPsychometrics: OEPS development](https://openpsychometrics.org/tests/OEPS/development/)

- [September 2026 research: tied Enneagram results across AI models](https://agent-tune.com/research/ai-personality-rankings)

## Keep going

- [Free browser tool: Try the Enneagram scoring playground](https://agent-tune.com/tools/enneagram-scoring-playground)
- [Interactive test: Take the free 36-item Enneagram test (no email)](https://agent-tune.com/tests/enneagram)
- [9-type guide: Enneagram AI prompts for all 9 types, wings & ties](https://agent-tune.com/guides/enneagram-ai-prompts)
