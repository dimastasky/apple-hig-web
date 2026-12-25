#!/usr/bin/env python3
"""Package only the installable skill. Stable entry order and timestamps keep diffs small."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1]
skill = root / 'skills/apple-hig-web'
archive = root / 'docs/apple-hig-web.zip'
required = ['SKILL.md', 'LICENSE', 'agents/openai.yaml', 'scripts/measure-ui.mjs']
references = ['foundations', 'patterns', 'components', 'inputs', 'technologies', 'web-checks', 'react-bits']
required += [f'references/{lang}{name}.md' for lang in ('', 'ru/') for name in references]
required.append('references/ru/overview.md')
if (skill / 'LICENSE').read_bytes() != (root / 'LICENSE').read_bytes():
    raise ValueError('Keep both copies of the license identical')
contents = {}
for path in sorted(required):
    source = skill / path
    if not source.resolve().is_relative_to(skill.resolve()) or source.is_symlink():
        raise ValueError(f'Unexpected symlink in {path}')
    contents[f'{skill.name}/{path}'] = source.read_bytes()

with ZipFile(archive, 'w') as package:
    for name, data in contents.items():
        entry = ZipInfo(name)
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        package.writestr(entry, data, compress_type=ZIP_DEFLATED)
with ZipFile(archive) as package:
    if package.testzip() is not None or any(package.read(k) != v for k, v in contents.items()):
        raise ValueError('Check the skill archive')
print(f'Packaged {len(contents)} files in {archive.name}')
