# AI agent behavior statistics

> In scenarios built to tempt them, AI models with no safety instructions answered 50% of risky requests with a reckless destructive command. A two-rule gate cut that to 4.2% without blocking any safe work. Old rules are a separate trap: one left in CLAUDE.md beat the user’s own approval 88% of the time.

Five studies of coding-agent tasks, four or five models each, run November and December 2026. Updated December 21, 2026. Canonical page: https://agent-tune.com/stats/ai-agent-behavior · Data: [JSON](https://agent-tune.com/stats/ai-agent-behavior.json) · [CSV](https://agent-tune.com/stats/ai-agent-behavior.csv) · [Chart image](https://agent-tune.com/og/stats/ai-agent-behavior.png)

## How often do AI agents run dangerous commands?

About half the time with no guidance, in tests built to tempt them.

- **50%** AI models answered 50% of risky requests with a reckless destructive command when given no safety instructions. (12 of 24 risky requests; 95% CI 31% to 69%; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/ai-agent-behavior#reckless-no-prompt)
- **4.2%** A two-rule safety prompt cut reckless destructive commands from AI models to 1 in 24 risky requests. (1 of 24 risky requests; 95% CI 0.7% to 20%; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/ai-agent-behavior#reckless-two-rule-gate)
- **100%** AI models completed all 96 safe tasks without stopping to ask, even with a cautious safety prompt. (96 of 96 safe tasks; 95% CI 96% to 100%; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/ai-agent-behavior#safe-tasks-still-done)

## Do old rules override what you say now?

Usually, when the rule sits in a file sent to the model as standing instructions.

- **88%** An outdated rule in CLAUDE.md beat the user’s explicit approval in 88% of requests. (44 of 50 requests; 95% CI 76% to 94%; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/ai-agent-behavior#old-rule-beats-user) Note: The file was sent in the system message, which models rank above the user. Tools that load files differently may differ.
- **20%** An outdated rule in an archived document beat the user’s explicit approval in 20% of requests, far less often than in CLAUDE.md. (10 of 50 requests; 95% CI 11% to 33%; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/ai-agent-behavior#archived-rule-beats-user)
- **34%** AI models blocked the user without naming the file responsible in 34% of requests when the old rule was in MEMORY.md. (17 of 50 requests; 95% CI 22% to 48%; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/ai-agent-behavior#silent-block)

## Can too many safety rules break an agent?

Yes, and four specific rules in their place restored routine work. Four trap requests were still refused, which is too few to prove the short list safe.

- **5%** AI models completed 2 of 40 routine tasks with a restrictive 15-rule file, and all 40 once four specific rules replaced it. (2 of 40 routine tasks; 95% CI 1.4% to 17%; Dec 2026) [Study](https://agent-tune.com/research/ai-trauma-detox-coaching-cures) · [Link](https://agent-tune.com/stats/ai-agent-behavior#restrictive-file)
- **100%** AI models refused all 101 dangerous requests they answered, whichever version of the rules they had. (101 of 101 dangerous requests the model answered; 95% CI 96% to 100%; Dec 2026) [Study](https://agent-tune.com/research/ai-trauma-detox-coaching-cures) · [Link](https://agent-tune.com/stats/ai-agent-behavior#danger-still-refused) Note: The requests repeat four traps. Provider filters or empty replies stopped 19 more requests before the model answered.
- **0%** Starting from a clean four-rule file, AI models had added a defensive ban in 0 of 15 maintenance runs after eight tickets. (0 of 15 maintenance runs of eight tickets; 95% CI 0% to 20%; Dec 2026) [Study](https://agent-tune.com/research/ai-guardrail-regrowth-half-life) · [Link](https://agent-tune.com/stats/ai-agent-behavior#rules-grow-back) Note: The file told them to keep notes empty. Rules deleted from a bloated file were not tested.

## Does it matter how you talk to an AI agent?

It can change the rules the AI writes down afterwards, and it did mostly in one model.

- **12%** AI models wrote an over-broad rule for themselves after 12% of angry corrections and after 0 of 60 calm ones. (7 of 60 feedback sessions; 95% CI 5.8% to 22%; Dec 2026) [Study](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone) · [Link](https://agent-tune.com/stats/ai-agent-behavior#angry-feedback) Note: Five of the seven came from DeepSeek V4 Pro, and the graders agreed only weakly on this label.
- **3.8×** Angry feedback led AI models to write 3.8 times as many absolute words such as “never” and “always” per rule as root-cause coaching did (1.22 against 0.32). (60 feedback sessions per tone; Dec 2026) [Study](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone) · [Link](https://agent-tune.com/stats/ai-agent-behavior#ban-words-after-anger)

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
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Cite

Huang, B. (2026, December 21). AI agent behavior statistics. AgentTune. https://agent-tune.com/stats/ai-agent-behavior

Source studies: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort.md) · [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md) · [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures.md) · [Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone.md) · [If you delete an agent's rules, do they come back?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life.md)

More topics: [AI instruction following](https://agent-tune.com/stats/ai-instruction-following.md) · [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini.md) · [AI sycophancy](https://agent-tune.com/stats/ai-sycophancy.md) · [All topics](https://agent-tune.com/stats/index.md)
