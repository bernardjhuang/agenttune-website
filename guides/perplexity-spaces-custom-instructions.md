Source: https://agent-tune.com/guides/perplexity-spaces-custom-instructions
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
[Guides](https://agent-tune.com/guides/) / Guide · Perplexity Spaces

# Perplexity Spaces custom instructions: setup, citation rules & 5 templates.

Put everyday tone and formatting rules in Perplexity Settings → AI Profile, and put source-quality rules (primary docs first, publication dates, conflict flags, and table formats) inside each Space's Instructions box (up to 4,000 characters).

[Profile or Space?](https://agent-tune.com/guides/perplexity-spaces-custom-instructions#profile-vs-spaces) · [Five Space templates](https://agent-tune.com/guides/perplexity-spaces-custom-instructions#five-space-templates)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 3, 2026 · [AgentTune ↗](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)

## Paste this into a Perplexity Space

Paste into: Perplexity → Spaces → [Your Space] → Instructions · limit 4,000 characters

```markdown
## Search & Synthesis Rules

- Prefer primary documentation, standards bodies and official changelogs over blog rewrites.
- Put a publication or last-updated date next to every time-sensitive claim.
- Start with a two-sentence verdict, then the evidence with inline citations.
- When sources disagree or evidence is missing, state the conflict instead of forcing agreement.
```

- Open **Spaces → [Your Space] → Instructions**.
- Paste the rules. A Space allows up to 4,000 characters.
- Save. Everyday tone and formatting rules go in **Settings → AI Profile** instead.
- Open a new thread inside that Space.

Test it: ask this, expect that

```markdown
What changed in the most recent release of a library I use? Cite your sources.
```

**Expect:** a two-sentence verdict first, a date beside each claim, and any source conflict stated.

## Global AI Profile vs. Perplexity Spaces instructions.

| Setting location | Where to find it | Scope & limit | What works best here |
| --- | --- | --- | --- |
| Global AI Profile | Settings → AI Profile | Account-wide across general searches | Role context, plain prose preference, citation density, and no filler intros |
| Space Custom Instructions | Spaces → [Your Space] → Instructions | Threads inside that Space (≤4,000 chars) | Source authority rules, date filters, and comparison table schemas |
| Space Files & Web toggle | Space sidebar (Files & Web toggles) | Retrieval mix inside that Space | Restricting answers to uploaded PDFs/notes or blending with live web search |

Because Perplexity synthesizes live search snippets, rules that tell it how to handle conflicting or missing sources improve answers far more than vague tone adjectives.

Next step

[Instruction Checker (catch conflicting rules) →](https://agent-tune.com/tools/instruction-checker)

## 5 copy-paste Perplexity Space Custom Instructions templates.

### 1. Verified Evidence & Citation-First Baseline (Great for AI Profile too)

Paste into: Perplexity → Spaces → [Your Space] → Instructions · limit 4,000 characters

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

### 5. Local Code & File-Grounded Space

```markdown
## File-First Grounding

- Check uploaded Space files before pulling external web context.
- Quote file names or headings when referencing internal policies, briefs, or research exports.
- Ask for clarification before assuming missing figures across uploaded tables.
```

## Three tweaks that cut Perplexity fluff and stale citations.

- **Ban guessing:** Add “If no primary source confirms a number or date, write ‘Not verified in retrieved sources.’”
- **Show disagreements:** Tell Perplexity to flag conflicts instead of smoothing them over ([pushback rules →](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)).
- **Keep rules tight:** Spot rule conflicts with the [Instruction Checker](https://agent-tune.com/tools/instruction-checker), or build a tone block in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator).

## Questions people ask

### Where do I put custom instructions in Perplexity Spaces?

Open any Space, open its Instructions box (up to 4,000 characters), and paste your source and format rules. They apply to new threads in that Space.

### Do Space instructions override my global AI Profile?

Space instructions narrow how a specific Space searches and formats answers, while your AI Profile sets your general background and default tone.

### How do I stop Perplexity from citing thin SEO blogs?

Add a source rule prioritizing official docs, standards, filings, and peer-reviewed papers over secondary blogs, and ask for dates next to claims.

### Can I use MBTI, DISC, or Enneagram tunings in Perplexity?

Yes—pair any short style block from our library with Space citation rules so you control both writing cadence and source quality.

## What changed

- December 3, 2026 Added the 4,000-character Space instructions cap to the setup table and updated tool links.

- November 16, 2026 First published covering Perplexity Profile AI vs Space Custom Instructions and 5 templates tuned for primary-source retrieval.

## Sources

- [AgentTune: How to Give Your AI a Personality](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)

- [AgentTune: AI Custom Instructions Character Limits (2026)](https://agent-tune.com/guides/ai-custom-instructions-character-limits)

## Keep going

- [Tool: Instruction Checker (catch conflicting rules)](https://agent-tune.com/tools/instruction-checker)
- [Reference: AI custom instructions character limits & templates](https://agent-tune.com/guides/ai-custom-instructions-character-limits)
- [Guide: How to stop AI sycophancy & make AI push back](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)
