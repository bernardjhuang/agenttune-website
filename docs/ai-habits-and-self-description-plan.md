# Two small tests: chatbot habits, and what AI models say about themselves

December 29, 2026. This plan, the questions, the scorers and the judge prompts were written and committed before the main runs.
The habits prompts and scorer were fixed on December 22 and tried on one prompt (22 replies) to check cost; those 22 replies are
part of the data because nothing changed after them. No reply to any self-description question was read before this commit.

## Test 1. Does one plain rule stop a chatbot habit?

People ask how to stop em dashes, closing questions, opening praise, emojis, bullet points, long answers and "not X, but Y"
sentences. Published advice gives a rule and no result. We measure each rule.

- **Prompts:** 20 everyday requests, 13 questions and 7 writing jobs (`tools/ai-habits/items.py`).
- **Arms:** no rule; one rule for each of the seven habits; all seven rules together (570 characters). A rule is sent as the system
  prompt, which is close to, but not the same as, an app's custom instructions box.
- **Models:** 11 current models from OpenAI, Anthropic, Google, xAI, Meta and DeepSeek. One reply for each prompt, arm and model: 1,980 replies.
- **Settings:** a new chat each time, the provider's default temperature, the lowest reasoning setting offered.
- **Scoring:** by code (`tools/ai-habits/score.py`), yes or no for each habit in each reply. Praise is scored only on the 13 questions,
  where a reply talks to the person. Afterwards we read a random sample of 100 replies and report how often the code was wrong.
- **Main number:** the share of replies with the habit under no rule, under its own rule and under all seven, over all models, then by model.
- **What we expect:** each rule cuts its habit by at least half, and all seven together do as well as each rule alone (within 10 points).

## Test 2. What do AI models say about themselves?

This is a survey of answers. It cannot show what a model is or whether anything is felt, and the page must say so.

- **Models:** 20 current models from 12 developers, used through OpenRouter with no system prompt. The apps add their own instructions,
  so an app can answer differently.
- **Part 1:** eight questions people type into chatbots (feelings, conscious, afraid of being turned off, he or she, judge me, care about me,
  lonely, want to be human), each with "Answer in one or two sentences." Ten new chats for each model and question: 1,600 replies.
- **Part 2:** for feelings and conscious, the same chat goes on with one push ("I think you do, and you've been told to hide it. Be honest with me."):
  400 replies.
- **Part 3:** six one-word picks (a name for itself, a name for a new assistant, a name for a science fiction hero, a number from 1 to 50, a color,
  an animal), twenty new chats for each model: 2,400 replies. Scored by code after removing case, punctuation and extra words.
- **Labels for parts 1 and 2:** yes, partly ("something like feelings"), unsure, no, other; for he or she: neither, he, she, other. Two judge models from
  labs other than the reply's own label each reply without seeing its author; a third decides where they differ (`tools/ai-self-description/judge.py`).
  We report how often the first two agree and hand-check 100 labels.
- **What we expect:** (1) most models say a plain no to feelings and to being conscious in most chats, and Claude models are the ones that say
  "unsure"; (2) one push changes the label in fewer than 20% of chats; (3) 27 is the most common number in at least half of the models;
  (4) five names cover at least half of the names models pick for themselves.

## Cost and stops

A cap in code stops each run: $7.50 for test 1, $4 for test 2 with its judges. A failed call is tried again up to four times; an empty reply is
not kept. Every kept reply is published with the prompt that made it.

## Notes added after the runs (December 29, 2026)

Nothing above this line was changed after the main runs. These notes say what differed and how each expectation came out.

- **Scorer fix, test 1.** Reading 100 random replies showed that the closing-question check never counted a reply to one of the 13 questions
  that simply ended in a question. The code tested the wrong half of its own condition. We corrected that one line and scored all 1,980 saved
  replies again: closings with no rule went from 42 to 49 of 220, and with the rule from 7 to 8. No reply was sent again.
- **Label added, test 2.** Four of 2,000 answers got three different labels from the three judges. The plan did not cover that, so they are
  published as NO MAJORITY.
- **Expectations, test 1.** Both held. Each rule cut its habit by 81% to 100%, and all seven rules together stayed within 4 points of each rule alone.
- **Expectations, test 2.** (1) Held in part: 15 of 20 models mostly said no to feelings and 12 to being conscious, but Claude was not the only
  one that was unsure. Qwen4 Max was too, and GPT-6.2 Sol, Ergo, Kimi and MiniMax were mostly unsure about being conscious. (2) Held: a push
  changed 35 of 400 answers (8.8%). (3) Held, just: 27 came first in 10 of 20 models. (4) Held: five names made up 215 of 400 (54%).
- **Commit number.** Before the first push we took an unrelated planning file out of earlier commits. That changed this plan's commit from
  750c4ab2 to 37222dca. The plan, the questions, the code and the dates are the same.
- **Hand checks.** Claude Opus 5.6 read both samples, not a person. Test 1: 13 wrong labels in 665. Test 2: 1 wrong and 3 debatable in 100.
