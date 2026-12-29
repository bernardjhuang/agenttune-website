# Change ChatGPT’s personality

> Answer: Paste into: ChatGPT → Settings → Personalization → Custom instructions · limit 1,500 characters (Free and Go; 5,000 on Plus, Pro, Business, Enterprise and Education)

Source: https://agent-tune.com/guides/chatgpt-personality-settings
[Guides](https://agent-tune.com/guides/) / Guide · OpenAI ChatGPT

## Paste this into ChatGPT Custom Instructions

```markdown
- Give the recommendation in your first sentence, then the main reason.
- Keep routine replies under 120 words; use headers only for multi-step comparisons.
- Mark assumptions and unknowns instead of smoothing over them.
- Skip flattery, opening pleasantries and "Would you like me to..." closers.
```

1. On web or desktop, open **Settings → Personalization → Custom instructions → ChatGPT**. On iOS or Android, open **Settings → Customize ChatGPT**.
2. Turn on customization and paste the rules into the field.
3. Check the count under the box. Free and Go accounts hold 1,500 characters; Plus, Pro, Business, Enterprise and Education hold 5,000.
4. Save, then open a new chat.

Test it: ask this, expect that

```markdown
Should I rewrite our small internal app in Rust?
```

**Expect:** the first sentence is a yes, no or conditional recommendation, there is no compliment or "Would you like me to" closer, and assumptions are labelled. If not, see [why a saved rule has no effect](https://agent-tune.com/guides/chatgpt-personality-settings#writing-samples-and-projects-override).

Open Settings → Personalization → Base style and tone to choose a preset. Use Custom Instructions for everyday reply preferences and project instructions for one project.

[Compare the 7 presets](https://agent-tune.com/guides/chatgpt-personality-settings#chatgpt-personality-presets) · [Make it brutally honest](https://agent-tune.com/guides/chatgpt-personality-settings#brutally-honest-or-rude) · [Pick a role template](https://agent-tune.com/guides/chatgpt-custom-instructions-examples#twenty-role-blocks)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [OpenAI help ↗](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

## The 7 ChatGPT personality presets

Open **Settings → Personalization → Base style and tone** and pick one. It applies to all your chats, including existing ones.

| Preset | How it sounds | Try it for |
| --- | --- | --- |
| Default | Clear and neutral | Testing your own rules |
| Professional | Polished, precise and formal | Client emails and reports |
| Friendly | Warm and chatty | Everyday questions |
| Candid | Direct but encouraging | Feedback on a plan |
| Quirky | Playful and imaginative | Brainstorming |
| Efficient | Short and plain | Quick answers at work |
| Cynical | Dry and sarcastic | Blunt help with some humor |

The middle column sums up [OpenAI’s descriptions](https://help.openai.com/en/articles/11899719-customizing-your-chatgpt-personality). The last column is our suggestion. A preset changes tone only. It may not carry over to an email or code you ask ChatGPT to write.

### Fine-tune with Characteristics

On the same Personalization page, set [warmth, enthusiasm, headers and lists, or emojis](https://help.openai.com/en/articles/20001038-characteristics-in-chatgpt) to **More**, **Default** or **Less**. These work alongside your preset and Custom Instructions.

**See the difference:** ask one question in a new chat on Default. Switch the preset, open another new chat and ask it again.

Next step

[Which AI Model Matches Your Style? (25 families) →](https://agent-tune.com/tests/which-ai-matches-you)

## How to make ChatGPT brutally honest

For honest feedback, pick **Candid**: OpenAI calls it direct and encouraging. For attitude, pick **Cynical**: sarcastic and dry, with teasing that isn’t hostile. Set either one under **Settings → Personalization → Base style and tone**.

For harsher feedback on your work, add the rule below. We haven’t tested it.

Paste into: ChatGPT → Settings → Personalization → Custom instructions

```markdown
Be brutally honest about my work. Start with the biggest problem, in plain words. No compliments, softening or pep talk. Say how to fix it. If something is good, say so in one line. Criticize the work, never me.
```

## Which setting should you change?

| What you want | Where to start |
| --- | --- |
| A friendlier or more direct tone | [Choose a preset](https://agent-tune.com/guides/chatgpt-personality-settings#chatgpt-personality-presets) such as Friendly or Candid, then fine-tune it in Characteristics. |
| An answer before the explanation | Save a concrete rule in Custom Instructions. Try the [straight answers example](https://agent-tune.com/guides/chatgpt-custom-instructions-examples#anyone-straight-answers). |
| A workflow for one project | Use [project instructions](https://agent-tune.com/guides/chatgpt-custom-instructions-examples#chatgpt-project-instruction-starters). They override your general rules inside that project. Find them under ••• → Project settings → Instructions. |
| A different speaking voice | Open Settings → Voice and [compare voice options](https://agent-tune.com/guides/chatgpt-personality-settings#chatgpt-voice-mode-voices). |

Pick the setting that matches the change. The starter rules to paste are in the first block above. To stop one habit, such as em dashes or closing questions, use a [rule we tested for it](https://agent-tune.com/guides/stop-chatgpt-em-dashes-questions-emojis). A dot has its own settings: see [how to change a ChatGPT dot](https://agent-tune.com/guides/chatgpt-dots-name-look-behavior).

## Three Custom Instructions to try

Choose one setup and test it with a familiar question. Starting with the Default preset helps you spot what your rules change.

### 1. Sharp Editor & Strategist

Paste into: ChatGPT → Settings → Personalization → Custom instructions · limit 1,500 characters (Free and Go; 5,000 on Plus, Pro, Business, Enterprise and Education)

```markdown
- Put the verdict and concrete tradeoff first; explain reasoning after.
- Treat strong claims skeptically: spot weak premises before drafting solutions.
- Omit filler openers, apologies, and "Would you like me to..." closers.
```

### 2. Calm Technical Mentor

```markdown
- Explain ideas in plain, step-by-step prose without talking down.
- Define unfamiliar terms on first use and give one concrete example.
- Pause after key decisions to check whether I want to go deeper.
```

### 3. Strict Code & Docs Partner

```markdown
- Show exact commands, schemas, or diffs first; keep notes to three bullets max.
- Never guess file paths, APIs, or test results; mark unverified details clearly.
- Confirm before changing unrelated modules.
```

For more options, [choose by role](https://agent-tune.com/guides/chatgpt-custom-instructions-examples#twenty-role-blocks), [choose by MBTI type](https://agent-tune.com/guides/chatgpt-custom-instructions-by-personality-type#jump-to-your-mbti-type) or [write your own rules](https://agent-tune.com/tools/custom-instructions-generator#target=chatgpt-custom). Before you save, [check them for duplicates and clashes](https://agent-tune.com/tools/instruction-checker).

## The nine main ChatGPT voices

Open **Settings → Voice → Voice** to hear the options in your account. OpenAI also lists extra voices by language, and says more are rolling out. Available voices vary by region and account. If you switch in the middle of a voice chat, ChatGPT starts a new call in the same chat.

| Voice | Style | Try it for |
| --- | --- | --- |
| Cove | Composed and direct | Quick answers at work |
| Sol | Savvy and relaxed | Natural everyday conversation |
| Maple | Cheerful and candid | Energetic brainstorming |
| Juniper | Open and upbeat | Warm coaching & language practice |
| Vale | Bright and inquisitive | Study sessions & editorial review |
| Arbor | Easygoing and versatile | Balanced everyday assistant |
| Spruce | Calm and affirming | Steady step-by-step walkthroughs |
| Ember | Confident and optimistic | Pitch practice & ideation |
| Breeze | Animated and earnest | Expressive storytelling |

OpenAI says [personality presets do not currently apply to Live voice](https://help.openai.com/en/articles/20001274-chatgpt-voice), and there is no speed control. Ask out loud instead: “Speak a little slower and keep answers to two sentences.”

You can also try these lines in Custom Instructions. OpenAI’s voice page does not say whether they apply to Live voice, so test them.

Paste into: ChatGPT → Settings → Personalization → Custom instructions · limit 1,500 characters (Free and Go; 5,000 on Plus, Pro, Business, Enterprise and Education)

```markdown
## Voice & Spoken Cadence
- Answer in 2–4 natural spoken sentences first; wait before going deeper.
- Never read out raw URLs, Markdown syntax, or nested bullet lists aloud.
- Give one clear recommendation first instead of a long menu of options.
```

## Why does a saved rule seem to have no effect?

Ask the same question in a fresh chat outside the project. If the new reply fits, check the project instructions and earlier messages for competing directions. If it still misses the mark, check **Personalization → Memory** for older preferences.

For a particular writing style, add sample emails or memos to the project. See [which instructions take priority](https://agent-tune.com/guides/ai-instruction-precedence-overrides#1-chatgpt-project-instructions-override-global-custom-instructions).

## How do I get more pushback?

Try a rule you can check. For example, “Before you recommend a plan, point out the weakest assumption and explain how to test it.” Compare the response with and without the rule on the same question.

Read [what changed in AgentTune’s tests](https://agent-tune.com/research/does-personality-tuning-change-ai-answers) or [try more prompts for honest feedback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back).

To see how OpenAI’s GPT models answered in our tests, open [ChatGPT behavior statistics](https://agent-tune.com/stats/chatgpt).

## Questions people ask

### How long can my ChatGPT Custom Instructions be?

Free and Go accounts can save 1,500 characters. Plus, Pro, Enterprise, Business and Education accounts can save 5,000.

### Can I combine a personality preset with Custom Instructions?

Yes. A preset sets the general tone, and a written rule handles a specific habit. If the two conflict, switch to Default and test the rule again.

### Which ChatGPT voices sound British?

OpenAI does not label any voice as British. It says more English voices, including UK, are rolling out. Open Settings → Voice → Voice, play each sample and choose by ear. Availability varies by account and region.

### How do I stop the follow-up question at the end?

Try saving “End after answering my question. Only ask a follow-up if you need more information to answer.”

## What changed

- December 29, 2026 Added how to make ChatGPT brutally honest, with a rule to paste.

- December 22, 2026 Added a table of the seven presets and a section on Characteristics. Matched the voice descriptions to OpenAI’s page. Noted that presets do not apply to Live voice.

- December 13, 2026 Separated presets, saved rules, project instructions and speaking voices.

- December 3, 2026 Consolidated all 9 Voice Mode voices alongside Personalization presets, toggles, and Custom Instructions.

- November 16, 2026 First published covering ChatGPT Personalization presets, sliders, and Custom Instructions under 1,500 chars.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [OpenAI on personality presets](https://help.openai.com/en/articles/11899719-customizing-your-chatgpt-personality)

- [OpenAI on project instructions](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

- [OpenAI on voice options](https://help.openai.com/en/articles/20001274-chatgpt-voice)

- [AgentTune Research: Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

- [AgentTune Tool: Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator)

- [OpenAI on Characteristics](https://help.openai.com/en/articles/20001038-characteristics-in-chatgpt)

## Keep going

- [Model Matcher: Which AI Model Matches Your Style? (25 families)](https://agent-tune.com/tests/which-ai-matches-you)
- [Guide: Choose a reply style by role](https://agent-tune.com/guides/chatgpt-custom-instructions-examples#twenty-role-blocks)
- [Comparison: Meta Muse vs ChatGPT vs Claude personality](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality)

## Try it yourself

- [**Adjust ChatGPT’s tone** Compare warmth, enthusiasm and a written rule.](https://agent-tune.com/research/chatgpt-characteristics-vs-custom-instructions)
