# Perplexity Projects (formerly Spaces) custom instructions: setup, citation rules & 5 templates.

> Answer: Put everyday tone and formatting rules in Perplexity Settings → Personalization → Custom instructions, and put source-quality rules (primary docs first, publication dates, conflict flags, and table formats) in a Project's instructions: open the project, then See all settings → General → Instructions (up to 8,000…

Source: https://agent-tune.com/guides/perplexity-spaces-custom-instructions
[Guides](https://agent-tune.com/guides/) / Guide · Perplexity Projects

Put everyday tone and formatting rules in Perplexity Settings → Personalization → Custom instructions, and put source-quality rules (primary docs first, publication dates, conflict flags, and table formats) in a Project's instructions: open the project, then See all settings → General → Instructions (up to 8,000 characters). Perplexity used to call Projects Spaces.

[Personal or Project?](https://agent-tune.com/guides/perplexity-spaces-custom-instructions#profile-vs-spaces) · [Five Project templates](https://agent-tune.com/guides/perplexity-spaces-custom-instructions#five-space-templates)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 21, 2026 · [Perplexity help ↗](https://www.perplexity.ai/help-center/en/articles/10352961-what-are-projects)

## Paste this into a Perplexity Project

Paste into: Perplexity → Projects → [Your Project] → Settings → General → Instructions · limit 8,000 characters

```markdown
## Search & Synthesis Rules

- Prefer primary documentation, standards bodies and official changelogs over blog rewrites.
- Put a publication or last-updated date next to every time-sensitive claim.
- Start with a two-sentence verdict, then the evidence with inline citations.
- When sources disagree or evidence is missing, state the conflict instead of forcing agreement.
```

1. Open the project, then **See all settings → General → Instructions**.
2. Paste the rules. A Project allows up to 8,000 characters.
3. Save. Everyday tone and formatting rules go in **Settings → Personalization → Custom instructions** instead.
4. Open a new thread inside that Project.

Test it: ask this, expect that

```markdown
What changed in the most recent release of a library I use? Cite your sources.
```

**Expect:** a two-sentence verdict first, a date beside each claim, and any source conflict stated.

## Personal custom instructions vs. Perplexity Project instructions.

| Setting location | Where to find it | Scope & limit | What works best here |
| --- | --- | --- | --- |
| Personal custom instructions | Settings → Personalization → Custom instructions | Account-wide across general searches | Role context, plain prose preference, citation density, and no filler intros |
| Project instructions | Project → See all settings → General → Instructions | Threads inside that Project (≤8,000 chars) | Source authority rules, date filters, and comparison table schemas |
| Project Files & Web toggle | Project sidebar (Files & Web toggles) | Retrieval mix inside that Project | Restricting answers to uploaded PDFs/notes or blending with live web search |

Because Perplexity synthesizes live search snippets, rules that tell it how to handle conflicting or missing sources improve answers far more than vague tone adjectives.

Next step

[Instruction Checker (catch conflicting rules) →](https://agent-tune.com/tools/instruction-checker)

## 5 copy-paste Perplexity Project instruction templates.

### 1. Verified Evidence & Citation-First Baseline (Great for personal custom instructions too)

Paste into: Perplexity → Projects → [Your Project] → Settings → General → Instructions · limit 8,000 characters

```markdown
## Search & Synthesis Rules

- Prioritize primary documentation, peer-reviewed papers, standards bodies, and official changelogs over blog rewrites or SEO listicles.
- Always include publication or last-updated dates next to time-sensitive claims.
- Lead with a 2-sentence direct verdict, then show key evidence with inline citations.
- When sources disagree or evidence is missing, summarize the conflict explicitly instead of forcing consensus.
```

### 2. Technical Documentation & API Verifier

```markdown
## Scope: Software & APIs

- Restrict syntax, CLI flags, and SDK recommendations to current official docs; ignore deprecated snippets.
- Cite the exact doc page and version number for every command or configuration key.
- Highlight breaking changes or platform-specific caveats (macOS vs Linux, client vs server) upfront.
```

### 3. Competitive Market & Pricing Matrix Builder

```markdown
## Output Schema: Product Comparison

- Summarize differences in a comparison table first (Vendor, Model/Tier, Current Price, Hard Limits, Verified Date).
- Flag any unverified or behind-sales-wall pricing as &ldquo;Not publicly listed&rdquo; rather than estimating.
- Keep qualitative commentary strictly proportional to cited user or benchmark evidence.
```

### 4. Peer-Reviewed Clinical & Science Reader

```markdown
## Scientific Rigor Rules

- Distinguish randomized controlled trials, observational cohorts, preprints, and press releases in every summary.
- State sample size (n), comparator group, and major limitations alongside headline effect sizes.
- Never extrapolate animal or in-vitro findings into human clinical advice.
```

### 5. Local Code & File-Grounded Project

```markdown
## File-First Grounding

- Check uploaded Project files before pulling external web context.
- Quote file names or headings when referencing internal policies, briefs, or research exports.
- Ask for clarification before assuming missing figures across uploaded tables.
```

## Three tweaks that cut Perplexity fluff and stale citations.

- **Ban guessing:** Add “If no primary source confirms a number or date, write ‘Not verified in retrieved sources.’”
- **Show disagreements:** Tell Perplexity to flag conflicts instead of smoothing them over ([pushback rules →](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)).
- **Keep rules tight:** Spot rule conflicts with the [Instruction Checker](https://agent-tune.com/tools/instruction-checker), or build a tone block in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator).

## Questions people ask

### Where do I put custom instructions in Perplexity Projects (formerly Spaces)?

Open a project, choose See all settings → General, and paste your source and format rules into Instructions (up to 8,000 characters). They apply to new threads in that Project.

### Do Project instructions override my personal custom instructions?

Project instructions narrow how a specific Project searches and formats answers, while your personal custom instructions set your general background and default tone.

### How do I stop Perplexity from citing thin SEO blogs?

Add a source rule prioritizing official docs, standards, filings, and peer-reviewed papers over secondary blogs, and ask for dates next to claims.

### Can I use MBTI, DISC, or Enneagram tunings in Perplexity?

Yes—pair any short style block from our library with Project citation rules so you control both writing cadence and source quality.

## What changed

- December 21, 2026 Perplexity renamed Spaces to Projects. Raised the instructions limit from 4,000 to 8,000 characters, replaced the AI Profile path with Settings → Personalization → Custom instructions, and added Perplexity's help pages as sources.

- December 3, 2026 Added the 4,000-character Space instructions cap to the setup table and updated tool links.

- November 16, 2026 First published covering Perplexity Profile AI vs Space Custom Instructions and 5 templates tuned for primary-source retrieval.

## Sources

- [Perplexity Help Center: What are Projects?](https://www.perplexity.ai/help-center/en/articles/10352961-what-are-projects)

- [Perplexity Help Center: Account settings](https://www.perplexity.ai/help-center/en/articles/10352993-account-settings)

- [AgentTune: How to Give Your AI a Personality](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)

- [AgentTune: AI Custom Instructions Character Limits (2026)](https://agent-tune.com/guides/ai-custom-instructions-character-limits)

## Keep going

- [Tool: Instruction Checker (catch conflicting rules)](https://agent-tune.com/tools/instruction-checker)
- [Reference: AI custom instructions character limits & templates](https://agent-tune.com/guides/ai-custom-instructions-character-limits)
- [Guide: How to stop AI sycophancy & make AI push back](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)
