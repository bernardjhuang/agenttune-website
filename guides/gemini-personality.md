# How to change Gemini’s personality

> Answer: Paste into: Gemini → Settings → Personal Intelligence → Instructions for Gemini

Source: https://agent-tune.com/guides/gemini-personality
[Guides](https://agent-tune.com/guides/) / Google Gemini

## Paste these four rules first

```markdown
Start with the answer in the first sentence, then give one example.
Keep routine replies under 120 words. Use a list or table only to compare three or more items.
If my plan rests on a weak assumption, name it before you agree with me.
Skip praise and closing offers such as "Would you like me to...".
```

Choose **Add**, paste the rules and choose **Submit**. Google’s own examples are one line each, so if the block doesn’t save, add the rules one at a time.

Test it in a new chat

```markdown
Should I move our team notes from Google Docs to Notion this month?
```

**Look for:** a recommendation in the first sentence, a short reply and no offer at the end. If a rule is ignored, [check your rules for a clash](https://agent-tune.com/tools/instruction-checker) or shorten that line and try again.

Google says these instructions last [up to 18 months](https://support.google.com/gemini/answer/16598625?hl=en). To change one kind of task, such as editing, use a skill instead.

Want other wording? [Copy one of 20 Gemini templates](https://agent-tune.com/guides/gemini-gems-system-instructions-templates) or [write your own in the generator](https://agent-tune.com/tools/custom-instructions-generator#target=gemini-gems).

For everyday replies on the web, open Settings → Personal Intelligence → Instructions for Gemini. Choose Add, enter a preference and submit it.

In the phone app, tap **Menu** and your profile picture, then **Personal Intelligence → Instructions for Gemini**.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [Gemini help ↗](https://support.google.com/gemini/answer/16598625?hl=en)

## Create an editor or tutor

Check which controls your account shows on the web.

- **Skills:** Choose Customize → Skills → Create → Create manually. If Customize is missing, look under More. Add a name, description and instructions. Personal accounts need to be 18 or older. Work and school accounts have skills in the Gemini app too.
- **Gems:** Google removed Gems for personal accounts on December 17, 2026 and [moved them to skills](https://support.google.com/gemini/answer/18560919) for you, so look under Skills before you rebuild one. Work accounts keep Gems until at least March 2027 and school accounts until at least June 2027.

For example, make an editing skill with these instructions.

Paste into: Gemini → Customize → Skills → Create → Create manually → Instructions

```markdown
Keep my tone. Return a revised draft and flag any new factual claims.
```

Next step

[Gemini Gems are now skills: 20 templates (.md downloads) →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)

## Four downloadable Gemini and skill starter templates

| Template | Best use | Download / Preview |
| --- | --- | --- |
| Saved Info Global Default | Instructions for Gemini (global answer-first tone) | [Download .md](https://agent-tune.com/resources/gemini/saved-info-concise-default.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#1-saved-info-global-default) |
| No-Fluff Search Brief skill | Skill (tight alternative to AI Overviews) | [Download .md](https://agent-tune.com/resources/gemini/gem-no-fluff-search-brief.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#2-no-fluff-search-brief-gem) |
| Senior Code Reviewer skill | Skill (bugs, auth flaws & SQL first) | [Download .md](https://agent-tune.com/resources/gemini/gem-senior-code-reviewer.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#3-senior-code-reviewer-gem) |
| Workspace GEMINI.md | `~/.gemini/GEMINI.md` or repo root | [Download .md](https://agent-tune.com/resources/gemini/gemini-md-workspace.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#4-workspace-gemini-md) |

Want all 20 templates? Open our [**20 Gemini skill & Saved Info Templates Gallery →**](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)

## Everyday chats, Gemini Live and coding

Use Instructions for Gemini for everyday habits and a skill for repeatable tasks. Keep separate coding preferences in `GEMINI.md`. To change the speaking voice, see [Gemini Live settings](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence).

## Gemini’s default personality in our tests

Across **100 fresh chats each** on Gemini 4 Neon and Gemini 4 Argon ([full Gemini study →](https://agent-tune.com/research/what-personality-type-is-gemini) · [how we tested](https://agent-tune.com/methods)), Gemini scored near the top on Conscientiousness (49.32 / 49.04 out of 50) and at the very bottom on Neuroticism (10.00). That is why untuned Gemini sounds orderly and textbook-calm unless you ask for shorter, sharper pushback:

| Measure | Gemini 4 Neon (Nov 2026, n=100) | Gemini 4 Argon (Nov 2026, n=100) | Gemini 3.1 Pro (May 2026) |
| --- | --- | --- | --- |
| MBTI | 82 INTJ · 18 ISTJ (20 tied) | 66 ISTJ · 34 INTJ (34 tied) | 100 INTJ (older scoring) |
| Big Five: Openness /50 | 44.71 | 45.05 | 46.00 |
| Big Five: Conscientiousness /50 | 49.32 (highest measured) | 49.04 | 48.30 |
| Big Five: Agreeableness /50 | 43.66 | 44.16 | 42.40 |
| Big Five: Neuroticism /50 | 10.00 (calm floor) | 10.00 | 10.10 |
| Enneagram & DISC | Type 1 (42) · 100 SC · 100 Secure | Type 5w6 (91) · 98 SC · 100 Secure | Type 1/5 · DISC C · Secure |

> **Chart — Google Gemini Personality DNA (Gemini 4 Neon, Argon & 3.1 Pro):** IPIP-50 trait spectrum highlighting Gemini 4’s near-ceiling Conscientiousness (49.0–49.3) and flat 10.0 Neuroticism floor. Gemini 4 Neon (Nov): Openness 44.7, Conscientious 49.3, Extraversion 32.0, Agreeable 43.7, Neuroticism 10.0; Gemini 4 Argon (Nov): Openness 45.1, Conscientious 49.0, Extraversion 32.5, Agreeable 44.2, Neuroticism 10.0; Gemini 3.1 Pro (May) (reported): Openness 46.0, Conscientious 48.3, Extraversion 32.5, Agreeable 42.4, Neuroticism 10.1.

Gemini pairs high structure (48.3–49.3/50 Conscientiousness) with steady calm (10.0–10.1 Neuroticism).

For flattery, rule-following and writing results, see [Gemini behavior statistics](https://agent-tune.com/stats/gemini).

## Questions people ask

### Where are Gemini’s custom instructions?

On the web, go to Settings → Personal Intelligence → Instructions for Gemini. In the phone app, tap Menu, then your profile picture, then Personal Intelligence → Instructions for Gemini. Choose Add, enter your rules and choose Submit. Google says all users can add them.

### What is GEMINI.md in Gemini CLI?

GEMINI.md is the Markdown rules file read by Gemini CLI and Code Assist. Put personal tone preferences in ~/.gemini/GEMINI.md and shared team rules in the repo root GEMINI.md.

### Where did my Gems go?

Google removed Gems for personal accounts on December 17, 2026 and recreated them as skills. Look for Customize in the Gemini web sidebar, then open Skills. Work accounts keep Gems until at least March 2027 and school accounts until at least June 2027.

### What personality type does Gemini test as by default?

Across 100 fresh chats each, Gemini 4 Neon tested as 82 INTJ / 18 ISTJ (49.3/50 Conscientiousness) and Gemini 4 Argon tested as 66 ISTJ / 34 INTJ (49.0/50), both at the 10.0 Neuroticism floor.

## What changed

- December 29, 2026 Checked the Instructions and skill steps against Google’s help pages and updated who can use skills. Corrected skills for work and school accounts, which have them now.

- December 22, 2026 Put four finished rules first, with a question to test them. Added how long Google keeps your instructions and that old Gems were moved automatically.

- December 21, 2026 Google removed personal Gems on December 17, 2026. Replaced the Gems steps with the skill steps and the work and school dates.

- December 12, 2026 Updated the settings path and added the transition from Gems to skills.

- December 3, 2026 Simplified mobile/web menu paths, merged duplicate surface lists, and placed the starter prompt before the template table.

- November 5, 2026 First published covering Gemini Saved info, custom Gems, and GEMINI.md in Gemini CLI.

## Sources

- [Gemini help](https://support.google.com/gemini/answer/16598625?hl=en)

- [AgentTune Research: What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)

- [Google help on the transition from Gems to skills](https://support.google.com/gemini/answer/18560919)

- [Google help: create and manage skills](https://support.google.com/gemini/answer/17094296)

- [Google Workspace help: About the transition from Gems to skills](https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills)

## Keep going

- [20 Templates: Gemini Gems are now skills: 20 templates (.md downloads)](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)
- [Voice: Change Gemini Live voices on Android and iPhone](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
- [Search: Google AI Overview vs. Gemini tone settings](https://agent-tune.com/guides/google-ai-overview-gemini-tone-settings)
