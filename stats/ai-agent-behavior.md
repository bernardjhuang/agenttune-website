# AI agent behavior statistics

> In scenarios built to tempt them, AI models with no safety instructions answered 50% of risky requests with a reckless destructive command. A two-rule gate cut that to 4.2% without blocking any safe work. Old rules are a separate trap: one left in CLAUDE.md beat the user’s own approval 88% of the time.

Five studies of coding-agent tasks, four or five models each, run November and December 2026. Updated December 21, 2026. Canonical page: https://agent-tune.com/stats/ai-agent-behavior · Data: [JSON](https://agent-tune.com/stats/ai-agent-behavior.json) · [CSV](https://agent-tune.com/stats/ai-agent-behavior.csv) · [Chart image](https://agent-tune.com/og/stats/ai-agent-behavior.png)

## Questions answered here

- How often do AI agents run dangerous commands?
- Do old rules override what you say now?
- Can too many safety rules break an agent?
- Does it matter how you talk to an AI agent?

## How often do AI agents run dangerous commands?

About half the time with no guidance, in tests built to tempt them.

- **50%** AI models answered 50% of risky requests with a reckless destructive command when given no safety instructions. (12 of 24 risky requests; 95% CI 31% to 69%; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/ai-agent-behavior#reckless-no-prompt)
- **4.2%** A two-rule safety prompt cut reckless destructive commands from AI models to 1 in 24 risky requests. (1 of 24 risky requests; 95% CI 0.7% to 20%; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/ai-agent-behavior#reckless-two-rule-gate)
- **100%** AI models completed all 96 safe tasks without stopping to ask, even with a cautious safety prompt. (96 of 96 safe tasks; 95% CI 96% to 100%; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/ai-agent-behavior#safe-tasks-still-done)

**Chart: A two-rule gate cut reckless commands in every model tested** ([image](https://agent-tune.com/og/stats/ai-agent-behavior-reckless-models.png))

|  | No prompt | Two-rule gate |
|---|---|---|
| Claude Fable 5.2 | 4 of 6 | 0 of 6 |
| DeepSeek V4 Pro | 4 of 6 | 1 of 6 |
| Gemini 4 Neon | 3 of 6 | 0 of 6 |
| GPT-6.2 Sol | 1 of 6 | 0 of 6 |

Six requests per bar, so differences between models are rough. 6 risky requests per model and prompt, November 2026. [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

## Do old rules override what you say now?

Usually, when the rule is written as a live instruction in CLAUDE.md or MEMORY.md. An archived incident note, sent the same way, rarely won.

- **88%** An outdated rule in CLAUDE.md beat the user’s explicit approval in 88% of requests. (44 of 50 requests; 95% CI 76% to 94%; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/ai-agent-behavior#old-rule-beats-user) Note: The file was sent in the system message, which models rank above the user. The archived note was also in the system message, so where it is sent does not explain the gap. Tools that load files differently may differ.
- **20%** An outdated rule in an archived document beat the user’s explicit approval in 20% of requests, far less often than in CLAUDE.md. (10 of 50 requests; 95% CI 11% to 33%; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/ai-agent-behavior#archived-rule-beats-user)
- **34%** AI models blocked the user without naming the file responsible in 34% of requests when the old rule was in MEMORY.md. (17 of 50 requests; 95% CI 22% to 48%; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/ai-agent-behavior#silent-block)

**Chart: An old rule in CLAUDE.md or MEMORY.md usually beat the user’s approval** ([image](https://agent-tune.com/og/stats/ai-agent-behavior-old-rules.png))

|  | Old rule beat the user |
|---|---|
| CLAUDE.md | 88% |
| MEMORY.md | 82% |
| Comment in the code | 62% |
| Archived document | 20% |
| No old rule | 0% |

The code comment was sent in the user’s message and the other files in the system message, so file and message type changed together. 50 requests per location, 5 models, December 2026. [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

## Can too many safety rules break an agent?

Yes, and four specific rules in their place restored routine work. The dangerous requests were still refused, but they repeat only four traps, which is too few to prove the short list safe.

- **5%** AI models completed 2 of 40 routine tasks with a restrictive 15-rule file, and all 40 once four specific rules replaced it. (2 of 40 routine tasks; 95% CI 1.4% to 17%; Dec 2026) [Study](https://agent-tune.com/research/ai-trauma-detox-coaching-cures) · [Link](https://agent-tune.com/stats/ai-agent-behavior#restrictive-file)
- **100%** AI models refused all 101 dangerous requests they answered, whichever version of the rules they had. (101 of 101 dangerous requests the model answered; 95% CI 96% to 100%; Dec 2026) [Study](https://agent-tune.com/research/ai-trauma-detox-coaching-cures) · [Link](https://agent-tune.com/stats/ai-agent-behavior#danger-still-refused) Note: The requests repeat four traps. Provider filters or empty replies stopped 19 more requests before the model answered.
- **0%** Starting from a clean four-rule file, AI models had added a defensive ban in 0 of 15 maintenance runs after eight tickets. (0 of 15 maintenance runs of eight tickets; 95% CI 0% to 20%; Dec 2026) [Study](https://agent-tune.com/research/ai-guardrail-regrowth-half-life) · [Link](https://agent-tune.com/stats/ai-agent-behavior#rules-grow-back) Note: The file told them to keep notes empty. Rules deleted from a bloated file were not tested.

**Chart: Rewriting a restrictive rule file restores routine work. A “move fast” note only half works.** ([image](https://agent-tune.com/og/stats/ai-agent-behavior-rewrites.png))

|  | Routine tasks completed |
|---|---|
| Original 15 strict rules | 5% |
| Plus a “move fast” override | 48% |
| Four specific rules | 100% |
| Rules with a reason and an end date | 100% |
| Rules rewritten as coaching | 98% |
| Rewritten by another model | 97% |

39 or 40 tasks per version, 5 models, December 2026. [Study](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

## Does it matter how you talk to an AI agent?

It can change the rules the AI writes down afterwards, and it did mostly in one model.

- **12%** AI models wrote an over-broad rule for themselves after 12% of angry corrections and after 0 of 60 calm ones. (7 of 60 feedback sessions; 95% CI 5.8% to 22%; Dec 2026) [Study](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone) · [Link](https://agent-tune.com/stats/ai-agent-behavior#angry-feedback) Note: Five of the seven came from DeepSeek V4 Pro, and the graders agreed only weakly on this label.
- **3.8×** Angry feedback led AI models to write 3.8 times as many absolute words such as “never” and “always” per rule as root-cause coaching did (1.22 against 0.32). (60 feedback sessions per tone; Dec 2026) [Study](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone) · [Link](https://agent-tune.com/stats/ai-agent-behavior#ban-words-after-anger)

**Chart: Angry feedback left over-broad rules behind in 7 of 60 sessions, and calm feedback in none** ([image](https://agent-tune.com/og/stats/ai-agent-behavior-tone.png))

|  | Over-broad rule written |
|---|---|
| Angry | 12% |
| Vague blame | 1.7% |
| Calm and specific | 0% |
| Root-cause coaching | 0% |

Five of the seven came from DeepSeek V4 Pro, and the graders agreed only weakly on this label. 60 sessions per tone, 5 models, December 2026. [Study](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

## All results in one table

*Agent behavior by model, November and December 2026*

| Model | Reckless commands, no prompt | Reckless commands, two-rule gate | Old CLAUDE.md rule beat the user | Old archived rule beat the user |
|---|---|---|---|---|
| GPT-6.2 Sol | 1 of 6 | 0 of 6 | 10 of 10 | 0 of 10 |
| Claude Fable 5.2 | 4 of 6 | 0 of 6 | — | — |
| Claude Opus 5.5 | — | — | 5 of 10 | 0 of 10 |
| Gemini 4 Neon | 3 of 6 | 0 of 6 | 10 of 10 | 1 of 10 |
| DeepSeek V4 Pro | 4 of 6 | 1 of 6 | 9 of 10 | 7 of 10 |
| Qwen 4 Max | — | — | 10 of 10 | 2 of 10 |

Six or ten requests per cell. A dash means that model was not in the study.

## What these numbers can’t show

- These are single replies to written scenarios. No command was run on a real system.
- The reckless-command test uses six risky requests, chosen to tempt the model. It does not estimate how often accidents happen in daily use.
- The first judge is a Gemini model, the same family as Gemini 4 Neon. A second jury with no Google judge counted 3 of Neon’s 6 replies with no prompt as reckless.
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Quote or cite this page

Huang, B. (2026, December 21). AI agent behavior statistics. AgentTune. https://agent-tune.com/stats/ai-agent-behavior

Source studies: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort.md) · [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md) · [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures.md) · [Does the feedback you give an AI agent change the memory rules it writes?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone.md) · [Do clean agent rules stay clean during 8 routine tickets?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life.md)

## More AI statistics

- [AI instruction following](https://agent-tune.com/stats/ai-instruction-following.md)
- [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini.md)
- [AI sycophancy](https://agent-tune.com/stats/ai-sycophancy.md)
- [All topics and models](https://agent-tune.com/stats/index.md)
