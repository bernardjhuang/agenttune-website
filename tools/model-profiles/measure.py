"""Measure exported profile traffic and assistant citations offline. Write to stdout only."""
import argparse
from collections import Counter, defaultdict
import csv
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

# Keep the original design subset comparable to the saved development baseline.
PILOTS = ('claude-fable', 'gpt-sol', 'grok')
DOMAINS = {'agent-tune.com', 'www.agent-tune.com'}
ROOT = Path(__file__).resolve().parents[2]


def profile(url):
    u = urlsplit(url)
    if u.hostname not in DOMAINS:
        return None
    return re.fullmatch(r'/models/([^/.]+)(?:\.md|\.html|/)?', u.path)


def read_csv(file):
    with file.open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def search(directory):
    days = read_csv(directory / 'Chart.csv')
    entries = read_csv(directory / 'Pages.csv')
    periods = sorted(r['Date'] for r in days)
    rows = {}
    for row in entries:
        url = row['Top pages']
        u = urlsplit(url)
        if u.hostname not in DOMAINS or u.fragment or u.query:
            continue
        if u.path in rows:
            raise ValueError('Duplicate page in export ' + u.path)
        rows[u.path] = row

    def total(paths):
        selected = [rows[p] for p in paths if p in rows]
        clicks = sum(int(r['Clicks']) for r in selected)
        impressions = sum(int(r['Impressions']) for r in selected)
        return dict(pages_listed=len(selected), pages_in_group=len(paths), clicks=clicks,
                    impressions=impressions, ctr=clicks / impressions if impressions else None)

    index = json.loads((ROOT / 'research/data/model-profiles/index.json').read_text())
    pilots = ['/models/' + slug for slug in PILOTS]
    profiles = ['/models/' + f['family_slug'] for f in index['families']]
    groups = dict(all_profiles=profiles, pilot=pilots, other_profiles=[p for p in profiles if p not in pilots],
                  directory=['/models/'], all_with_directory=profiles + ['/models/'])
    out = dict(start=periods[0], end=periods[-1], days=len(periods),
               groups={name: total(paths) for name, paths in groups.items()},
               profiles={p: total([p]) if p in rows else None for p in profiles})
    # Query exports are site-wide samples. Never attribute them to a particular URL.
    if (directory / 'Queries.csv').exists():
        queries = read_csv(directory / 'Queries.csv')
        out['site_queries'] = {}
        for slug, pattern in zip(PILOTS, [r'\bfable\b', r'\bsol\b', r'\bgrok\b']):
            selected = [r for r in queries if re.search(pattern, r['Top queries'], re.I)]
            out['site_queries'][slug] = dict(visible_queries=len(selected),
                clicks=sum(int(r['Clicks']) for r in selected),
                impressions=sum(int(r['Impressions']) for r in selected))
    return out


def visibility(rows):
    counts, labs, sources, pilot_hits = Counter(), defaultdict(Counter), [], Counter()
    grades, profile_hits = Counter(), Counter()
    families = json.loads((ROOT / 'research/data/model-profiles/index.json').read_text())['families']
    roster = {f['family_slug'] for f in families}
    for i, row in enumerate(rows, start=1):
        lab = row['lab']
        text = row.get('text', '').strip()
        urls = sorted({url for key in ('urls', 'ours') for url in row.get(key, [])
                       if urlsplit(url).hostname in DOMAINS})
        profiles = {match[1] for url in urls if (match := profile(url))} & roster
        profile_hits.update(profiles)
        pilots = profiles.intersection(PILOTS)
        category = ('pilot' if pilots else 'other_profile' if profiles else 'other_site' if urls
                    else 'mention_only' if row.get('named') else 'no_appearance')
        if not text and not row.get('urls') and not urls:
            category = 'missing_response'
        for bucket in (counts, labs[lab]):
            bucket[category] += 1
            bucket['runs'] += 1
            bucket['site_links'] += bool(urls)
            bucket['profile_links'] += bool(profiles)
            bucket['without_answer_text'] += not text
        pilot_hits.update(pilots)
        if profiles:
            # An answer can name multiple URLs. Credit each profile once and the
            # site only once. Correctness requires a separate human judgment.
            grade = row.get('profile_review', 'unreviewed')
            if grade not in ('supported', 'contradicted', 'unclear', 'unreviewed'):
                raise ValueError('Unknown profile review for row ' + str(i))
            if grade in ('supported', 'contradicted') and not text:
                raise ValueError('Cannot judge an absent answer on row ' + str(i))
            grades[grade] += 1
            sources.append(dict(row=i, lab=lab, model=row['model'], question=row['q'], review=grade,
                                urls=urls, answer_present=bool(text)))
    judged = grades['supported'] + grades['contradicted']
    return dict(profile_reviews=grades, judged=judged,
                accuracy=grades['supported'] / judged if judged else None,
                questions=len({r['q'] for r in rows}), counts=counts, by_assistant=labs,
                profile_citing_assistants=sum(bool(x['profile_links']) for x in labs.values()),
                per_profile={slug: profile_hits[slug] for slug in sorted(roster)},
                per_pilot={slug: pilot_hits[slug] for slug in PILOTS}, profile_citations=sources)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('search_export', type=Path, help='Directory with Pages.csv, Chart.csv and optionally Queries.csv')
    parser.add_argument('answers', type=Path, help='Existing panel JSONL with lab, model, q, urls, ours, named, text')
    args = parser.parse_args()
    answers = [json.loads(s) for s in args.answers.read_text(encoding='utf-8-sig').splitlines() if s.strip()]
    print(json.dumps(dict(search=search(args.search_export), visibility=visibility(answers)), ensure_ascii=False, indent=2))
