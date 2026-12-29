'use strict';
// The statistics pages on American and Chinese AI, in the order the front page lists them, and the sections added to older pages.
const fs = require('node:fs');
const path = require('node:path');
const here = (f) => fs.existsSync(path.join(__dirname, f + '.js')) ? require('./' + f) : null;
const files = ['american-chinese', 'climate', 'morals', 'open-closed'].map(here).filter(Boolean);
const extras = ['money'].map(here).filter(Boolean);
const { attach } = require('./common');
/** Adds the sections of an extra to the end of the older topic it belongs to. */
function extend(topics) {
  for (const x of extras) {
    const t = topics.find((y) => y.slug === x.slug), more = attach(x.slug, x.groups, t.groups.length);
    t.groups.push(...more.groups); t.figures.push(...more.figures); t.updated = x.updated;
    t.studies = [...new Set([...t.studies, ...x.studies])]; t.limits = [...t.limits, ...x.limits];
    Object.assign(t, x.feature); // its name, line and place in the block at the top of the front page
  }
}
module.exports = {
  topics: files.map((x) => x.topic),
  leads: Object.fromEntries(files.map((x) => [x.topic.slug, x.leads])),
  extend // extras hold { slug, groups, studies, limits, updated, feature }
};
