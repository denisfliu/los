"""section_index.py — Map any question's answerline to its overview section.

The overview pages group each unit's curated answerlines into thematic
sections (era/school/movement — e.g. "Classical Antiquity" for European
Literature). This module inverts that grouping into a lookup so the
reader can filter the WHOLE question corpus by section, not just the
questions whose answerline happens to have a wiki page.

The index is a pure function of the overview.json files: it is rebuilt
from scratch on every call, so newly synced sets and edited overviews
are reflected automatically at publish time — nothing to invalidate.

    idx = SectionIndex()                      # reads all overview.json
    idx.section_for(category, subcategory, alternate_subcategory, answer)
        -> (unit_slug, section_name) or None

Matching is mechanical: a question's answerline yields candidate keys
(the primary answer plus each acceptable bracket alternative), each
normalized with answerlines.normalize; the first key found in the unit's
section map wins. An answer with no entry of its own falls back to where
the overview mentions it: the section whose blurb and entry notes name it
most often (Fenrir, named under Tyr and Gleipnir, is Norse). What is
named nowhere returns None (the reader offers those as each unit's Other).

Units whose groups are traditions (Mythology, Religion) also read the
question itself, when given: a question left in no group, or in the
unit's catch-all group of common words ("Symbols, Creatures, and Recurring
Motifs"), goes to the tradition its text clearly names — a bull tossup
about Europa, Pasiphae and the Minotaur is Greek. Clearly: 70% or more of
the tradition names it uses, three at least, two of them different. Names
are the proper-name answerlines of each tradition's entries (four letters
or more, in one tradition only), counted where the text capitalizes them.
"""
import json
import re
import sys as _sys
from pathlib import Path as _Path

_sys.path.insert(0, str(_Path(__file__).resolve().parent.parent.parent))
from lib.common import CATEGORIES_DIR
from lib.sweep.answerlines import normalize
from lib.units import unit_for_guide

_ALT_SPLIT = re.compile(r'[;,]| or ')
_LEAD = re.compile(r'^(?:or|accept|and|also accept)\s+', re.I)
_SKIP = re.compile(r'^(?:do not|reject|antiprompt|prompt)\b', re.I)
_PAREN = re.compile(r'\([^)]*\)')   # optional-name / pronunciation groups
_TAG = re.compile(r'<[^>]+>')
_BOLD = re.compile(r'<b><u>(.*?)</u></b>', re.S)


def bold_core(raw: str) -> str | None:
    """The qbreader bold-underline span = the minimal accepted answer
    (e.g. 'Georgia Totto <b><u>O'Keeffe</u></b>' -> 'O'Keeffe'). Returns
    None when the raw answer carries no markup."""
    if not raw:
        return None
    m = _BOLD.search(raw)
    return _TAG.sub('', m.group(1)) if m else None


_ARTICLE = re.compile(r'^(?:the|a|an)\s+', re.I)
_WORD = re.compile(r"[^\W_]+(?:['’][^\W_]+)*")
# Units whose groups are traditions, so a question's names tell its group.
_TRADITION_UNITS = ('mythology', 'religion')


def _proper(answer: str) -> bool:
    """Is the primary answer written as a proper name ("Fenrir", "the
    Odyssey"), not a common word ("bridges", "a dolphin")?"""
    primary = _ARTICLE.sub('', _TAG.sub('', answer or '').split('[')[0].strip(' "“”\'‘’'))
    m = re.search(r'[^\W\d_]', primary)
    return bool(m and m.group(0).isupper())


def candidate_keys(answer: str) -> list[str]:
    """Normalized lookup keys for a raw answerline: the primary answer
    plus each acceptable bracket alternative (rejects/prompts dropped)."""
    if not answer:
        return []
    keys = []
    seen = set()

    def add(s: str):
        # Strip any qbreader markup, then drop parenthetical groups
        # (optional given names like "(Paul)", pronunciation guides) rather
        # than truncating at the first "(", which would blank a leading-
        # parenthetical answer.
        k = normalize(_PAREN.sub(' ', _TAG.sub('', s)))
        if k and k not in seen:
            seen.add(k)
            keys.append(k)

    answer = _TAG.sub('', answer)
    primary = answer.split('[')[0]
    if primary.strip():
        add(primary)
    for seg_group in re.findall(r'\[([^\]]*)\]', answer):
        for seg in _ALT_SPLIT.split(seg_group):
            seg = seg.strip()
            if not seg or _SKIP.match(seg):
                continue
            add(_LEAD.sub('', seg))
    return keys


class SectionIndex:
    """answerline -> section lookup, built from every overview.json."""

    def __init__(self, categories_dir: _Path = CATEGORIES_DIR,
                 topic_index_path: _Path | None = None):
        # unit_slug -> {normalized answerline: section name}
        self._by_unit: dict[str, dict[str, str]] = {}
        # unit_slug -> {last token: section} — only tokens that map to a
        # single section within the unit (ambiguous surnames excluded), so
        # "Georgia Totto O'Keeffe" reaches O'Keeffe's section via "keeffe".
        self._lasttok: dict[str, dict[str, str]] = {}
        # normalized work title -> normalized creator name, from
        # topic_index.json — lets a standalone work answerline inherit its
        # creator's section ("The Persistence of Memory" -> Dalí -> Surrealism).
        self._work_creator: dict[str, str] = {}
        # unit_slug -> [(section, normalized blurb + entry notes/answerlines)]
        # for the mention fallback.
        self._text: dict[str, list[tuple[str, str]]] = {}
        # tradition units: slug -> {first word: [(name words, section)]},
        # and slug -> its catch-all sections of common words
        self._names: dict[str, dict[str, list[tuple[list[str], str]]]] = {}
        self._thematic: dict[str, set[str]] = {}
        self._load_work_index(topic_index_path)
        for ov_path in sorted(categories_dir.glob('*/overview.json')):
            try:
                ov = json.loads(ov_path.read_text(encoding='utf-8'))
            except (OSError, json.JSONDecodeError):
                continue
            sm: dict[str, str] = {}
            texts: list[tuple[str, str]] = []
            for section in ov.get('sections', []):
                name = section.get('name')
                if not name:
                    continue
                parts = [section.get('blurb') or '']
                for entry in section.get('entries', []):
                    self._add_entry(sm, entry, name)
                    parts += self._entry_text(entry)
                    for work in entry.get('works', []):
                        self._add_entry(sm, work, name)
                        parts += self._entry_text(work)
                texts.append((name, ' ' + ' | '.join(normalize(t) for t in parts if t) + ' '))
            if sm:
                slug = ov_path.parent.name
                self._by_unit[slug] = sm
                self._lasttok[slug] = self._last_token_index(sm)
                self._text[slug] = texts
                if slug in _TRADITION_UNITS:
                    self._load_names(slug, ov)

    def _load_work_index(self, topic_index_path: _Path | None) -> None:
        if topic_index_path is None:
            topic_index_path = CATEGORIES_DIR.parent / 'topic_index.json'
        try:
            index = json.loads(_Path(topic_index_path).read_text(encoding='utf-8'))
        except (OSError, json.JSONDecodeError):
            return
        for surface, meta in index.items():
            if meta.get('type') != 'work':
                continue
            creator = normalize(meta.get('topic', ''))
            if not creator:
                continue
            for key in candidate_keys(surface):
                self._work_creator.setdefault(key, creator)

    def _load_names(self, slug: str, ov: dict) -> None:
        owners: dict[str, set[str]] = {}
        thematic: set[str] = set()
        for section in ov.get('sections', []):
            name = section.get('name')
            if not name:
                continue
            raws = []
            for entry in section.get('entries', []):
                for e in [entry] + entry.get('works', []):
                    raws += [e.get('answerline', '')] + [v.get('answerline', '') for v in e.get('variants', [])]
            raws = [r for r in raws if r]
            proper = [r for r in raws if _proper(r)]
            if len(proper) < 0.5 * max(1, len(raws)):
                thematic.add(name)   # mostly common words: not a tradition
                continue
            for r in proper:
                for key in candidate_keys(r):
                    if len(key.replace(' ', '')) >= 4:
                        owners.setdefault(key, set()).add(name)
        first: dict[str, list[tuple[list[str], str]]] = {}
        for key, secs in owners.items():
            if len(secs) == 1:
                words = key.split()
                first.setdefault(words[0], []).append((words, next(iter(secs))))
        self._names[slug] = first
        self._thematic[slug] = thematic

    def _tradition_of(self, slug: str, text: str) -> str | None:
        """The tradition a question's text clearly names (see the module
        docstring), or None."""
        first = self._names.get(slug)
        if not first or not text:
            return None
        words = [(normalize(m.group(0)), m.group(0)[:1].isupper()) for m in _WORD.finditer(text)]
        count: dict[str, int] = {}
        seen: dict[str, set[str]] = {}
        for i, (w, cap) in enumerate(words):
            if not cap or w not in first:
                continue
            for parts, section in first[w]:
                if [x for x, _ in words[i:i + len(parts)]] == parts:
                    count[section] = count.get(section, 0) + 1
                    seen.setdefault(section, set()).add(' '.join(parts))
        if not count:
            return None
        best = max(count, key=count.get)
        n = count[best]
        if n >= 3 and len(seen[best]) >= 2 and n >= 0.7 * sum(count.values()):
            return best
        return None

    @staticmethod
    def _last_token_index(sm: dict[str, str]) -> dict[str, str]:
        by_tok: dict[str, set[str]] = {}
        for key, section in sm.items():
            toks = key.split()
            if len(toks) >= 2:
                by_tok.setdefault(toks[-1], set()).add(section)
        return {tok: next(iter(secs)) for tok, secs in by_tok.items()
                if len(secs) == 1}

    @staticmethod
    def _entry_text(entry: dict) -> list[str]:
        return [entry.get('answerline') or '', entry.get('note') or '', entry.get('blurb') or '']

    def _mentioned_in(self, slug: str, keys: list[str]) -> str | None:
        """The section whose text names a key most often, if one clearly
        does. Whole words only, and keys of 4+ letters (no "sun" in "sunken")."""
        texts = self._text.get(slug) or []
        for key in keys:
            if len(key.replace(' ', '')) < 4:
                continue
            needle = ' ' + key + ' '
            counts = sorted(((t.count(needle), name) for name, t in texts), reverse=True)
            if counts and counts[0][0] and (len(counts) == 1 or counts[0][0] > counts[1][0]):
                return counts[0][1]
        return None

    @staticmethod
    def _add_entry(sm: dict, entry: dict, section: str) -> None:
        for raw in ([entry.get('answerline', '')]
                    + [v.get('answerline', '') for v in entry.get('variants', [])]):
            for key in candidate_keys(raw):
                sm.setdefault(key, section)

    def unit_slug(self, category: str, subcategory: str,
                  alternate_subcategory: str = '') -> str | None:
        u = unit_for_guide(category or '', subcategory or '',
                           alternate_subcategory or '')
        return u.slug if u else None

    def section_for(self, category: str, subcategory: str,
                    alternate_subcategory: str, answer: str, text: str = ''):
        """Return (unit_slug, section_name) or None. `answer` may carry
        qbreader bold-underline markup; the bold core is used as an extra
        candidate. `text`, the question (a bonus's lead-in and part), lets a
        tradition unit place a common-word answer by the names it uses."""
        slug = self.unit_slug(category, subcategory, alternate_subcategory)
        if slug is None:
            return None
        sm = self._by_unit.get(slug)
        if not sm:
            return None
        hit = self._answer_section(slug, sm, answer)
        if text and slug in self._names and (hit is None or hit[1] in self._thematic[slug]):
            section = self._tradition_of(slug, text)
            if section is not None:
                return (slug, section)
        return hit

    def _answer_section(self, slug: str, sm: dict, answer: str):
        # Candidate keys: sanitized answerline (primary + accepted alts),
        # plus the bold-underline core if the raw answer carries markup.
        keys = candidate_keys(_TAG.sub('', answer))
        core = bold_core(answer)
        if core:
            for k in candidate_keys(core):
                if k not in keys:
                    keys.append(k)
        for key in keys:
            section = sm.get(key)
            if section is not None:
                return (slug, section)
        # Last-token fallback: an unambiguous surname/last word. A
        # multi-word candidate contributes its last token (full birth name
        # -> surname); a single-word candidate (e.g. a bold core "Pollock")
        # IS its own surname.
        lt = self._lasttok.get(slug, {})
        for key in keys:
            toks = key.split()
            surname = toks[-1] if toks else None
            if surname:
                section = lt.get(surname)
                if section is not None:
                    return (slug, section)
        # Work -> creator inheritance: a standalone work answerline takes
        # its creator's section, if that creator is sectioned in this unit.
        for key in keys:
            creator = self._work_creator.get(key)
            if not creator:
                continue
            section = sm.get(creator)
            if section is None:
                ctoks = creator.split()
                if ctoks:
                    section = lt.get(ctoks[-1])
            if section is not None:
                return (slug, section)
        # Named in the overview without an entry of its own. Proper names
        # only: a common word ("blue", "hands") lands wherever a note happens
        # to use it.
        if _proper(answer):
            section = self._mentioned_in(slug, keys)
            if section is not None:
                return (slug, section)
        return None

    def stats(self) -> dict:
        return {slug: len(sm) for slug, sm in self._by_unit.items()}
