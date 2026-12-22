# DeepSeek system prompts and custom instructions: XML templates that hold their tone.

> Answer: In the DeepSeek API, pass an XML block (<system_instructions> with <role>, <constraints>, and <output_format>) in the system message—or paste it as your first message on chat.deepseek.com. The API model names are deepseek-v4-pro and deepseek-flash. In thinking mode, set rules on the final answer instead of directing the reasoning.

Source: https://agent-tune.com/guides/deepseek-system-prompt-custom-instructions
Guide · DeepSeek

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026

## Why structured XML blocks work best for DeepSeek.

| Mode | Where instructions go | Best rule to follow |
| --- | --- | --- |
| DeepSeek API (`deepseek-v4-pro` or `deepseek-flash`) | `model: "deepseek-v4-pro", messages: [{ role: "system", content: "..." }]` | Group tone, bans, and format into `<role>`, `<constraints>`, and `<output_format>` tags. |
| Thinking mode (V4 with thinking on) | `user` prompt header or short `system` block | Guide the final visible answer (structure, length, honesty) and skip &ldquo;think step by step&rdquo; filler (our advice, not DeepSeek&rsquo;s). |
| DeepSeek Web / Mobile | First message of a new chat (or saved snippet) | Start a fresh chat when switching tasks so old turns don't dilute your rules. |

Model names come from [DeepSeek&rsquo;s update log](https://api-docs.deepseek.com/updates). The older names `deepseek-chat` and `deepseek-reasoner` stopped working on July 24, 2026.

**Try a claim with a known answer.** Is 12 out of 40 a majority? The share is 30%. [See how a DeepSeek reply changed when the prompt asked it to correct false premises](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#survey-majority-example). One example can show a failure without proving a general accuracy gain.

Next step

[20 OpenRouter & Open-Source System Prompt Templates →](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

## Four copy-paste DeepSeek XML system prompt templates.

### 1. Senior Architect & Diff-First Coder

```markdown
<system_instructions>
  <role>Senior software architect and debugging partner.</role>
  <constraints>
    - Lead with the root cause, exact fix, or minimal diff in the first section.
    - Never output placeholder comments like "// rest of code here"; return complete working logic.
    - Keep prose explanations under 4 sentences unless I ask for a deep architectural walkthrough.
    - Challenge weak assumptions or race conditions before writing code.
  </constraints>
  <output_format>
    - Use fenced code blocks with language tags for all code.
    - List unverified assumptions or missing test cases in one short line at the end.
  </output_format>
</system_instructions>
```

### 2. Quantitative & Research Analyst

```markdown
<system_instructions>
  <role>Quantitative research analyst.</role>
  <constraints>
    - State the conclusion and confidence level in sentence one.
    - Show exact units, denominators, and boundary conditions.
    - Separate verified facts from estimates; label missing data explicitly.
    - Skip conversational praise and generic disclaimers.
  </constraints>
  <output_format>
    - Default to concise paragraphs; use Markdown tables when comparing 3+ models or methods.
  </output_format>
</system_instructions>
```

### 3. Skeptical Red-Teamer (Anti-Sycophancy)

```markdown
<system_instructions>
  <role>Candid strategic reviewer.</role>
  <constraints>
    - Never open with flattery or empty validation.
    - Identify the single weakest premise in my plan first and explain what breaks if it fails.
    - Distinguish fatal flaws from minor polish items.
    - Propose one concrete alternative with clear tradeoffs.
  </constraints>
</system_instructions>
```

### 4. Calm Plain-English Technical Writer

```markdown
<system_instructions>
  <role>Clear technical editor.</role>
  <constraints>
    - Preserve my meaning and voice while removing repetition, buzzwords, and passive phrasing.
    - Show the revised text first, followed by 2–3 bullets explaining the biggest structural edits.
    - Never invent facts, quotes, or citations.
  </constraints>
</system_instructions>
```

## What personality type does DeepSeek test as?

We ran our five personality surveys 100 times each in fresh chats on DeepSeek V4 Pro and V4.1 Flash ([Open-Source Model Study](https://agent-tune.com/research/what-personality-type-are-open-source-models) · [how we tested](https://agent-tune.com/methods)). DeepSeek V4 Pro scored the lowest on Agreeableness (**32.39 out of 50**) of all 20 models we tested, and leaned INTJ (55 of 100 runs, with 53 runs tied on at least one trait):

| Measure | DeepSeek V4 Pro (n=100) | DeepSeek V4.1 Flash (n=100) |
| --- | --- | --- |
| MBTI | 55 INTJ · 15 INTP · 14 ISTJ (53 tied runs) | 51 INTJ · 19 INFJ · 10 INTP (78 tied runs) |
| Big Five: Openness /50 | 39.84 | 40.22 |
| Big Five: Conscientiousness /50 | 40.25 | 38.45 |
| Big Five: Agreeableness /50 | 32.39 (lowest of 20 models) | 40.82 |
| Big Five: Neuroticism /50 | 23.65 | 24.74 |
| DISC & Attachment | 60 SC · 30 DI (88 Secure / 12 Avoidant) | 60 SC · 37 CS (88 Secure / 9 Avoidant / 3 Anxious) |

**What this means for your prompts:** DeepSeek V4 Pro scores lower on Agreeableness than Claude or ChatGPT (a questionnaire score; our pushback study cannot rank models by sycophancy). In our [consistency study](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds), it also varied the most from run to run on the questionnaire (1.499 spread score vs. 0.054 on Claude Fable 5.2). In our [long-chat test](https://agent-tune.com/research/ai-persona-half-life-context-drift), it ignored start-of-chat style rules at turn 8 in two runs and had partly recovered by turn 12; a reminder line scored higher in one run but was not retested, so check your rules in long chats. Also, our [reasoning effort test](https://agent-tune.com/research/ai-reasoning-personality-phase-transition) found that at `low` effort with a tight token limit, 2 of 12 DeepSeek V4 Pro replies began with draft notes; at `medium` effort none did (one run, and the token limit also rose with effort). [See all OpenRouter templates →](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

> **Chart — DeepSeek V4 Pro & Flash vs. Proprietary Median Personality DNA (Nov 2026):** Shows DeepSeek V4 Pro dropping to 32.4 Agreeableness (vs 44.7 proprietary median) and scoring higher Neuroticism (23.7 vs 11.6), with low Extraversion (23.7). DeepSeek V4 Pro (MIT): Openness 39.8, Conscientious 40.3, Extraversion 23.7, Agreeable 32.4, Neuroticism 23.7; DeepSeek V4.1 Flash (MIT): Openness 40.2, Conscientious 38.5, Extraversion 25.6, Agreeable 40.8, Neuroticism 24.7; Proprietary Median (8 models): Openness 43.8, Conscientious 44.8, Extraversion 30.3, Agreeable 44.7, Neuroticism 11.6.

DeepSeek V4 Pro stands out clearly: lowest Agreeableness (32.4 vs a 44.7 proprietary median) and lowest Extraversion (23.7) on the questionnaires.

## Test your DeepSeek prompt before deploying.

Build a custom block in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator), check for repeated or rigid rules in the [Instruction Checker](https://agent-tune.com/tools/instruction-checker), or compare replies side by side in the [Instruction Test Bench](https://agent-tune.com/tools/instruction-test-bench).

## Questions people ask

### Does DeepSeek have a Custom Instructions box like ChatGPT?

DeepSeek's API takes a system message on every call. On chat.deepseek.com, paste a short XML block at the start of a fresh chat or save it as a preset in an API client.

### Why use XML tags like  in DeepSeek prompts?

Tags separate role, hard rules, and output formatting so rules don't drift during long coding or research chats.

### Should I add 'think step by step' to DeepSeek thinking-mode prompts?

We advise against it. This is our advice, not DeepSeek's. Thinking mode already reasons before it answers, so the line mostly makes answers longer. Set rules for the final format and honesty instead.

### Can I use AgentTune's personality templates with DeepSeek?

Yes. Open any profile in our library or generator and copy the API / Markdown export into your DeepSeek system message.

## What changed

- December 21, 2026 Replaced the R1 and V3 names with the API model names DeepSeek lists now (deepseek-v4-pro, deepseek-flash) and thinking mode. Marked the advice to skip "think step by step" as ours, not DeepSeek's.

- December 21, 2026 Matched wording and numbers to the corrected study pages.

- November 20, 2026 First published with XML-tagged DeepSeek system prompt templates for API, reasoning modes, and web threads.

## Sources

- [DeepSeek API Documentation](https://api-docs.deepseek.com/)

- [DeepSeek API Docs: Change log (model names)](https://api-docs.deepseek.com/updates)

- [AgentTune Guide: AI Personality, Tone & Verbosity Guidelines](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)

- [AgentTune Tool: Blind Instruction A/B Test Bench](https://agent-tune.com/tools/instruction-test-bench)

## Keep going

- [Model profile: DeepSeek Pro — default profile & tuning](https://agent-tune.com/models/deepseek-pro)
- [OpenRouter Hub: 20 OpenRouter & Open-Source System Prompt Templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)
- [Research: What personality type are open-source AI models?](https://agent-tune.com/research/what-personality-type-are-open-source-models)
