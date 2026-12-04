"""Replace or delete whole question cards in a content Markdown file.

Usage: python -I scripts/cards.py <file.md> <edits.md>
edits.md holds blocks like:
    @@@ <exact start of the ### heading to replace (without '### ')>
    <new markdown, may be empty to delete the card; may hold several ### cards>
A card runs from its ### line to the next ###/## line (outside code fences).
"""
import re
import sys
from pathlib import Path


def card_span(lines, start_prefix):
    idx = [i for i, l in enumerate(lines) if l.startswith('### ' + start_prefix)]
    if len(idx) != 1:
        sys.exit(f'{len(idx)} matches for heading: {start_prefix!r}')
    i = idx[0]
    fence = False
    j = i + 1
    while j < len(lines):
        if lines[j].startswith('```'):
            fence = not fence
        if not fence and re.match(r'^#{2,3} ', lines[j]):
            break
        j += 1
    return i, j


def main():
    target, edits = Path(sys.argv[1]), Path(sys.argv[2])
    lines = target.read_text(encoding='utf-8').split('\n')
    blocks = re.split(r'^@@@ ', edits.read_text(encoding='utf-8'), flags=re.M)[1:]
    for b in blocks:
        head, _, body = b.partition('\n')
        i, j = card_span(lines, head.strip())
        new = body.strip('\n')
        lines[i:j] = (new.split('\n') + ['']) if new else []
    target.write_text('\n'.join(lines), encoding='utf-8')
    print(f'{target.name}: {len(blocks)} card edits applied')


if __name__ == '__main__':
    main()
