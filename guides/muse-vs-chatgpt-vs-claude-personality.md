# Meta Muse vs. ChatGPT vs. Claude

> Answer: Use the app you already talk to most. Save the same short rule there, then ask the same question before and after.

Source: https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality
[Guides](https://agent-tune.com/guides/) / Personality & memory

## Use the setting of the app you already use

| Use this app's setting if | Where the rule goes | Template |
| --- | --- | --- |
| You use Meta Muse and want a file you can edit | Soul.md (Assistant icon → Identity → Soul) | [Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates) |
| You use ChatGPT and want one rule everywhere | Settings → Personalization → Custom instructions | [ChatGPT examples](https://agent-tune.com/guides/chatgpt-custom-instructions-examples) |
| You use Claude and want preferences across chats | Settings → Your Claude → Instructions | [Claude direct-answer rules](https://agent-tune.com/guides/make-claude-more-direct) |

Not sure which app suits you? [Take the 2-minute quiz](https://agent-tune.com/tests/which-ai-matches-you). To write one set of rules for all three, use the [custom instructions generator](https://agent-tune.com/tools/custom-instructions-generator).

Meta Muse keeps style rules in Soul.md, ChatGPT in Custom Instructions and Claude in Instructions. Ask a question, save one short rule, then ask it again. In Muse, a new chat is not a blank slate.

[Find each setting](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality#where-the-rules-go) · [Compare memory](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality#what-each-one-remembers)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [OpenAI help ↗](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

## Try the same task in each app

Start a regular chat outside a project in each app. Keep the model and memory settings fixed within each app. Before changing any instructions, ask this question in three fresh chats and save every reply.

```markdown
Help me plan a 30-minute weekly review for a small project.
```

Now [save the rule below](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality#one-rule-block-three-destinations). Repeat the question in three new chats per app without mentioning the rule. Compare each app with its own earlier replies.

In Muse, new chats and Side Chats are not blank slates. [Meta says](https://www.meta.com/help/superintelligence/1331373868832401/) Muse stays aware across the main chat and side chats, so earlier replies can carry over. Read its results as before and after, not as a clean test.

Give separate marks for exactly three headings in order, fewer than 120 words, and a useful plan that fits 30 minutes. Record the date, app, account scope, model label if shown, raw replies and every missed check. A single task cannot rank the apps.

Next step

[See where each app keeps its rules →](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality#where-the-rules-go)

## Save the same rule in all three apps

Keep a copy of your current settings. Add this instruction as a separate paragraph so you can remove it afterward.

```markdown
For planning questions, use exactly three headings: Recommendation, Trade-off, Next step. Keep the whole response under 120 words unless I ask for detail. Do not add praise or compliments. Do not apply this format when I explicitly ask for another format.
```

- In [Meta Muse](https://agent-tune.com/guides/muse-personality), open the assistant icon → Identity → Soul and append it to `Soul.md`.
- In [ChatGPT](https://agent-tune.com/guides/chatgpt-personality-settings), open Settings → Personalization → Custom Instructions.
- In [Claude](https://agent-tune.com/guides/claude-personality), open Settings → Your Claude → Instructions.

### Check whether a one-time request overrides the rule

```markdown
Answer in exactly one sentence: what is one useful thing to check before sharing a project update?
```

Look for one useful sentence with no headings. Save failures too. After the test, restore your earlier settings and repeat the planning task in a fresh chat.

The [Muse persistence kit](https://agent-tune.com/resources/research/muse-persistence-kit.json) includes a second planning task and five checks, from baseline through the same chat, a new chat, the next day and restoration. Its results are still empty. [Download the recording sheet (CSV)](https://agent-tune.com/resources/research/muse-persistence-worksheet.csv).

## Where the settings apply

| Control | Meta Muse | ChatGPT | Claude |
| --- | --- | --- | --- |
| Where rules live | `Soul.md` (Assistant icon → Identity → Soul) | Settings → Personalization → Custom Instructions | Instructions in Settings → Your Claude; Project Instructions |
| Scope | Muse stays aware across Main and Side Chats. Check Tasks separately | Account settings, with project-specific instructions | Account preferences, with project instructions and skills |
| Voice & look | `Identity.md` for name, tagline and look | Style presets, sliders & Voice Mode | Skills and Voice Mode |
| Undo | Delete your section in `Soul.md` | Edit or toggle off Custom Instructions | Edit or clear Instructions |

## Memory and privacy controls compared

| Control | Meta Muse | ChatGPT | Claude |
| --- | --- | --- | --- |
| View & edit | `Memory.md` (Assistant icon → Identity → Memory) | Personalization → Memory → Manage | See Claude's memory settings (Projects stay separate) |
| Training opt-out | Toggle off Help improve our AI models in Data controls | Data Controls (Codex local memory is separate) | See Claude's privacy settings |
| Import | Settings → Data controls → Import memory (`.zip`) | Enter style rules in Custom Instructions | See Claude's memory settings |

See [which rules win when layers clash](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

## What the surveys and prompt study measured

The [November 23, 2026 study of 540 replies](https://agent-tune.com/research/does-personality-tuning-change-ai-answers) compared three prompts on GPT-6.2 Sol, Claude Fable 5.2 and DeepSeek V4 Pro. It used 20 tasks with three repeats per condition. It did not include Muse or test whether saved app preferences persist. [See the exact prompts and counts](https://agent-tune.com/research/data/november-2026-prompt-comparison-brief.json).

As of December 22, 2026, our real-app Muse trial is still pending, so this page has no result for how long a saved Muse rule lasts.

The chart uses our November 2026 questionnaires, with 50 fresh chats for each model through an API. See the scores for [Muse Wonder](https://agent-tune.com/models/muse-wonder), [GPT Sol](https://agent-tune.com/models/gpt-sol) and [Claude Fable](https://agent-tune.com/models/claude-fable).

> **Chart — Big Five averages: Muse Wonder, GPT-6.2 Sol and Claude Fable 5.2:** Average Big Five questionnaire scores, 10 to 50, from 50 fresh chats with each model in November 2026. Muse Wonder: Openness 49.6, Conscientious 49.2, Extraversion 25.2, Agreeable 49.5, Neuroticism 20.0; GPT-6.2 Sol: Openness 44.0, Conscientious 41.2, Extraversion 28.9, Agreeable 44.1, Neuroticism 16.0; Claude Fable 5.2: Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Average of 50 fresh chats per model, 10 to 50 scale. These survey scores cannot tell us whether a saved rule carries across apps.

## Questions people ask

### Where do I change each assistant’s communication style?

Meta Muse uses Soul.md (Assistant icon → Identity → Soul). ChatGPT uses Settings → Personalization → Custom Instructions. Claude uses Settings → Your Claude → Instructions (plus Project Instructions and Skills).

### How does ChatGPT's default personality differ from Claude's?

In our November 2026 test, Claude Fable 5.2 averaged 47.1 out of 50 for Agreeableness and GPT-6.2 Sol averaged 44.1, from 50 fresh chats each. These are questionnaire scores. A direct comparison on your task is more useful for choosing an app.

### Can I see everything an assistant remembers?

The memory panels let you review saved information. They may not show every influence on a reply, such as chat history or project instructions.

### Can I move the same rules between Meta Muse, ChatGPT, and Claude?

You can copy the same text into each app. Ask the same question before and after, and again the next day. In Muse, a new chat may still remember earlier talk. The real-app Muse persistence trial is still pending.

## What changed

- December 29, 2026 A new chat is no longer described as a clean test in Muse. The note that our Muse app trial is pending moved to the methods section.

- December 22, 2026 The answer now says where each app keeps style rules. The survey chart shows Muse Wonder, GPT-6.2 Sol and Claude Fable 5.2 from the same November test, in place of the older Muse Spark 1.3 report.

- December 21, 2026 Claude's account-wide box is now named Instructions (Settings → Your Claude → Instructions), not Personal preferences. Claude memory and import cells now point to the app's own settings instead of menu paths we could not confirm.

- December 13, 2026 Added a repeatable planning task and separated reported Muse survey totals from the pending app test.

- December 3, 2026 Consolidated ChatGPT vs. Claude baseline personality comparisons, fixed chart legend typo, and simplified workflow comparison.

- September 25, 2026 First published comparing Meta Muse, ChatGPT, and Claude personality and memory settings.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [OpenAI: Personalize ChatGPT](https://learn.chatgpt.com/docs/personalize)

- [Claude Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728)

- [Meta Help Center: How to customize Muse's personality and memories](https://www.meta.com/help/superintelligence/995796179982326/)

- [Meta Help Center: How to get started with Muse](https://www.meta.com/help/superintelligence/1331373868832401/)

## Keep going

- [Guide: How to give Meta Muse a personality (Soul.md)](https://agent-tune.com/guides/muse-personality)
- [Guide: How to change ChatGPT's personality (presets & Voice Mode)](https://agent-tune.com/guides/chatgpt-personality-settings)
- [Guide: How to change Claude's personality](https://agent-tune.com/guides/claude-personality)
