"""Reproduce the aggregate checks for the early story in docs/GROWTH.md.

Optional editorial tool. Use a directory of the five pinned files, or pass
--github to read public Wordbank files in memory via gh. Requires pyarrow.
No child IDs, learner data or individual responses are selected for output.
"""
import argparse
import base64
import hashlib
import io
import json
from pathlib import Path
import subprocess

import pyarrow.compute as pc
import pyarrow.feather as feather
import pyarrow.parquet as pq

SOURCE = {
    'french_french_wg.parquet': '2bfe51f3b55f22ecbc983f855b5375f3eca8c6fb',
    'french_french_ws.parquet': '40f9a66ce4eed03b78fcfc2ef949ad181d46b728',
    'spanish_mexican_wg.parquet': '5dc06dd7f8ace92c7feb738f13223c775bf95532',
    'spanish_mexican_ws.parquet': '337de464f67a8a83ff2c4a33db3ce904ce1ebf43',
    'grammar_summary.feather': 'f0d626c3631c3228f010003690e8c37b7308ffda'
}
# Verify the numbers shown in the journal directly against the source forms.
# Item IDs and the questions asked differ between the two inventories.
DATA = Path(__file__).resolve().parents[1] / 'src/learning/growth/firstReports.json'
PICTURES = json.loads(DATA.read_text(encoding='utf-8'))
# Different item IDs, same nouns. Pair by the picture key and check the
# exact inventory term on both forms. The grammar sample is separate.
LATER = json.loads(DATA.with_name('laterReports.json').read_text(encoding='utf-8'))
# The two production counts here correspond to 18 and 24 months.
EARLY = {
    'french_french': ((64, 193), {
        406: ('maman', 51, 183), 413: ('papa', 51, 182), 22: ('coucou', 39, 174),
        305: ('eau', 31, 159), 639: ('là', 17, 119), 653: ('encore', 27, 150),
        649: ('aussi', 2, 45), 672: ('je', 1, 29), 614: ('vouloir', 1, 37)
    }),
    'spanish_mexican': ((75, 126), {
        360: ('mamá', 68, 117), 387: ('hola', 37, 94), 70: ('agua', 70, 118),
        111: ('pan', 53, 109), 651: ('más', 41, 97), 431: ('querer', 11, 53)
    })
}


def source(path, name):
    digest = SOURCE[name]
    if path:
        raw = (path / name).read_bytes()
    else:
        repo = 'wordbank-book' if name.endswith('.feather') else 'wordbank-datapage'
        response = subprocess.check_output(['gh', 'api', f'repos/langcog/{repo}/git/blobs/{digest}'])
        raw = base64.b64decode(json.loads(response)['content'])
    if hashlib.sha1(f'blob {len(raw)}\0'.encode() + raw).hexdigest() != digest:
        raise ValueError(f'Unexpected Wordbank revision for {name}')
    return io.BytesIO(raw)


def selected(table, **filters):
    for key, value in filters.items():
        table = table.filter(pc.equal(table[key], value))
    return table


def check(label, actual, expected):
    if actual != expected:
        raise ValueError(f'{label} came to {actual} instead of {expected}')
    print(label, actual)


def item_at(table, item, name, age):
    rows = selected(table, age=age, item_id=f'item_{item}')
    if pc.unique(rows['item_definition']).to_pylist() != [name]:
        raise ValueError(f'Unexpected item {item} for {name}')
    return rows


def tally(rows, key):
    return pc.sum(rows[key]).as_py(), pc.count(rows[key]).as_py()


def words(path, lang):
    cols = ['age', 'item_id', 'item_definition', 'produces']
    wg = pq.read_table(source(path, lang + '_wg.parquet'), columns=cols + ['understands'])
    code = 'fr' if lang == 'french_french' else 'es'
    sample = PICTURES[code]
    n = sample['reports']
    for entry in sample['items'].values():
        name = entry['word']
        rows = item_at(wg, entry['id'], name, 12)
        both = selected(rows, understands=True, produces=True)
        check(f'{lang} WG 12 mo · {name} · understands, produces, both',
              (tally(rows, 'understands'), tally(rows, 'produces'), len(both)),
              ((entry['understood'], n), (entry['said'], n), entry['said']))
    del wg
    ws = pq.read_table(source(path, lang + '_ws.parquet'), columns=cols + ['category'])
    later = LATER[code]
    check(f'{lang} WS · pictured nouns', sorted(later['items']), sorted(sample['items']))
    for picture, earlier in sample['items'].items():
        entry = later['items'][picture]
        name = earlier['word']
        for age in ('18', '24', '30'):
            rows = item_at(ws, entry['id'], name, int(age))
            if picture == 'water':
                # French has two "eau" entries on both forms. Use the drink.
                check(f'{lang} WS · water category at {age} mo',
                      pc.unique(rows['category']).to_pylist(), ['food_drink'])
            check(f'{lang} WS · {name} · produces at {age} mo', tally(rows, 'produces'),
                  (entry['said'][age], later['reports'][age]))
    (n18, n24), items = EARLY[lang]
    for item, (name, says18, says24) in items.items():
        counts = tuple(tally(item_at(ws, item, name, age), 'produces') for age in (18, 24))
        check(f'{lang} WS · {name} · produces at 18, 24 mo', counts, ((says18, n18), (says24, n24)))


def combinations(path):
    grammar = feather.read_table(source(path, 'grammar_summary.feather'),
                                 columns=['language', 'coded_type', 'age', 'positive', 'num_items'])
    grouped = selected(grammar, coded_type='combine')
    check('French (French) · combine rows available', len(selected(grouped, language='French (French)')), 0)
    for age, expected in [(18, (24, 63)), (24, (79, 89)), (30, (60, 62))]:
        sample = selected(grouped, age=age, language='Spanish (Mexican)')
        check(f'Spanish (Mexican) · positive combining report at {age} mo', tally(sample, 'positive'), expected)

    # A complexity row aggregates a set of paired constructions. Check the
    # published aggregates per inventory, never map a player's score to age.
    complexity = selected(grammar, coded_type='complexity')
    for code, lang, size, rows in [
        ('fr', 'French (French)', 16, [(16, 41, 40, 1), (23, 33, 25, 2), (24, 36, 18, 5)]),
        ('es', 'Spanish (Mexican)', 37, [(18, 63, 53, 1), (24, 89, 28, 21), (30, 62, 7, 27)])
    ]:
        for age, n, zero, majority in rows:
            if age == 24:
                check(f'{lang} · grammar counts shown in the journal', LATER[code]['grammar'],
                      dict(month=age, pairs=size, reports=n, none=zero, overHalf=majority))
            sample = selected(complexity, language=lang, age=age)
            check(f'{lang} · items at {age} mo', pc.unique(sample['num_items']).to_pylist(), [size])
            counts = sample['positive']
            check(f'{lang} · reports / none / over half at {age} mo',
                  (len(counts), pc.sum(pc.equal(counts, 0)).as_py(),
                   pc.sum(pc.greater(counts, size // 2)).as_py()), (n, zero, majority))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument('--files', type=Path, help='Local directory containing the five reference files')
    mode.add_argument('--github', action='store_true', help='Read the public files in memory with gh')
    args = parser.parse_args()
    for language in EARLY:
        words(args.files, language)
    combinations(args.files)
    print('All checks refer to samples, not developmental deadlines.')
