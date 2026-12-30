"""Put the site password gate (lib/js/gate.js) into every served page.

Run by the deploy on the assembled Pages folder, after every page is built:

    python lib/render/gate.py _site

Each .html file gets the gate inline, right after its <meta charset> (or its
<head> when it has none), plus a robots noindex tag, so the gate runs before
anything else on the page. Files that already carry it are left alone.
Fails if any page could not take it, so the deploy never ships an open page.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
MARK = 'data-los-gate'


def snippet():
    js = (ROOT / 'lib' / 'js' / 'gate.js').read_text(encoding='utf-8')
    if '</script' in js.lower():
        raise SystemExit('gate.js must not contain </script')
    return ('<meta name="robots" content="noindex,nofollow">'
            '<script ' + MARK + '>' + js + '</script>')


def gate_html(html, snip):
    if MARK in html:
        return html
    m = re.search(r'<meta\s+charset[^>]*>', html, re.I)
    if not m:
        m = re.search(r'<head(\s[^>]*)?>', html, re.I)
    if not m:
        return None
    return html[:m.end()] + snip + html[m.end():]


def main(site):
    site = pathlib.Path(site)
    snip = snippet()
    done, bad = 0, []
    for p in sorted(site.rglob('*.html')):
        html = p.read_text(encoding='utf-8')
        out = gate_html(html, snip)
        if out is None:
            bad.append(str(p))
            continue
        if out != html:
            p.write_text(out, encoding='utf-8')
        done += 1
    if bad:
        raise SystemExit('no <head> to gate in:\n  ' + '\n  '.join(bad))
    if not done:
        raise SystemExit('no pages found under ' + str(site))
    print(f'gate: {done} pages')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '_site')
