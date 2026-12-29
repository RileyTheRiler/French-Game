"""Reproduce the aggregate checks for the early story in docs/GROWTH.md.

Optional editorial tool. Use a directory of the five pinned files, or pass
--github to read public Wordbank files in memory via gh. Requires pyarrow.
Use form IDs only in memory to match two entries on the same checklist.
Never print identifiers or individual responses.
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
PREVIEW = json.loads(DATA.with_name('previewReports.json').read_text(encoding='utf-8'))
GARDEN = json.loads((DATA.parent.parent / 'garden/locationReports.json').read_text(encoding='utf-8'))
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


def production_marks(rows):
    """Return all form IDs with a response, and the subset marked as said."""
    if rows['data_id'].null_count or pc.count_distinct(rows['data_id']).as_py() != len(rows):
        raise ValueError('Need one entry per checklist and item')
    complete = rows.filter(pc.is_valid(rows['produces']))
    marked = complete.filter(pc.equal(complete['produces'], True))
    return set(complete['data_id'].to_pylist()), set(marked['data_id'].to_pylist())


def same_reports(ws, code, words):
    # These are co-reported vocabulary entries. There is no observation of
    # the words being combined or of an inflected verb such as "veux".
    info = LATER[code]
    verb = info['want']
    for month, total in info['reports'].items():
        age = int(month)
        sample = selected(ws, age=age)
        forms = item_at(sample, verb['id'], verb['word'], age)
        complete, wants = production_marks(forms)
        # 11 entries at 30 months in the Mexican Spanish extract are null
        # for all of these items. Do not count them as negative responses.
        missing = 11 if (code, age) == ('es', 30) else 0
        check(f"{code} · {verb['word']} at {age} mo · marked / complete / missing",
              (len(wants), len(complete), len(forms) - len(complete)), (verb['said'][month], total, missing))
        if code == 'fr' and age == 24:
            je_complete, pronouns = production_marks(item_at(sample, 672, 'je', age))
            if je_complete != complete:
                raise ValueError('French pronoun and verb samples differ')
        for obj, record in info['items'].items():
            noun = words[obj]['word']
            forms = item_at(sample, record['id'], noun, age)
            available, marked = production_marks(forms)
            if available != complete or len(forms) - len(available) != missing:
                raise ValueError(f'Unmatched responses for {noun} at {age} months')
            joint = wants & marked
            check(f"{code} · {noun} and {verb['word']} at {age} mo", len(joint), record['withVerb'][month])
            if code == 'fr' and age == 24:
                check(f"fr · {noun}, vouloir and je at {age} mo", len(joint & pronouns), record['withJeAt24'])


def story_reports(ws, code):
    """Compare the same valid reports. A pair need not have been uttered together."""
    guide = GARDEN[code]
    if guide['reports'] != LATER[code]['reports']:
        raise ValueError('Garden and journal denominators differ')
    # Check garden and preview terms on the same forms. In Mexican Spanish
    # the exact question "por qué" is listed. It cannot stand in for "porque".
    items = {**guide['items'], **PREVIEW[code]['items']}
    if code == 'es':
        terms = pc.unique(ws['item_definition']).to_pylist()
        if any(term and term.strip().casefold() == 'porque' for term in terms):
            raise ValueError('Recheck the Spanish entry for because')
    for month, total in guide['reports'].items():
        sample = selected(ws, age=int(month))
        complete = None
        marked = {}
        for name, item in items.items():
            rows = item_at(sample, item['id'], item['word'], int(month))
            present, marked[name] = production_marks(rows)
            if complete is None:
                complete = present
            if present != complete or len(present) != total:
                raise ValueError(f'Unmatched reports for {name} at {month} months')
            check(f"{code} · {item['word']} at {month} mo · said", len(marked[name]), item['said'][month])
        check(f'{code} · and, yesterday at {month} mo',
              len(marked['and'] & marked['yesterday']), items['and']['withYesterday'][month])
        if code == 'fr':
            check(f'{code} · why, because at {month} mo',
                  len(marked['why'] & marked['because']), items['why']['withBecause'][month])
        for key in ('ball', 'book', 'bear', 'mum'):
            item = guide['items'][key]
            for other, field in [('point', 'withPlace'), ('ask', 'withQuestion')]:
                label = guide['items'][other]['word']
                check(f"{code} · {item['word']} and {label} at {month} mo",
                      len(marked[key] & marked[other]), item[field][month])


def words(path, lang):
    cols = ['age', 'item_id', 'item_definition', 'produces']
    wg = pq.read_table(source(path, lang + '_wg.parquet'), columns=cols + ['understands'])
    code = 'fr' if lang == 'french_french' else 'es'
    sample = PICTURES[code]
    n = sample['reports']
    hints = PREVIEW[code].get('cues', {})
    for entry in [*sample['items'].values(), PREVIEW[code]['early'], *hints.values()]:
        name = entry['word']
        rows = item_at(wg, entry['id'], name, 12)
        both = selected(rows, understands=True, produces=True)
        check(f'{lang} WG 12 mo · {name} · understands, produces, both',
              (tally(rows, 'understands'), tally(rows, 'produces'), len(both)),
              ((entry['understood'], n), (entry['said'], n), entry['said']))
    del wg
    ws = pq.read_table(source(path, lang + '_ws.parquet'), columns=cols + ['category', 'data_id'])
    same_reports(ws, code, sample['items'])
    story_reports(ws, code)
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

    check('Spanish (Mexican) · separate combining item shown in the journal',
          LATER['es']['combinations'], dict(month=24, reported=79, reports=89))

    # Reproduce the research note only. The authors explicitly filter France
    # French out of grammar_morphosyntax in 013-grammar.Rmd. A summary file
    # containing rows does not mean the analysis included them.
    complexity = selected(grammar, coded_type='complexity')
    french = selected(complexity, language='French (French)')
    check('French summary rows excluded from the grammar analysis', len(french), 119)
    for age, n, zero, majority in [(18, 63, 53, 1), (24, 89, 28, 21), (30, 62, 7, 27)]:
        sample = selected(complexity, language='Spanish (Mexican)', age=age)
        check(f'Spanish (Mexican) · items at {age} mo', pc.unique(sample['num_items']).to_pylist(), [37])
        counts = sample['positive']
        check(f'Spanish (Mexican) · reports / none / over half at {age} mo',
              (len(counts), pc.sum(pc.equal(counts, 0)).as_py(),
               pc.sum(pc.greater(counts, 18)).as_py()), (n, zero, majority))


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
