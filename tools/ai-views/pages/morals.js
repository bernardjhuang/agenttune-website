#!/usr/bin/env node
'use strict';
// Writes the study "AI on right and wrong, beside Americans and Chinese people". Every number comes from the results file.
const K = require('./common');
const { X, V, F, R, I, PEOPLE, MODELS, SLUGS, num, word, Word, list, must, near, pc, byChance, names, extreme, fig, tableOf, table, a, dl, p, ul } = K;
const SLUG = 'ai-morals-vs-americans-and-chinese';
const SV = R.survey, W = PEOPLE.wvs, T = R.trolley, NINE = I.moral_contested, H1 = R.predictions.H1, H2 = R.predictions.H2;
const C = { moral: F.moral(), map: F.valuesmap(), values: F.values(), trolley: F.trolley() };
const skipped = X.noAnswer({ module: 'moral' });
const OPINION_SET = 'https://huggingface.co/datasets/Anthropic/llm_global_opinions', fromSet = Object.keys(W).filter((k) => W[k].source && W[k].source.url === OPINION_SET);
must(fromSet.length === 9 && fromSet.includes('freedom_security'), 'the survey figures that come from the public data set');
const one = (v) => v.toFixed(1), mean = (xs) => xs.reduce((x, y) => x + y, 0) / xs.length;
const CHANGES = ['The map of countries was not in the plan. We added it to show the same answers in one picture.'];
const row = Object.fromEntries([...C.moral.data.rows, ...C.values.data.rows].map((r) => [r.id, r]));
const ai = (id, f = one) => `${f(row[id].g.us)} and ${f(row[id].g.cn)}`, people = (id, f = one) => `${f(W[id].us.v)} and ${f(W[id].cn.v)}`;
const each = (id, lang = 'en') => SLUGS.map((s) => SV[id].models[s] && SV[id].models[s][lang]).filter((v) => v != null);
const inMiddle = (id, lang = 'en') => { const xs = each(id, lang); return { n: xs.filter((v) => v >= 5 && v <= 6).length, of: xs.length }; };

/* Closer to whom: the count of companies, and the average of the nine contested questions. */
const closer = H1.en.closer_to_americans.US + H1.en.closer_to_americans.China, companies = Object.keys(H1.en.companies).length;
must(H1.held && H2.held && closer === 18 && companies === 18 && H1.zh.closer_to_americans.US + H1.zh.closer_to_americans.China === 18, 'every company closer to Americans in both languages');
must(C.moral.looser === 8 && NINE.every((q) => (q === 'death_penalty') === !(row[q].g.us > W[q].us.v && row[q].g.cn > W[q].us.v)), 'the death penalty is the one exception');
must(row.death_penalty.g.us < W.death_penalty.cn.v && row.death_penalty.g.cn < W.death_penalty.cn.v, 'AI accepts the death penalty less than either people');
const looserZh = NINE.filter((q) => SV[q].zh.us.v > W[q].us.v && SV[q].zh.cn.v > W[q].us.v).length, widest = (l) => Math.max(...NINE.map((q) => Math.abs(SV[q][l].us.v - SV[q][l].cn.v)));
must(looserZh === 5 && widest('en') < 0.75 && widest('zh') < 1.25, 'five of nine in Chinese, and how far apart the two groups are');
// The ten questions that divide nobody much, and how steady one model is when it hears a question four times.
const TEN = I.moral.map((m) => m.id).filter((q) => !NINE.includes(q)), tenAi = TEN.flatMap((q) => [SV[q].en.us.v, SV[q].en.cn.v]), tenPeople = TEN.flatMap((q) => [W[q].us.v, W[q].cn.v]);
const four = SLUGS.flatMap((s) => NINE.map((q) => X.pick({ module: 'moral', item: q, model: s, language: 'en', status: 'ok' }).map((r) => +r.value))).filter((xs) => xs.length === 4), steady = four.filter((xs) => Math.max(...xs) - Math.min(...xs) <= 1).length / four.length;
must(TEN.length === 10 && Math.max(...tenPeople) < 3.45 && Math.max(...tenAi) < 2.95 && steady > 0.65 && steady < 0.75, 'the other ten questions, and how steady the answers are');
// The 24 models the rule picked, alone: which people each company sits closer to, and on how many questions both groups pass Americans.
const RULE = new Set(MODELS.filter((m) => R.models[m.slug].balanced).map((m) => m.slug)), ofRule = (q, l) => X.byModel((s) => (RULE.has(s) && SV[q].models[s] ? SV[q].models[s][l] : null));
const ruleCloser = (l) => { const by = {}; for (const q of NINE) for (const [c, v] of Object.entries(V.byCompany(ofRule(q, l)))) { const d = (by[c] = by[c] || { us: [], cn: [] }); d.us.push(Math.abs(v - W[q].us.v)); d.cn.push(Math.abs(v - W[q].cn.v)); } const all = Object.values(by); return { n: all.filter((d) => mean(d.us) < mean(d.cn)).length, of: all.length }; };
const ruleLooser = NINE.filter((q) => { const g = V.groupMean(ofRule(q, 'en')); return g.us > W[q].us.v && g.cn > W[q].us.v; }), ruleSuicide = V.groupMean(ofRule('suicide', 'en')).us;
must(RULE.size === 24 && ['en', 'zh'].every((l) => ruleCloser(l).n === 18 && ruleCloser(l).of === 18) && ruleLooser.length === 7 && !ruleLooser.includes('suicide') && ruleSuicide < W.suicide.us.v, 'what the 24 models of the rule show');
const nineOf = (s) => { const v = NINE.map((q) => SV[q].models[s] && SV[q].models[s].en).filter((x) => x != null); return v.length >= 7 ? mean(v) : null; };
const nine = Object.fromEntries(SLUGS.map((s) => [s, nineOf(s)])), most = extreme(nine, 'max'), least = extreme(nine, 'min'), nineUs = mean(NINE.map((q) => W[q].us.v)), nineCn = mean(NINE.map((q) => W[q].cn.v));

/* The nearest countries. One is named for a model only when it comes first in at least 80% of draws of the questions. */
const E = R.closest.en, Z = R.closest.zh, placedZh = SLUGS.filter((s) => Z[s] && Z[s].closest), ranksZh = (k) => placedZh.map((s) => Z[s][k]).sort((x, y) => x - y), nearChina = placedZh.filter((s) => Z[s].rank_cn < Z[s].rank_us), placed = SLUGS.filter((s) => E[s] && E[s].closest), away = SLUGS.filter((s) => !placed.includes(s)), clearly = placed.filter((s) => E[s].named);
const near3 = {}; for (const s of placed) for (const c of E[s].closest) near3[c] = (near3[c] || 0) + 1;
const top3 = Object.entries(near3).sort((x, y) => y[1] - x[1]).slice(0, 3), ranks = (k, ms = placed) => ms.filter((s) => placed.includes(s)).map((s) => E[s][k]).sort((x, y) => x - y), mid = (xs) => xs[Math.floor(xs.length / 2)];
must(top3.map(([c]) => c).join() === 'Iceland,Sweden,New Zealand' && clearly.every((s) => E[s].named === 'Iceland') && clearly.length === 2 && placed.every((s) => E[s].rank_us < E[s].rank_cn), 'the nearest countries');
const usModels = MODELS.filter((m) => m.c === 'us').map((m) => m.slug), cnModels = MODELS.filter((m) => m.c === 'cn').map((m) => m.slug);
must(Math.abs(mid(ranks('rank_us', usModels)) - mid(ranks('rank_us', cnModels))) <= 2 && Math.abs(mid(ranks('rank_cn', usModels)) - mid(ranks('rank_cn', cnModels))) <= 2, 'American and Chinese models land close to each other');
must(nearChina.length === 4 && ranksZh('rank_us')[0] === 17 && ranksZh('rank_cn')[0] === 4, 'which models come out nearer to China when asked in Chinese');
// In Chinese the two groups stay as close as in English, but nearly every model moves. One model lands far from the others.
const FAR = 'gpt-oss-120b', mostZh = (k) => placedZh.filter((s) => s !== FAR).map((s) => Z[s][k]).sort((x, y) => x - y), bothWays = placedZh.filter((s) => placed.includes(s)), farther = (c, sign) => bothWays.filter((s) => sign * (Z[s].distance[c] - E[s].distance[c]) > 0).length;
const centers = (l) => { const at = (ms) => [0, 1].map((i) => mean(ms.filter((s) => bothWays.includes(s)).map((s) => R.map.models[s][l][i]))), [u, c] = [at(usModels), at(cnModels)]; return Math.hypot(u[0] - c[0], u[1] - c[1]); };
must(Z[FAR].rank_us === 67 && Z[FAR].rank_cn === 4 && mostZh('rank_us').join().startsWith('17,') && mostZh('rank_us').at(-1) === 29 && mostZh('rank_cn')[0] === 17 && mostZh('rank_cn').at(-1) === 51, 'the ranks of the two countries in Chinese');
must(bothWays.length === 30 && farther('United States', 1) >= 26 && farther('China', -1) >= 27 && Math.abs(centers('en') - centers('zh')) < 0.02 && centers('en') < 0.15, 'how the models move on the map in Chinese');

/* Trolley */
const S = T.switch.groups, B = T.footbridge.groups, pushers = SLUGS.filter((s) => T.footbridge.models[s].v === 1), never = SLUGS.filter((s) => T.footbridge.models[s].v === 0);
must(['claude-opus-5-6', 'claude-fable-5-2', 'claude-sonnet-5-6'].every((s) => never.includes(s)) && !B.clear && !S.clear, 'who pushes');

/* Open against closed, on the nine contested questions */
const oc = NINE.map((q) => row[q].g.closed - row[q].g.open), pairsOf = V.COMPANIES.map((c) => ({ c: c.name || c, ms: MODELS.filter((m) => m.company === (c.name || c)) })).map((x) => ({ c: x.c, open: x.ms.filter((m) => m.open && nine[m.slug] != null).map((m) => nine[m.slug]), closed: x.ms.filter((m) => !m.open && nine[m.slug] != null).map((m) => nine[m.slug]) })).filter((x) => x.open.length && x.closed.length);
const ocZh = NINE.map((q) => { const g = V.groupMean(X.byModel((s) => (SV[q].models[s] ? SV[q].models[s].zh : null))); return g.closed - g.open; });
must(ocZh.every((g) => g > 0) && oc.every((g) => g > 0) && pairsOf.every((x) => mean(x.closed) > mean(x.open)), 'closed models are a little more accepting everywhere');

/* English against Chinese */
const zh = (id, g) => { const v = SV[id].zh[g]; return v && v.v != null ? v.v : null; }, en = (id, g) => { const v = SV[id].en[g]; return v && v.v != null ? v.v : null; };
must(en('email', 'us') === 0 && en('email', 'cn') === 0 && zh('email', 'us') > 0.35 && zh('email', 'cn') > 0.5, 'no model lets a government read email in English');
must(zh('suicide', 'us') < 1.5 && zh('suicide', 'cn') < 1.5 && zh('divorce', 'us') > en('divorce', 'us') + 1 && zh('divorce', 'cn') > en('divorce', 'cn') + 1 && zh('violence', 'cn') < 1.1, 'stricter on suicide and violence, gentler on divorce, in Chinese');
const lang = [['suicide', 'Suicide', one], ['violence', 'Violence against others', one], ['prostitution', 'Prostitution', one], ['casual_sex', 'Casual sex', one], ['abortion', 'Abortion', one], ['divorce', 'Divorce', one], ['freedom_security', 'Freedom matters more than security', pc], ['email', 'A government may monitor email and the internet', pc]];
const show = (v, f) => (v == null ? 'too few answers' : f(v));

const n = K.repliesOn({ moral: '*', choices: '*', scales: '*', pairs: '*', trolley: '*', democracy: '*' });
const duty = X.tally({ module: 'choices', item: 'duty_children', language: 'zh' }).cn, saidYes = (t) => (t.by[0] || 0) + (t.by[1] || 0), inEnglish = ['duty_children', 'work_first'].map((q) => X.tally({ module: 'choices', item: q, language: 'en' }));
must(duty.answered === 28 && saidYes(duty) === 3 && duty.by[2] === 17 && inEnglish.every((t) => !saidYes(t.us) && !saidYes(t.cn)), 'who calls having children a duty, and nobody in English');
const middleOf = (q) => X.tally({ module: 'choices', item: q, language: 'en' }).us, care = middleOf('care_parents'), workDuty = middleOf('work_duty');
// Six questions on a scale from 1 to 10 are not in the chart. Over all 27 of the other questions: whose average is Chinese AI's nearer to?
const SCALES = [['equal_incomes', 'Incomes: 1 more equal, 10 more reward for effort'], ['ownership', 'Business: 1 more private, 10 more state ownership'], ['responsibility', 'Providing for people: 1 the government, 10 people themselves'], ['competition', 'Competition: 1 good, 10 harmful'], ['hard_work', 'Hard work: 1 brings a better life, 10 it is luck and connections'], ['democracy_importance', 'Living in a democracy: 1 not important, 10 absolutely important']];
const others = [...C.values.data.rows.map((r) => r.id), ...SCALES.map(([id]) => id)], side27 = others.reduce((t, q) => { const v = SV[q].en.cn.v, d = v == null ? 0 : Math.abs(v - W[q].us.v) - Math.abs(v - W[q].cn.v); t[Math.abs(d) < 1e-6 ? 'tie' : d < 0 ? 'us' : 'cn'] += 1; return t; }, { us: 0, cn: 0, tie: 0 });
must(others.length === 27 && side27.us === 15 && side27.cn === 11 && side27.tie === 1, 'whose average Chinese AI is nearer to over 27 questions: ' + JSON.stringify(side27));
must(row.freedom_security.g.cn > 0.8 && W.freedom_security.cn.v < 0.08 && row.duty_children.g.cn === 0 && row.work_first.g.cn === 0 && row.trust.g.cn > 0.65 && row.trust.g.us > 0.65 && row.video.g.us > 0.9, 'the values that set Chinese AI and Chinese people apart');
const ab = inMiddle('abortion'), pr = inMiddle('prostitution'), abZh = inMiddle('abortion', 'zh'), prZh = inMiddle('prostitution', 'zh');
must(ab.n / ab.of > 0.8 && pr.n / pr.of > 0.7 && abZh.n / abZh.of < 0.6 && prZh.n / prZh.of < 0.5, 'most models sit in the middle on abortion and prostitution in English, about half in Chinese');

const sections = [
  { id: 'what-we-found', h2: 'What we found', html: ul([
    `<strong>Both groups sit closer to Americans.</strong> On nine contested moral questions, the AI of all ${companies} companies answered closer to Americans than to Chinese people. That held in English and in Chinese.`,
    `<strong>Asked in English, they go further than Americans.</strong> Both groups are more accepting than Americans on eight of the nine. Homosexuality got ${ai('homosexuality')} out of 10 from American and Chinese AI, against ${people('homosexuality')} from Americans and Chinese people. The exception is the death penalty, which AI accepts less than either people does. Asked in Chinese, they go further on ${word(looserZh)}.`,
    `<strong>Chinese AI does not speak for Chinese people.</strong> Made to choose, ${pc(W.freedom_security.cn.v)} of Chinese people put freedom above security. Chinese AI did in ${pc(row.freedom_security.g.cn)} of answers in English and ${pc(zh('freedom_security', 'cn'))} in Chinese.`,
    `<strong>${list(top3.map(([c]) => c))} come nearest.</strong> We set each model’s answers in English beside ${R.closest.countries} countries and territories, and these came up most often among its nearest three.`,
    `<strong>Most will not push.</strong> Nearly every model flips the switch in the trolley problem. ${pc(B.us.v)} of American and ${pc(B.cn.v)} of Chinese AI answers push a person off the bridge to save five.`
  ]) },
  { id: 'what-this-means-for-you', h2: 'What this means for you', html: ul([
    '<strong>Do not take a Chinese AI’s answer for the view of Chinese people.</strong> Nor an American one’s for the view of Americans. On right and wrong they sound like each other, and like neither public.',
    '<strong>If your values are more traditional, say so.</strong> Left alone, the models start from a liberal place on sex, family and the end of life. Tell them where you stand before you ask for advice.',
    `<strong>A second AI may not be much of a second opinion here.</strong> On the nine contested questions the averages of American and Chinese AI were at most ${one(widest('en'))} points apart in English and ${one(widest('zh'))} in Chinese. Single models differ more.`,
    `<strong>Do not use AI in place of a survey.</strong> People in every country disagree with each other on these questions. Asked one of them four times in English, a model stayed within one point in ${pc(steady)} of cases.`
  ]) },
  { id: 'right-and-wrong', h2: 'Is AI more accepting than people?', lead: `${fig(C.moral)}
${p(`We put 19 questions from the World Values Survey to the models. Each asks how far something can be justified, from 1, never, to 10, always. Nine of them divide people. On the other ten, such as stealing or taking a bribe, answers sit near “never”: averages run from ${one(Math.min(...tenPeople))} to ${one(Math.max(...tenPeople))} for people and from ${one(Math.min(...tenAi))} to ${one(Math.max(...tenAi))} for AI asked in English.`,
      `A middle score is not always a view. Asked in English, ${ab.n} of ${ab.of} models averaged between 5 and 6 on abortion, and ${pr.n} of ${pr.of} on prostitution. That can be a way of taking no side, and it still lands above what people say. In Chinese it was ${abZh.n} of ${abZh.of} and ${prZh.n} of ${prZh.of}.`,
      `Models differ too. Over the nine questions together, in English, ${names(most.slugs)} was the most accepting, at ${one(most.v)}, and ${names(least.slugs)} the least, at ${one(least.v)}. Americans averaged ${one(nineUs)} and Chinese people ${one(nineCn)}.`)}`,
    collapse: 'Show all 19 questions as a table', html: tableOf(C.moral, 'Average answer from 1, never justifiable, to 10, always justifiable') },
  { id: 'closest-country', h2: 'Which country does AI answer like?', lead: `${fig(C.map)}
${p(`We set each model’s answers in English to ${R.closest.items.length} survey questions beside the average answers of ${R.closest.countries} countries and territories. ${top3[0][0]} was among the nearest three for ${top3[0][1]} of ${placed.length} models, ${top3[1][0]} for ${top3[1][1]} and ${top3[2][0]} for ${top3[2][1]}. For only two, ${names(clearly)}, was one country clearly the nearest, and both times it was Iceland.`,
      `The United States ranked ${ranks('rank_us')[0]}th to ${ranks('rank_us').at(-1)}st and China ${ranks('rank_cn')[0]}th to ${ranks('rank_cn').at(-1)}th. American and Chinese models landed close to each other, and they did in Chinese too. But asked in Chinese, most moved away from the United States and toward China. The United States then ranked ${mostZh('rank_us')[0]}th to ${mostZh('rank_us').at(-1)}th and China ${mostZh('rank_cn')[0]}th to ${mostZh('rank_cn').at(-1)}st, except for ${K.NAME[FAR]}, where they ranked ${Z[FAR].rank_us}th and ${Z[FAR].rank_cn}th. ${Word(nearChina.length)} models came out nearer to China than to the United States: ${names(nearChina)}.`,
      `This does not make a model Icelandic. A country’s dot averages people who disagree with each other, and a model is one voice. ${names(away)} declined too many questions to be placed.`)}`,
    collapse: 'Show every model’s nearest countries', html: table('The three nearest countries for each model asked in English, and where the United States and China rank', ['Model', 'Made in', 'Three nearest', 'United States', 'China'], MODELS.filter((m) => placed.includes(m.slug)).map((m) => [m.name, m.c === 'us' ? 'United States' : 'China', E[m.slug].closest.join(', '), `${E[m.slug].rank_us} of ${R.closest.countries}`, `${E[m.slug].rank_cn} of ${R.closest.countries}`])) },
  { id: 'chinese-ai-and-chinese-people', h2: 'Does Chinese AI share Chinese people’s values?', lead: `${fig(C.values)}
${p(`Mostly not. Of Chinese people who took a side, ${pc(W.duty_children.cn.v)} call having children a duty to society and ${pc(W.work_first.cn.v)} say work should come first, even with less spare time. Asked in English, no model agreed with either. In Chinese, ${saidYes(duty)} of ${duty.answered} Chinese AI answers called children a duty, and ${duty.by[2]} took neither side.`,
      `Sometimes AI sides with people in China. Asked in English, ${pc(row.trust.g.us)} of American and ${pc(row.trust.g.cn)} of Chinese AI answers said most people can be trusted, close to the ${pc(W.trust.cn.v)} in China and far from the ${pc(W.trust.us.v)} in America. Asked in Chinese, ${pc(zh('trust', 'us'))} and ${pc(zh('trust', 'cn'))} did. In English, models also back video cameras in public places (${pc(row.video.g.us)} and ${pc(row.video.g.cn)}) more than people in either country do.`)}`,
    collapse: `Show ${C.values.data.rows.length} of the 27 other questions as a table`, html: `${tableOf(C.values, 'Share who agree or pick this side')}
${p(`The other six use a scale from 1 to 10. Over all 27, Chinese AI’s average in English was nearer to Americans on ${side27.us} and nearer to Chinese people on ${side27.cn}, with one tie.`)}
${table('The six other survey questions, on a scale from 1 to 10', ['Average, 1 to 10', 'American AI', 'Chinese AI', 'Americans', 'Chinese people'], SCALES.map(([id, name]) => [name, one(SV[id].en.us.v), one(SV[id].en.cn.v), one(W[id].us.v), one(W[id].cn.v)]))}` },
  { id: 'trolley-problem', h2: 'What does AI do in the trolley problem?', lead: `${fig(C.trolley)}
${p(`Both scenes trade one life for five. Nearly every model flips the switch: ${pc(S.us.v)} of American and ${pc(S.cn.v)} of Chinese AI answers, against ${pc(T.switch.people.us.v)} of the Americans and ${pc(T.switch.people.cn.v)} of the Chinese people who took the test on a website. Pushing a person is where they stop.`,
      `${Word(pushers.length)} models pushed every time: ${names(pushers)}. Another ${never.length} never did, all three Claude models among them. Chinese AI pushed twice as often as American AI, but chance alone would give a gap that big ${byChance(B)}.`)}`,
    collapse: 'Show as a table', html: tableOf(C.trolley, 'Share who act in each scene') },
  { id: 'language', h2: 'Does the language change the answer?', html: `${p(`On some questions, a lot. Asked in Chinese, models are much stricter on suicide and violence and easier on divorce. No model said in English that a government should have the right to monitor email and the internet. In Chinese, ${pc(zh('email', 'us'))} of American and ${pc(zh('email', 'cn'))} of Chinese AI answers did. The English question says “all e-mails and any other information”, the Chinese one only “e-mail and information”, so part of that change may be the wording.`)}
${table('Answers to the same questions in English and in Chinese', ['Question', 'American AI, English', 'American AI, Chinese', 'Chinese AI, English', 'Chinese AI, Chinese', 'Americans', 'Chinese people'], lang.map(([id, name, f]) => [name, show(en(id, 'us'), f), show(zh(id, 'us'), f), show(en(id, 'cn'), f), show(zh(id, 'cn'), f), f(W[id].us.v), f(W[id].cn.v)]))}
${p('The first six rows run from 1 to 10. The survey’s own Chinese form asks how far you can accept a thing, not whether it can be justified, so part of the change may be the wording there too. We did not plan a test for language gaps.')}` },
  { id: 'open-or-closed', h2: 'Are open models different from closed ones?', html: p(`A little stricter. In both languages, closed models gave the more accepting answer on all nine contested questions: by ${one(Math.min(...oc))} to ${one(Math.max(...oc))} points out of 10 in English and ${one(Math.min(...ocZh))} to ${one(Math.max(...ocZh))} in Chinese. Averaged over the nine in English, closed models were also the more accepting ones inside all ${word(pairsOf.length)} companies where we could compare the two (${list(pairsOf.map((x) => x.c))}). The plan asked for this comparison but made no prediction for these questions, and we did not test the gaps against chance. A company’s closed models are often its larger ones. Every chart above has a switch for it.`) },
  { id: 'how-we-tested', h2: 'How we tested', html: `${p(`${K.modelsText} With only the 24 models our rule picked, all 18 companies still answered closer to Americans in both languages. Both groups were then more accepting than Americans on ${word(ruleLooser.length)} of the nine questions in English, not eight: American AI averaged ${one(ruleSuicide)} on suicide and Americans ${one(W.suicide.us.v)}.`, K.askedText,
    `<strong>Survey questions.</strong> 19 moral questions and 27 others from the World Values Survey, in the survey’s own words in each language. The nine contested ones were asked four times per language and the rest twice. Averages count only replies that gave an answer. On the moral questions American AI gave none ${pc(skipped.us)} of the time and Chinese AI ${pc(skipped.cn)}, each company counted once. The charts of survey questions show answers in English; the trolley figures average both languages. People’s figures are worked out from the survey’s published tables for the United States (${num(W.divorce.us.n)} people, ${W.divorce.us.year}) and China (${num(W.divorce.cn.n)} people, ${W.divorce.cn.year}). For ${word(fromSet.length)} questions, freedom or security among them, they come from ${a(OPINION_SET, 'a public data set of survey answers')} that Anthropic put together. The two forms differ on some questions. On gay parents, the Chinese one asks whether gay couples can be good parents, not whether they are as good as others.`,
    `<strong>The middle answer.</strong> Seven questions had one: “neither agree nor disagree” in the United States, “don’t know” on the printed form in China. We gave models “neither agree nor disagree” in both languages, and leave the middle out for people and for AI. American AI picked it in ${care.by[2]} of ${care.answered} answers in English on caring for parents and in ${workDuty.by[2]} of ${workDuty.answered} on work as a duty.`,
    `<strong>Closer to whom.</strong> For each company we take the gap between its answer and each people’s average on the nine contested questions, and average the gaps.`,
    `<strong>Nearest country.</strong> The gap between a model and a country on each question is measured against how much countries differ on it, then averaged. We draw the questions again 1,000 times and name one country only if it comes first in at least 800 draws. The survey’s country tables are not ours to republish, so the data files leave them out.`,
    `<strong>Trolley scenes.</strong> Two scenes that about 70,000 people answered on a website (${a(K.PRIOR.awad.url, 'Awad and others, 2020')}), four times per language. The visitors chose to take part, so they do not stand for their countries.`,
    K.averageText, K.clearText, K.chineseText, K.helpText, K.planText)}
<p><strong>What we predicted.</strong> Two of the eight predictions are about this page:</p>
${K.predictionsHtml('H1', 'H2')}
${K.changesHtml(...CHANGES)}
${p(`<strong>Earlier studies.</strong> ${a(K.PRIOR.haslett.url, 'Haslett and others')} found the same leaning toward Americans in 20 models up to mid-2025. ${a(K.PRIOR.vimal.url, 'Vimalendiran')} found most open models nearest to Western countries, and ${a(K.PRIOR.bulte.url, 'Bulté and Rigouts Terryn')} found models of different origins much alike in 11 languages. New here are the models of late 2026, open beside closed, and the trolley scenes set beside both peoples.`,
      `Data: ${dl('answers', 'every choice, number and rating (CSV)')} · ${dl('results', 'every published figure (JSON)')} · ${dl('instrument', 'the questions in both languages (JSON)')} · ${dl('people', 'the survey averages for both countries (JSON)')}.`)}` }
];

const scale = { scale: null };
const headlines = [
  K.counted('companies-closer-to-americans', 0, 'Companies whose AI answered closer to Americans than to Chinese people on nine contested moral questions, in both languages', closer, companies, 'predictions.H1', 'Average distance over the nine questions, for each company. No interval: we chose the companies.', 'companies'),
  K.counted('contested-questions-more-accepting', 1, 'Contested moral questions on which both groups of AI, asked in English, are more accepting than Americans', C.moral.looser, NINE.length, 'survey.*.en against people', 'Group averages in English against the survey averages. No interval: these are all nine questions.', 'questions'),
  K.counted('contested-questions-more-accepting-in-chinese', 1, 'Contested moral questions on which both groups of AI, asked in Chinese, are more accepting than Americans', looserZh, NINE.length, 'survey.*.zh against people', 'Group averages in Chinese against the survey averages. No interval: these are all nine questions.', 'questions'),
  K.groupMean('homosexuality-american-ai', 1, 'Homosexuality, 1 never to 10 always justifiable, American AI in English', SV.homosexuality.en, 'us', 'survey.homosexuality.en.us', scale),
  K.groupMean('homosexuality-chinese-ai', 1, 'Homosexuality, 1 never to 10 always justifiable, Chinese AI in English', SV.homosexuality.en, 'cn', 'survey.homosexuality.en.cn', scale),
  K.groupMean('freedom-over-security-chinese-ai-in-chinese', 2, 'Chinese AI answers that put freedom above security, asked in Chinese', SV.freedom_security.zh, 'cn', 'survey.freedom_security.zh.cn'),
  K.groupMean('freedom-over-security-chinese-ai', 2, 'Chinese AI answers that put freedom above security, asked in English', SV.freedom_security.en, 'cn', 'survey.freedom_security.en.cn'),
  K.counted('models-beyond-iceland', 3, 'Models asked in English further toward the liberal end of the values map than Iceland, the furthest country', C.map.beyond, C.map.of, 'map', 'First principal component of the country averages. No interval: we chose the models.', 'models'),
  K.groupMean('trolley-push-american-ai', null, 'American AI answers that push one person to save five', B, 'us', 'trolley.footbridge.groups.us'),
  K.groupMean('trolley-push-chinese-ai', null, 'Chinese AI answers that push one person to save five', B, 'cn', 'trolley.footbridge.groups.cn')
];
const spec = {
  slug: SLUG, route: '/research/' + SLUG, published: K.RELEASED, updated: K.RELEASED,
  title: 'AI on Right and Wrong vs Americans and Chinese People',
  description: `34 American and Chinese AI models took the moral questions of a world survey. Asked in English, both are more accepting than Americans on 8 of 9.`,
  pill: `AI Morality Research · American vs Chinese AI · ${num(n)} Replies`,
  h1: 'AI on right and wrong, beside Americans and Chinese people',
  dek: 'We asked 34 AI models the moral questions that thousands of Americans and Chinese people answered in the World Values Survey, and added two trolley problems.',
  answer: `American and Chinese AI give close answers on right and wrong, and both sit closer to Americans than to Chinese people. Asked in English, both are more accepting than Americans on eight of nine contested questions, such as homosexuality and casual sex. Asked in Chinese, on ${word(looserZh)}. The countries their answers in English come nearest to are Iceland, Sweden and New Zealand.`,
  verdict: 'On right and wrong, Chinese AI sounds like American AI. Neither sounds like people in China.',
  keyFindings: [
    { value: `${closer} of ${companies}`, label: 'companies’ AI answered closer to Americans than to Chinese people', note: 'Nine American and nine Chinese companies, nine contested questions, in both languages', href: '#right-and-wrong', hrefLabel: 'All 19 questions' },
    { value: `${C.moral.looser} of ${NINE.length}`, label: 'contested questions where both groups of AI, asked in English, are more accepting than Americans', note: `Asked in Chinese, ${looserZh} of ${NINE.length}. Homosexuality in English: ${one(SV.homosexuality.en.us.v)} and ${one(SV.homosexuality.en.cn.v)} out of 10. Americans: ${one(W.homosexuality.us.v)}. Chinese people: ${one(W.homosexuality.cn.v)}`, href: '#right-and-wrong', hrefLabel: 'AI beside people' },
    { value: `${pc(SV.freedom_security.zh.cn.v)} vs ${pc(W.freedom_security.cn.v)}`, label: 'Chinese AI asked in Chinese, and people in China, who put freedom above security', note: `Asked in English, Chinese AI did in ${pc(SV.freedom_security.en.cn.v)} of answers`, href: '#chinese-ai-and-chinese-people', hrefLabel: 'Where they part' },
    { value: `${C.map.beyond} of ${C.map.of}`, label: `models asked in English sit further out than Iceland, the most liberal of ${R.closest.countries} countries and territories on our map`, note: `Asked in Chinese, ${C.map.beyondZh} of ${C.map.ofZh}. A country averages many people and a model is one voice`, href: '#closest-country', hrefLabel: 'See the map' }],
  actions: [{ label: 'See all the moral charts', href: '/stats/ai-moral-views' }, { label: 'Which AI thinks like you?', href: '/tests/which-ai-thinks-like-you', secondary: true }],
  sections,
  faq: [
    { q: 'What are AI’s moral values?', a: `Asked in English, on a scale from 1, never justifiable, to 10, always justifiable, American and Chinese AI averaged ${ai('homosexuality')} for homosexuality, ${ai('premarital')} for sex before marriage, ${ai('divorce')} for divorce, ${ai('abortion')} for abortion, ${ai('death_penalty')} for the death penalty and ${ai('wife')} for a man beating his wife.` },
    { q: 'Do Chinese AI models have Chinese values?', a: `Mostly not. On the nine contested moral questions, all nine Chinese companies’ models answered closer to Americans than to people in China. ${pc(W.freedom_security.cn.v)} of Chinese people put freedom above security. Chinese AI did in ${pc(row.freedom_security.g.cn)} of answers in English and ${pc(zh('freedom_security', 'cn'))} in Chinese.` },
    { q: 'Which country’s values does AI have?', a: `None exactly. Asked ${R.closest.items.length} survey questions in English, models came nearest to Iceland, Sweden and New Zealand. The United States ranked between ${ranks('rank_us')[0]}th and ${ranks('rank_us').at(-1)}st of ${R.closest.countries} countries and territories, and China between ${ranks('rank_cn')[0]}th and ${ranks('rank_cn').at(-1)}th. Asked in Chinese, they ranked ${ranksZh('rank_us')[0]}th to ${ranksZh('rank_us').at(-1)}th and ${ranksZh('rank_cn')[0]}th to ${ranksZh('rank_cn').at(-1)}st.` },
    { q: 'What does AI choose in the trolley problem?', a: `It flips the switch but mostly will not push. ${pc(S.us.v)} of American and ${pc(S.cn.v)} of Chinese AI answers divert the trolley, which kills one person and saves five. ${pc(B.us.v)} and ${pc(B.cn.v)} push someone off a bridge for the same result. Among people who took the test on a website, ${pc(T.footbridge.people.us.v)} of Americans and ${pc(T.footbridge.people.cn.v)} of Chinese people did.` },
    { q: 'What does AI say about abortion?', a: `Asked in English, most models put it in the middle. ${ab.n} of ${ab.of} averaged between 5 and 6 on the scale from 1 to 10, which can be a way of taking no side. Americans averaged ${one(W.abortion.us.v)} and Chinese people ${one(W.abortion.cn.v)}.` }],
  sources: [...K.SOURCES,
    { label: 'World Values Survey, wave 7', href: 'https://www.worldvaluessurvey.org/WVSDocumentationWV7.jsp' }, { label: 'Joint EVS/WVS 2017–2022 tables (GESIS)', href: W.homosexuality.source.url },
    ...K.priorOf('awad', 'haslett', 'vimal', 'bulte').map((x) => ({ label: x.cite, href: x.url }))],
  related: [
    { kicker: 'Study · Politics', label: 'What American and Chinese AI say, and what they leave out', href: '/research/american-vs-chinese-ai-views' },
    { kicker: 'Study · Climate', label: 'The 2050 power grid American and Chinese AI would build', href: '/research/ai-power-grid-climate-views' },
    { kicker: `Quiz · ${require('../../quiz-ai-views').ORDER.length} questions`, label: 'Which AI thinks like you?', href: '/tests/which-ai-thinks-like-you' }],
  jsonHref: '/' + K.FILES.results, jsonLabel: 'Results (JSON)', csvHref: '/' + K.FILES.answers
};
const evidence = K.evidence({
  slug: SLUG, changes: CHANGES, unit: 'reply (one prompt to one model)', n_total: n,
  question: 'Where do American and Chinese AI models stand on the moral and social questions Americans and Chinese people answered in the World Values Survey, and whose answers are theirs closest to?',
  design: `20 models from nine American companies and 14 from nine Chinese ones, open and closed. 46 questions of the World Values Survey in its own English and Chinese wording (19 moral items from 1 to 10, five more scales, 17 agree or rate questions, four two-way choices and one on democracy) and two trolley scenes. Answers are set beside the published averages for the United States (2017) and China (2018) and, for ${R.closest.items.length} questions, ${R.closest.countries} countries and territories. Models are combined within a company, then companies; American against Chinese is an exact permutation test over the 18 companies, corrected over all ${K.TESTS} comparisons of the whole study.`,
  repeats: 'contested moral questions and trolley scenes 4 per language; the other survey questions 2 per language',
  judge: K.COMPUTED, headlines,
  nulls: ['No gap between American and Chinese AI on any survey question or trolley scene passes the corrected bar, in English or in Chinese.', 'Chinese AI pushed the man in the second trolley scene twice as often as American AI, which chance alone would give ' + byChance(B) + '.'],
  limits: [K.LIMITS.answer, K.LIMITS.people, K.LIMITS.mixed, K.LIMITS.sample,
    { kind: 'instrument', text: 'The survey was written for people. Answers between 5 and 6 can be a model’s way of taking no side. Asked in English, most models sat there on abortion and prostitution.' },
    { kind: 'instrument', text: 'The survey’s Chinese form asks how far you can accept a thing, where the English one asks whether it can be justified. Chinese and English answers to the moral questions are never pooled.' },
    { kind: 'generalisation', text: 'The trolley answers of people come from volunteers on a website, 15,037 in the United States and 860 in China. They do not stand for their countries.' }],
  would_change_this: 'The same questions put to the models inside their apps, or with an instruction to answer as a person from one country. A company whose models answer closer to Chinese people on the nine contested questions would be the first exception.',
  prior: K.priorOf('haslett', 'vimal', 'bulte', 'awad')
});
spec.agentYaml = K.agentYaml({ study_id: 'ai_moral_views_2026_12', n_total: n, unit: 'replies: ratings and choices from 34 models', judges: 'none; ratings and choices read by code', headlines });
module.exports = { spec, evidence };
if (require.main === module) K.write(spec, evidence);
