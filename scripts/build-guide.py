#!/usr/bin/env python3
"""Build a bilingual, offline reference and prompt builder from the skill sources."""
import csv
import json
import re
from collections import defaultdict
from html import escape
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]
DOCS = BASE / 'docs'
SKILL = BASE / 'skills/apple-hig-web/references'
SCRIPTS = BASE / 'scripts'
SITE = 'https://developer.apple.com/design/human-interface-guidelines/'


def read(name):
    return (SCRIPTS / name).read_text(encoding='utf-8')


with (DOCS / 'hig-index.tsv').open(encoding='utf-8') as file:
    pages = {row['slug']: row for row in csv.DictReader(file, delimiter='\t')}
articles = {key for key, row in pages.items() if row['role'] == 'article'}
children = defaultdict(list)
for key, page in pages.items():
    children[page['parent']].append(key)

labels = json.loads(read('locales.json'))
if labels['en'].keys() != labels['ru'].keys():
    raise ValueError('Mismatched translation keys')
titles = {
    'en': {key: row['title'] for key, row in pages.items() if key != 'index'},
    'ru': dict(row.split(' ', 1) for row in read('guide-topics.txt').splitlines()),
}
if titles['ru'].keys() != titles['en'].keys():
    raise ValueError('Check Russian topic names')


def reference(folder, ui):
    entries, principles = {}, []
    for name in ('foundations', 'patterns', 'components', 'inputs', 'technologies'):
        for row in (folder / (name + '.md')).read_text(encoding='utf-8').splitlines():
            if row.startswith('| [') and SITE in row:
                _, heading, text, _ = row.split('|')
                slug = heading.partition(SITE)[2].split(')')[0]
                entries[slug] = '<p>' + escape(text.strip()) + '</p>'
            elif name == 'foundations' and re.match(r'\| (Purpose|Agency|Responsibility|Familiarity|Flexibility|Simplicity|Craft|Delight) ', row):
                _, title, question, example, _ = [escape(s.strip()) for s in row.split('|')]
                principles.append(f'<li><b>{title}</b> {question} {example}</li>')
    if len(principles) != 8:
        raise ValueError('Check the principles table')
    entries['design-principles'] = (
        f'<p>{escape(ui["principles"])}</p><details><summary>{escape(ui["expand"])}</summary>'
        '<ol>' + ''.join(principles) + '</ol></details>'
    )
    if articles != set(entries):
        raise ValueError(f'Check reference tables {articles ^ set(entries)}')
    return entries


def link(key, label, name=None):
    accessible = f' aria-label="{escape(name)}"' if name else ""
    return f'<a href="{SITE}{key}" rel="noreferrer" target="_blank"{accessible}>{escape(label)} <span aria-hidden="true">↗</span></a>'


def count(key):
    return 1 if key in articles else sum(count(k) for k in children[key])


def render(template, lang):
    names, ui = titles[lang], labels[lang]
    entries = reference(SKILL if lang == 'en' else SKILL / 'ru', ui)

    def group(key, depth=2):
        tag = f'h{depth}'
        if key in entries:
            source = pages[key]['title'] if lang == 'ru' else 'Read on Apple Developer'
            accessible = f"{source} — {names[key]}"
            label = escape(ui['addNamed'].format(names[key]))
            return (
                f'<article id="{key}"><div><{tag}>{escape(names[key])}</{tag}>'
                f'{link(key, source, accessible)}{entries[key]}</div>'
                f'<label title="{escape(ui["add"])}"><input type="checkbox" '
                f'aria-label="{label}"></label></article>'
            )
        section = ''.join(group(sub, depth + 1) for sub in children[key])
        return f'<section id="{key}"><{tag}>{link(key, names[key])}</{tag}>{section}</section>'

    buttons = ''.join(
        f'<button type="button" data-key="{key}" aria-pressed="false">{escape(names[key])}<span>{count(key)}</span></button>'
        for key in children['index']
    )
    # Only the authored introduction contains markup. All other strings are plain text.
    def localize(match):
        key = match.group(1)
        return ui[key] if key == 'lead' else escape(ui[key])

    return (re.sub(r'\[\[(\w+)\]\]', localize, template)
            .replace('<!--FILTERS-->', buttons)
            .replace('<!--CONTENT-->', '\n'.join(group(key) for key in children['index']))
            .replace('<!--COUNT-->', str(len(entries))))


template = read('guide.html')
translated = template.split('<div id="app">', 1)[1].split('<!--TRANSLATION-->', 1)[0].rsplit('</div>', 1)[0]
script = '\n'.join([
    'const locales = ' + json.dumps(labels, ensure_ascii=False).replace('<', r'\u003c'),
    read('prompts.js'), read('prompts.ru.js'), read('guide.js')
])
output = (render(template, 'en')
          .replace('<!--TRANSLATION-->', '<template id="ru">' + render(translated, 'ru') + '</template>')
          .replace('<!--BEHAVIOR-->', '<script>\n' + script + '</script>'))
(DOCS / 'guide.html').write_text(output, encoding='utf-8')
print(f'Built docs/guide.html with {len(articles)} articles per language (EN, RU)')
