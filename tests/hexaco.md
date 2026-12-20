# HEXACO-60 — AgentTune IPIP-HEXACO Public-Domain Proxy

Instrument: `agenttune-ipip-hexaco60@1.0.0`. Scorer: `1.0.0`. Definition SHA-256: `e6e0a5f533f8787cf0542e8e6a33ebc8ea40759ef4b3729f1170d29b2ae86d5a`.
License: Public-domain IPIP items (`ipip.ori.org`); scoring engine & communication rules MIT licensed.

Rate how accurately each statement describes you (1–5). Keep responses local. Report missing answers explicitly without imputing scores.

## Response scale
1. Very inaccurate
2. Moderately inaccurate
3. Neither accurate nor inaccurate
4. Moderately accurate
5. Very accurate

## Items (60 statements across 6 domains & 24 facets)

| ID | Statement (I…) | Domain | Facet | Reverse |
| --- | --- | --- | --- | --- |
| H01 | Don't pretend to be more than I am. | H | H:Sinc | No |
| H02 | Begin to panic when there is danger. | E | E:Fear | No |
| H03 | Talk a lot. | X | X:Expr | No |
| H04 | Try to forgive and forget. | A | A:Forg | No |
| H05 | Keep things tidy. | C | C:Orga | No |
| H06 | See beauty in things that others might not notice. | O | O:AesA | No |
| H07 | Use flattery to get ahead. | H | H:Sinc | Yes |
| H08 | Face danger confidently. | E | E:Fear | Yes |
| H09 | Say little. | X | X:Expr | Yes |
| H10 | Am inclined to forgive others. | A | A:Forg | No |
| H11 | Don't finish the things that I start. | C | C:Orga | Yes |
| H12 | Do not like art. | O | O:AesA | Yes |
| H13 | Would never take things that aren't mine. | H | H:Fair | No |
| H14 | Am willing to take risks. | E | E:Fear | Yes |
| H15 | Bottle up my feelings. | X | X:Expr | Yes |
| H16 | Hold a grudge. | A | A:Forg | Yes |
| H17 | Push myself very hard to succeed. | C | C:Dili | No |
| H18 | Do not like poetry. | O | O:AesA | Yes |
| H19 | Try to follow the rules. | H | H:Fair | No |
| H20 | Often worry about things that turn out to be unimportant. | E | E:Anxi | No |
| H21 | Have leadership abilities. | X | X:SocB | No |
| H22 | Accept people as they are. | A | A:Gent | No |
| H23 | Complete tasks successfully. | C | C:Dili | No |
| H24 | Am interested in science. | O | O:Inqu | No |
| H25 | Cheat to get ahead. | H | H:Fair | Yes |
| H26 | Remain calm under pressure. | E | E:Anxi | Yes |
| H27 | Would be afraid to give a speech in public. | X | X:SocB | Yes |
| H28 | Am quick to judge others. | A | A:Gent | Yes |
| H29 | Do just enough work to get by. | C | C:Dili | Yes |
| H30 | Love to read challenging material. | O | O:Inqu | No |
| H31 | Would not enjoy being a famous celebrity. | H | H:Gree | No |
| H32 | Am not easily disturbed by events. | E | E:Anxi | Yes |
| H33 | Love to chat. | X | X:Soci | No |
| H34 | Criticize others' shortcomings. | A | A:Gent | Yes |
| H35 | Have an eye for detail. | C | C:Perf | No |
| H36 | Will not probe deeply into a subject. | O | O:Inqu | Yes |
| H37 | Seek status. | H | H:Gree | Yes |
| H38 | Need reassurance. | E | E:Depe | No |
| H39 | Keep others at a distance. | X | X:Soci | Yes |
| H40 | Am good at taking advice. | A | A:Flex | No |
| H41 | Pay too little attention to details. | C | C:Perf | Yes |
| H42 | Love to think up new ways of doing things. | O | O:Crea | No |
| H43 | Don't think that I'm better than other people. | H | H:Mode | No |
| H44 | Seek support. | E | E:Depe | No |
| H45 | Maintain high energy throughout the day. | X | X:Live | No |
| H46 | React strongly to criticism. | A | A:Flex | Yes |
| H47 | Make plans and stick to them. | C | C:Prud | No |
| H48 | Have difficulty imagining things. | O | O:Crea | Yes |
| H49 | Believe that I am better than others. | H | H:Mode | Yes |
| H50 | Am sensitive to the needs of others. | E | E:Sent | No |
| H51 | Smile a lot. | X | X:Live | No |
| H52 | Am usually a patient person. | A | A:Pati | No |
| H53 | Jump into things without thinking. | C | C:Prud | Yes |
| H54 | Know that my ideas sometimes surprise people. | O | O:Unco | No |
| H55 | Boast about my virtues. | H | H:Mode | Yes |
| H56 | Seldom get emotional. | E | E:Sent | Yes |
| H57 | Tire out quickly. | X | X:Live | Yes |
| H58 | Get angry easily. | A | A:Pati | Yes |
| H59 | Make careless mistakes. | C | C:Prud | Yes |
| H60 | Like to be viewed as proper and conventional. | O | O:Unco | Yes |

## Scoring
Require all 60 integer responses in 1–5. Reverse-scored items use `6 - value`. Compute the mean (1.00–5.00) of the 10 items per domain (`H`, `E`, `X`, `A`, `C`, `O`) and each 2–3 item facet. Compare against 25 AI model families at https://agent-tune.com/research/ai-hexaco-personalities or https://agent-tune.com/resources/scoring/model-baselines.json.

Not a clinical diagnosis or commercial Lee & Ashton HEXACO-60 norm. Follow https://agent-tune.com/resources/install-protocol.md before saving preferences.

## Result to library template

The page links each result to this template. Keys are the result as the page computes it.

| Result | Library template | Markdown |
| --- | --- | --- |
| O-high | [O-high High Openness template](https://agent-tune.com/library/ocean/openness-high) | https://agent-tune.com/library/ocean/openness-high.md |
| O-low | [O-low Low Openness template](https://agent-tune.com/library/ocean/openness-low) | https://agent-tune.com/library/ocean/openness-low.md |
| C-high | [C-high High Conscientiousness template](https://agent-tune.com/library/ocean/conscientiousness-high) | https://agent-tune.com/library/ocean/conscientiousness-high.md |
| C-low | [C-low Low Conscientiousness template](https://agent-tune.com/library/ocean/conscientiousness-low) | https://agent-tune.com/library/ocean/conscientiousness-low.md |
| X-high | [E-high High Extraversion template](https://agent-tune.com/library/ocean/extraversion-high) | https://agent-tune.com/library/ocean/extraversion-high.md |
| X-low | [E-low Low Extraversion template](https://agent-tune.com/library/ocean/extraversion-low) | https://agent-tune.com/library/ocean/extraversion-low.md |
| A-high | [A-high High Agreeableness template](https://agent-tune.com/library/ocean/agreeableness-high) | https://agent-tune.com/library/ocean/agreeableness-high.md |
| A-low | [A-low Low Agreeableness template](https://agent-tune.com/library/ocean/agreeableness-low) | https://agent-tune.com/library/ocean/agreeableness-low.md |
| other or tied | [Browse the Big Five templates](https://agent-tune.com/library/#ocean) | https://agent-tune.com/library/#ocean |

Result link: `https://agent-tune.com/tests/hexaco#r=<answer code>` reopens the result without retaking. Machine copy: https://agent-tune.com/tests/hexaco.json
