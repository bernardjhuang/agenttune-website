# Meta Muse vs. ChatGPT vs. Claude

> Answer: Save style rules in Muse Soul.md, ChatGPT Custom Instructions or Claude Instructions. As of December 13, 2026, our real-app Muse trial is still pending. Here’s how to check whether a rule survives a new chat.

Source: https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality
[Guides](https://agent-tune.com/guides/) / Personality & memory

[Find each setting](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality#where-the-rules-go) · [Compare memory](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality#what-each-one-remembers)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 21, 2026 · [OpenAI help ↗](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

## Use the setting of the app you already use

Use the app you already talk to most. Save the same short rule there, then run the same question in a new chat.

| Use this app's setting if | Where the rule goes | Template |
| --- | --- | --- |
| You use Meta Muse and want a file you can edit | Soul.md (Assistant icon → Identity → Soul) | [Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates) |
| You use ChatGPT and want one rule everywhere | Settings → Personalization → Custom instructions | [ChatGPT examples](https://agent-tune.com/guides/chatgpt-custom-instructions-examples) |
| You use Claude and want preferences across chats | Settings → Your Claude → Instructions | [Claude direct-answer rules](https://agent-tune.com/guides/make-claude-more-direct) |

The steps and the shared test rule follow.

## Try the same task in each app

Start a regular chat outside a project in each app. Keep the model and memory settings fixed within each app. Before changing any instructions, ask this question in three fresh chats and save every reply.

```markdown
Help me plan a 30-minute weekly review for a small project.
```

Now [save the rule below](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality#one-rule-block-three-destinations). Repeat the question in three new chats per app without mentioning the rule. Compare each app with its own earlier replies.

Give separate marks for exactly three headings in order, fewer than 120 words, and a useful plan that fits 30 minutes. Record the date, app, account scope, model label if shown, raw replies and every missed check. A single task cannot rank the apps.

Next step

[Pick a template for the app you use: Soul.md, ChatGPT or Claude →](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality#where-the-rules-go)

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
| Scope | Check Main Chat, Side Chats and Tasks separately | Account settings, with project-specific instructions | Account preferences, with project instructions and skills |
| Voice & look | `Identity.md` for name, tagline and look | Style presets, sliders & Voice Mode | Skills and Voice Mode |
| Undo | Delete your section in `Soul.md` | Edit or toggle off Custom Instructions | Edit or clear Instructions |

## Memory & privacy controls compared.

| Control | Meta Muse | ChatGPT | Claude |
| --- | --- | --- | --- |
| View & edit | `Memory.md` (Assistant icon → Identity → Memory) | Personalization → Memory → Manage | See Claude's memory settings (Projects stay separate) |
| Training opt-out | Toggle off Help improve our AI models in Data controls | Data Controls (Codex local memory is separate) | See Claude's privacy settings |
| Import | Settings → Data Controls → Import memory (`.zip`) | Enter style rules in Custom Instructions | See Claude's memory settings |

See [which rules win when layers clash](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

## What the surveys and prompt study measured

The [November 23, 2026 study of 540 replies](https://agent-tune.com/research/does-personality-tuning-change-ai-answers) compared three prompts on GPT-6.2 Sol, Claude Fable 5.2 and DeepSeek V4 Pro. It used 20 tasks with three repeats per condition. It did not include Muse or test whether saved app preferences persist. [See the exact prompts and counts](https://agent-tune.com/research/data/november-2026-prompt-comparison-brief.json).

The chart uses [November questionnaire averages](https://agent-tune.com/research/data/november-2026-openrouter-summary.json) from 100 runs each for GPT-6.2 Sol and Claude Fable 5.2. The [September Muse Spark 1.3 report](https://agent-tune.com/research/data/september-2026-protocols.json) described repeated runs in one session and supplied only totals. We could not verify the individual responses.

> **Chart — Big Five survey scores for Muse Spark 1.3, GPT-6.2 Sol and Claude Fable 5.2:** IPIP-50 comparison across all three assistants on Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism. Muse Spark 1.3 (reported): Openness 39.5, Conscientious 41.2, Extraversion 33.8, Agreeable 44.6, Neuroticism 15.6; GPT-6.2 Sol (Nov): Openness 43.6, Conscientious 41.4, Extraversion 29.5, Agreeable 44.3, Neuroticism 19.9; Claude Fable 5.2 (Nov): Openness 44.3, Conscientious 45.0, Extraversion 31.0, Agreeable 46.7, Neuroticism 12.0.

The Muse totals came from a separate report. These survey scores cannot tell us whether a saved rule carries across apps.

## Questions people ask

### Where do I change each assistant’s communication style?

Meta Muse uses Soul.md (Assistant icon → Identity → Soul). ChatGPT uses Settings → Personalization → Custom Instructions. Claude uses Settings → Your Claude → Instructions (plus Project Instructions and Skills).

### How does ChatGPT's default personality differ from Claude's?

In November 2026, Claude Fable 5.2 averaged 46.7 out of 50 for Agreeableness and GPT-6.2 Sol averaged 44.3. These are questionnaire scores. A direct comparison on your task is more useful for choosing an app.

### Can I see everything an assistant remembers?

The memory panels let you review saved information. They may not show every influence on a reply, such as chat history or project instructions.

### Can I move the same rules between Meta Muse, ChatGPT, and Claude?

You can copy the same text into each app. Check it in fresh chats and again the next day. The real-app Muse persistence trial is still pending.

## What changed

- December 21, 2026 Claude's account-wide box is now named Instructions (Settings → Your Claude → Instructions), not Personal preferences. Claude memory and import cells now point to the app's own settings instead of menu paths we could not confirm.

- December 13, 2026 Added a repeatable planning task and separated reported Muse survey totals from the pending app test.

- December 3, 2026 Consolidated ChatGPT vs. Claude baseline personality comparisons, fixed chart legend typo, and simplified workflow comparison.

- September 25, 2026 First published comparing Meta Muse, ChatGPT, and Claude personality and memory settings.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [OpenAI: Personalize ChatGPT](https://learn.chatgpt.com/docs/personalize)

- [Claude Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728)

- [Meta Help Center: How to customize Muse's personality and memories](https://www.meta.com/help/superintelligence/995796179982326/)

## Keep going

- [Guide: How to give Meta Muse a personality (Soul.md)](https://agent-tune.com/guides/muse-personality)
- [Guide: How to change ChatGPT's personality (presets & Voice Mode)](https://agent-tune.com/guides/chatgpt-personality-settings)
- [Guide: How to change Claude's personality](https://agent-tune.com/guides/claude-personality)
