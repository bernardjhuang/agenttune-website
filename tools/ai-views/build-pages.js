#!/usr/bin/env node
'use strict';
// Writes the four studies on what American and Chinese AI models say: research/evidence/<slug>.json, research/src/<slug>.json
// and their records for AI agents in the research briefs.
// Run tools/ai-views/score_views.py first when the replies change. Each page stops the build when a number it states has moved.
const { write } = require('./pages/common');
const { writeBriefs } = require('./pages/briefs');
const PAGES = ['views', 'climate', 'morals', 'money'];
const made = PAGES.map((p) => [p, require('./pages/' + p)]);
for (const [, { spec, evidence }] of made) write(spec, evidence);
console.log(`Agent rules: ${writeBriefs(made)} studies`);
