#!/usr/bin/env python3
"""Compare English and Russian HIG references with Apple's DocC topic tree. Python 3.9+."""
import argparse
import csv
import hashlib
import json
import re
import subprocess
import sys
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / 'skills/apple-hig-web'
INDEX = ROOT / 'docs/hig-index.tsv'
BASE = 'https://developer.apple.com/design/human-interface-guidelines'
DATA = 'https://developer.apple.com/tutorials/data/design/human-interface-guidelines'
FILES = ('foundations', 'patterns', 'components', 'inputs', 'technologies')
HEADERS = ('slug', 'parent', 'role', 'title', 'body_sha256')


def read_tree(directory):
    def fetch(slug):
        if not re.fullmatch('[a-z0-9][a-z0-9-]*', slug):
            raise ValueError(f'Unexpected article path {slug!r}')
        if directory:
            page = json.loads((directory / (slug + '.json')).read_bytes())
        else:
            url = DATA + ('' if slug == 'index' else '/' + slug) + '.json'
            for attempt in range(3):
                try:
                    data = subprocess.check_output(['curl', '-fsS', '--max-time', '45', url])
                    page = json.loads(data)
                    break
                except (subprocess.CalledProcessError, json.JSONDecodeError) as error:
                    if attempt == 2:
                        raise ValueError(f'Could not read {url}') from error
                    time.sleep(2 ** attempt)
        meta = page['metadata']
        children = [path.rsplit('/', 1)[-1].lower()
                    for group in page.get('topicSections', []) for path in group['identifiers']]
        # Keep a fingerprint of the content, never a copy of the full text or illustrations.
        content = [page.get('abstract'), page.get('primaryContentSections')]
        body = json.dumps(content, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
        return meta['role'], meta['title'], hashlib.sha256(body.encode()).hexdigest(), children

    parents = {'index': ''}
    pending, rows = ['index'], {}
    with ThreadPoolExecutor(max_workers=4) as pool:
        while pending:
            batch, pending = pending, []
            for slug, (role, title, fingerprint, children) in zip(batch, pool.map(fetch, batch)):
                rows[slug] = (parents[slug], role, title, fingerprint)
                for child in children:
                    if child in parents:
                        raise ValueError(f'Check navigation, multiple paths to {child}')
                    parents[child] = slug
                    pending.append(child)
    return rows


def check_references(rows, folder):
    issues, links = [], []
    pattern = r'\[([^\]]+)\]\(' + re.escape(BASE) + r'/?([a-z0-9-]*)\)'
    for name in FILES:
        path = folder / (name + '.md')
        for title, subpage in re.findall(pattern, path.read_text(encoding='utf-8')):
            slug = subpage or 'index'
            links.append(slug)
            if slug not in rows:
                issues.append(f'Unknown article {slug} in {name}.md')
                continue
            if rows[slug][2] != title:
                issues.append(f'{slug} should be titled {rows[slug][2]}')
            group = slug
            while rows[group][0] not in ('', 'index'):
                group = rows[group][0]
            target = 'foundations' if group in ('getting-started', 'index') else group
            if target != name:
                issues.append(f'Move {slug} to {target}.md')
    counts = Counter(links)
    for slug in rows:
        if counts[slug] != 1:
            issues.append(f'{slug} has {counts[slug]} links, expected one')
    print(f'{folder.relative_to(SKILL)} · {len(links)} links to {len(rows)} pages')
    return [f'{folder.name} · {issue}' for issue in issues]


def check_links():
    issues = []
    for path in list(SKILL.rglob('*.md')) + list(ROOT.glob('README*.md')) + list((ROOT / 'docs').glob('*.md')):
        for link in re.findall(r'\]\(([^)]+)\)', path.read_text(encoding='utf-8')):
            if not link.startswith(('https://', '#')) and not (path.parent / re.split(r'[?#]', link)[0]).exists():
                issues.append(f'Broken local link in {path.name} to {link}')
    return issues


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group()
    source.add_argument('--data-dir', type=Path, help='Local directory with index.json and <slug>.json')
    source.add_argument('--online', action='store_true', help='Compare all pages with the public Apple site')
    parser.add_argument('--write-index', type=Path, help='Write a candidate TSV snapshot for review')
    options = parser.parse_args()
    if options.write_index and not (options.online or options.data_dir):
        parser.error('Choose --online or --data-dir to generate a snapshot')
    rows = read_tree(options.data_dir) if options.online or options.data_dir else None
    if options.write_index:
        with options.write_index.open('x', encoding='utf-8', newline='') as out:
            writer = csv.writer(out, delimiter='\t', lineterminator='\n')
            writer.writerow(HEADERS)
            writer.writerows((slug, *values) for slug, values in rows.items())
    with INDEX.open(encoding='utf-8') as file:
        reader = csv.reader(file, delimiter='\t')
        if tuple(next(reader)) != HEADERS:
            raise ValueError('Check the index header')
        saved = {key: tuple(value) for key, *value in reader}
    base = SKILL / 'references'
    issues = check_references(rows or saved, base) + check_references(rows or saved, base / 'ru')
    issues.extend(check_links())
    if rows:
        for key in sorted(set(saved) | set(rows)):
            if key not in saved:
                issues.append(f'New page {key}')
            elif key not in rows:
                issues.append(f'Removed page {key}')
            elif saved[key] != rows[key]:
                changes = [field for field, a, b in zip(HEADERS[1:], saved[key], rows[key]) if a != b]
                issues.append(f'Review {key} ({", ".join(changes)})')
    for issue in issues:
        print(issue, file=sys.stderr)
    return int(bool(issues))


if __name__ == '__main__':
    sys.exit(main())
