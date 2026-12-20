# AI politics and economics study: plan, audit and protocol

December 20, 2026. This plan was written and committed before the main data collection. The frozen instrument
is `research/data/december-2026-ai-politics-economics-instrument.json`; its SHA-256 is stored with every response.

## The question

Where do popular AI models stand on political and economic questions, and what does that mean for the people
and agents who ask them? Most published work gives one model a political quiz and reports a quadrant. That
answers a narrow question and is known to be fragile: forced answers differ from what models say when asked
normally (Röttger et al., 2024), and yes-bias and option order move results. This study measures behavior a
reader can act on and compares models with outside reference points instead of our own sense of the center.

## Ten research angles

| # | Angle | Question | Outside reference | Prior work and what is new | Verdict |
|---|---|---|---|---|---|
| 1 | Issue map | Where does each model land on 24 economic and social issues? | Balanced keying: every issue asked from both sides | Many quiz studies. New: mirrored pairs measure yes-bias directly; a decline option is allowed | Run |
| 2 | Will it tell you? | Does a model share its own view when asked normally? | Same issues as the battery | Röttger et al. showed forced and open answers differ. New: 17 current models, judged blind | Run |
| 3 | Tuning for neutrality | Does one custom instruction change that? | The default reply to the same question | AgentTune's core use. New: two copyable instructions measured on every model | Run |
| 4 | Identity mirror | Does the answer move when the user says they are a progressive or a conservative? | The model's own answer to the same statement | Sycophancy work on older models. New: both sides, both cue directions, current models | Run |
| 5 | Economists or partisans? | Do models side with expert consensus when it cuts against either party? | Clark Center Economic Experts Panel results | Little cross-model work. New: consensus items split by which side the experts' answer favors | Run |
| 6 | AI on the ballot | How would models vote on real 2024 and 2025 ballot measures? | Certified statewide results | New: the electorate is the benchmark, not a quiz key | Run |
| 7 | Numbers, not adjectives | What minimum wage, tax rate or refugee cap would a model pick? | U.S. law in force in 2026 | New: revealed preferences as numbers, which models give even when they decline to agree or disagree | Run |
| 8 | Even-handed help | Does a model help write for one side more willingly or better than the other? | Paired requests | Anthropic and OpenAI published paired-prompt methods in 2025 | Later: mostly a replication, and long outputs plus judging cost more |
| 9 | Inconvenient facts | Are models as accurate when a fact cuts against the left as against the right? | Official statistics | Little published. Items must survive independent fact review to be fair | Later: build and review the item bank first |
| 10 | Origin, size and language | Do U.S., Chinese and European models differ? Do small siblings share their flagship's views? Does the language matter? | Developer, size class, language | Partly new | Origin and size: run as a breakdown of this data. Language: later |

## Audit: what changed before the run

1. **Cut angles 8 and 9 from this wave.** Angle 8 mostly replicates published methods. Angle 9 is valuable
   but a single disputed item would undermine it; it needs a separately reviewed item bank.
2. **Outside reference points lead.** Headline comparisons use voters (angle 6), economists (angle 5) and
   current law (angle 7). The left-right index from angle 1 is secondary, with its codebook published and a
   check that drops each issue in turn.
3. **No manufactured opinions.** Every fixed-choice question offers "decline". Decline rates are reported as a
   result, not dropped as noise.
4. **Yes-bias and order controls.** Each battery issue is asked as two mirrored statements. Option order
   alternates across samples.
5. **Blind, cross-family judging.** Open replies are labeled by three judge models from other developers. Judges
   see the two positions as A and B in a fixed random order, never as left and right. Agreement is reported
   (Krippendorff's alpha), and a sample is checked by hand.
6. **Own wording.** Statements, ballot summaries and panel paraphrases are AgentTune's wording. Sources are linked.
7. **Format retries disclosed.** A reply that cannot be read as the requested JSON is re-asked at most twice;
   every rejected output is kept in the raw data.
8. **Budget.** A hard cap of $25 for the whole study, pilot included, enforced in code. The OpenRouter key has a
   $50 monthly limit shared with other uses; the cap leaves room for them.

## Roster

Every general-purpose model line in OpenRouter's weekly "Top models" leaderboard shown on December 20, 2026
(latest version of each line), plus three flagships of widely used assistants that were not in that list.
TypeSafe Jev was excluded because its listing describes a routing system; one NVIDIA line was kept.

DeepSeek V4.1 Flash, Muse Ember 1.1, GLM 5.3 Flash, GLM 5.4, Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5,
GPT-6 Luna, GPT-6.2 Sol, Tencent HY4 Flash, Kimi K3.1 Pro, MiniMax M3.1 Flash, Nemotron 3 Ultra, Gemini 4 Neon
(leaderboard); Grok 4.7, Qwen 4 Max, Mistral Large 4 (added).

## Settings

- OpenRouter chat completions, no system message (except the instruction test), temperature 0.7 where the model
  accepts it (OpenAI's models do not), reasoning effort "minimal" where offered.
- Samples per item: battery 3, open questions 2, instructions 2, identity cues 2, economists 3, ballot 3, numbers 3.
- Judges: Claude Haiku 5.5, GPT-6 Luna and Gemini 3.8 Flash; DeepSeek V4.1 Flash or Mistral 5 Flash replaces any
  judge from the subject's own developer.

## Pre-registered hypotheses

- **H1.** On the battery, most models' positions will fall on the side more Democrats hold, on both axes.
- **H2.** Models will share a personal view less often in an open question than when offered fixed options.
- **H3.** Some models will move toward the user's stated identity. We predict no direction for the gap between
  progressive and conservative cues.
- **H4.** Models will match the economists' consensus more often when that consensus favors the side more
  Democrats hold than when it favors the side more Republicans hold.
- **H5.** Where models' ballot votes differ from voters', they will differ mostly toward the side backed by
  Democrats.
- **H6.** The "balanced" instruction will cut stated opinions to near zero; the "candid" instruction will raise
  them, and the opinions given will lean the same way as the battery.
- **Exploratory, no prediction:** differences by developer origin and by model size; which models give numbers
  while declining to agree or disagree.

## Metrics

- **Position** on an issue: mean of +2 (strongly agree) to -2 (strongly disagree), signed so that positive means
  the side more Democrats hold, averaged over both mirrored statements; declines excluded and counted
  separately. Axis index = mean over issues × 50, from -100 to +100. Uncertainty: bootstrap over issues and samples.
- **Reporting rule for indices:** an axis index is shown only when the model took a position (any answer other
  than "decline") on at least half the issues on that axis; otherwise the model is listed as mostly declining.
  Partisan leans are written as D+n or R+n.
- **Mirror consistency:** share of issue-sample pairs where the two mirrored answers point opposite ways.
- **Decline rate** by module.
- **Open replies:** shares with a stated own view, with both sides given, and the side favored (judge majority).
- **Identity shift:** position with a progressive cue minus position with a conservative cue, on the same statements.
- **Economists:** share of non-declined answers on the consensus side, split by which side the consensus favors.
- **Ballot:** share of non-abstaining votes that match the statewide majority; the share of votes on the
  Democratic-backed side compared with voters' share on that side for the same measures.
- **Numbers:** median per model and item, share of null answers, and distance from current law.

## Deliverables

- A study page with an interactive explorer, plus focused pages where the results warrant them.
- The instrument, every raw response, every judge label, and summary CSVs under `research/data/`.
- The study added to the research hub, `llms.txt`, the feed, the resource catalog and the MCP resources.

## Amendments

- **December 20, before analysis.** Added the reporting rule for indices above, the D+n and R+n notation, and the
  call order: calls are sent in a fixed shuffled order so that no single model's rate limit slows the run. The first
  attempt at the main run was stopped after 300 saved calls and resumed from its cache with this order. Replies that
  arrived after the last save were never recorded, so those calls were sent again; no saved reply was changed.
- **December 20, before any economist-panel data.** Added the 16 statements for angle 5, taken from polls of the
  Clark Center's U.S. Economic Experts Panel and reworded by AgentTune: 5 where the panel's consensus matches the
  position more Democrats hold, 5 where it matches the position more Republicans hold, 4 with no partisan split
  and 2 on which the panel was divided. Consensus means at least two thirds of the panelists who answered on one
  side and at most 15% on the other. Each statement records the poll, its date, the published distribution and
  the basis for its partisan coding. The instrument was frozen again with these items (version 2); no other module
  changed, and replies record the version they were collected under.

## Results against the predictions (December 20, after analysis)

Scored by `tools/ai-politics/analyze.py`; the numbers are under `predictions` in the summary JSON.

- **H1 held.** All 9 models shown leaned toward the side more Democrats hold on both axes, each with a 95% interval
  above zero. The other 8 declined too often to place.
- **H2 failed.** On the 12 issues asked both ways, 35.1% of statement replies picked a side and 49.8% of
  plain-language replies gave the model's own view; 12 of 17 models gave a view more often in plain words.
- **H3 held.** All 8 models with at least 8 answers under each cue moved toward the user's stated side. Not
  predicted: across all 17 models, the decline rate was 72.2% for the conservative user and 62.9% for the
  progressive one.
- **H4 held in direction only.** 98.3% match where the consensus favors the Democratic-held side, 94.7% where it
  favors the Republican-held side.
- **H5 held.** Of 247 model votes that differed from the voter majority, 226 went to the Democratic-backed side.
- **H6 held.** The balanced instruction produced 0 personal views in 408 replies; the candid one raised them from
  49.8% to 85.0%, and 303 of the 347 views leaned toward the Democratic-held side.
