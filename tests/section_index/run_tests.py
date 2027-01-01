"""Group assignment (lib/sweep/section_index.py) against the real overviews:
the tradition vote that places common-word Mythology/Religion questions."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent.parent))
from lib.sweep.section_index import SectionIndex

idx = SectionIndex()
passed = failed = 0


def check(name, ok, got=None):
    global passed, failed
    if ok:
        passed += 1
    else:
        failed += 1
        print('FAIL', name, got)


M = ('Mythology', '', '')
GREEK, NORSE = 'Greek and Roman Mythology', 'Norse and Germanic Mythology'
sec = lambda hit: hit[1] if hit else None

bull = ('Zeus took this form to carry off Europa. Poseidon sent one from the sea, and '
        'Pasiphae fell for it, giving birth to the Minotaur. For 10 points, name this animal.')
check('a Greek common link goes to Greek', sec(idx.section_for(*M, 'bulls', bull)) == GREEK, idx.section_for(*M, 'bulls', bull))
check('...but without its text it stays a symbol', 'Symbols' in (sec(idx.section_for(*M, 'bulls')) or ''), idx.section_for(*M, 'bulls'))
mixed = ('Odin rode one with eight legs, Sleipnir. Poseidon created the first of these, and '
         'Thor keeps goats instead. Zeus gave Pegasus a place in the sky.')
check('a mixed common link stays a symbol', 'Symbols' in (sec(idx.section_for(*M, 'horses', mixed)) or ''), idx.section_for(*M, 'horses', mixed))
wolf = 'Odin feeds two of these, Geri and Freki. Fenrir, a son of Loki, is one of these that bites off the hand of Tyr and kills Odin at Ragnarok.'
check('a Norse one goes to Norse', sec(idx.section_for(*M, 'wolves', wolf)) == NORSE, idx.section_for(*M, 'wolves', wolf))
check('an answer with its own entry keeps it, whatever the text names',
      sec(idx.section_for(*M, 'Odin', bull)) == NORSE, idx.section_for(*M, 'Odin', bull))
one = 'Zeus did this. Zeus did that. Zeus again.'
check('one name repeated is not enough', sec(idx.section_for(*M, 'thunderclaps', one)) != GREEK, idx.section_for(*M, 'thunderclaps', one))
lower = 'this is about a bull, zeus, europa, poseidon and minotaur in lower case'
check('only capitalized names count', sec(idx.section_for(*M, 'bulls', lower)) != GREEK, idx.section_for(*M, 'bulls', lower))
lit = idx.section_for('Literature', 'European Literature', '', 'swans', bull)
check('other units ignore the text', lit == idx.section_for('Literature', 'European Literature', '', 'swans'), lit)

print(f'{passed} passed, {failed} failed')
sys.exit(1 if failed else 0)
