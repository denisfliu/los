"""build_reader.py — Generate reader.html (the question reader) at repo root.

The page is a static shell: all question data is fetched at view time from
the R2 data plane (catalog.json + topics.json at boot, set shards lazily)
via lib/js/qdata.js; the app logic lives in lib/js/reader.js. Colours come
from theme.theme_vars_css() (light + dark, qbsuite look).

Look: Fluent 2 (Microsoft's design system), as web components from
lib/js/fluent.js (built by tools/fluent/build.sh), which also sets Fluent's
theme tokens; the reader's own colour names map onto those tokens.

Layout: a top bar (view tabs, Wiki, Multiplayer, Sign in), a toolbar above
the question (Tossups/Bonuses toggles, Categories, Difficulty, Set or list,
Reading), and one centred question column. Difficulty and Set or list open
popovers (bottom sheets on a phone, via lib/js/mobile.js); Reading opens a
drawer from the right. Optional right column: the similar-clues panel, or
the read-only session column.

Usage:
    python lib/render/build_reader.py
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent.parent))
from lib.common import ROOT
from lib.render.theme import (cache_buster, layout_switch_script,
                              sheet_css, theme_vars_css)


def js_v(name: str) -> str:
    """Cache-buster for a lib/js asset (Pages caches JS ~10 min; a fresh
    page must never run a stale script)."""
    return cache_buster(ROOT / "lib" / "js" / name)


def page_html() -> str:
    return f"""<!DOCTYPE html>
<html lang="en" data-layout="desktop">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{layout_switch_script()}
<script src="lib/js/fluent.js?v={js_v('fluent.js')}"></script>
<title>Library of Stock — Reader</title>
<style>
{theme_vars_css()}
:root {{
  /* Fluent 2 tokens (set by lib/js/fluent.js, light or dark with the page) */
  --page: var(--colorNeutralBackground2);
  --bg: var(--colorNeutralBackground1); --raised: var(--colorNeutralBackground1); --inset: var(--colorNeutralBackground1);
  --border: var(--colorNeutralStroke2); --line2: var(--colorNeutralStroke3);
  --text: var(--colorNeutralForeground1); --bright: var(--colorNeutralForeground1);
  --muted: var(--colorNeutralForeground3); --faint: var(--colorNeutralForeground4);
  --wiki: var(--colorBrandForegroundLink); --link: var(--colorBrandForegroundLink); --hover: var(--colorSubtleBackgroundHover);
  --accent: var(--c-accent); --accent-dim: var(--c-selline);
  --good: var(--colorStatusSuccessForeground1); --bad: var(--colorStatusDangerForeground1); --warn: var(--colorStatusWarningForeground1);
  --pick: var(--colorNeutralBackground1Selected); --pickline: var(--colorNeutralStroke1);
  --sans: var(--fontFamilyBase);
  --serif: 'Linux Libertine', Georgia, serif;
  --card: var(--colorNeutralBackground1); --cardshadow: var(--shadow4); --radius: var(--borderRadiusMedium);
}}
* {{ box-sizing: border-box; }}
/* Reset everything but Fluent's components: a page rule beats a component's
   own (:host) styles, so a blanket reset would strip their padding. */
:where(*:not(fluent-accordion, fluent-accordion-item, fluent-anchor-button, fluent-badge, fluent-button, fluent-checkbox,
  fluent-divider, fluent-drawer, fluent-drawer-body, fluent-dropdown, fluent-field, fluent-listbox, fluent-menu-button,
  fluent-option, fluent-radio, fluent-radio-group, fluent-slider, fluent-switch, fluent-tab, fluent-tablist,
  fluent-text-input, fluent-textarea, fluent-toggle-button)) {{ margin: 0; padding: 0; }}
html {{ background: var(--page); }}
body {{
  font-family: var(--sans); background: var(--page); color: var(--text);
  font-size: 15px; line-height: 1.5; min-height: 100vh; -webkit-font-smoothing: antialiased;
}}
a {{ color: var(--link); text-decoration: none; }}
a:hover {{ text-decoration: underline; }}
button {{ font-family: var(--sans); cursor: pointer; }}
:focus-visible {{ outline: 2px solid var(--link); outline-offset: 1px; }}

/* ---------- top bar: Fluent subtle tab list + subtle buttons ---------- */
.topbar {{
  display: flex; align-items: center; gap: 12px; position: relative; min-height: 48px;
  padding: 0 20px; background: var(--colorNeutralBackground1);
  border-bottom: var(--strokeWidthThin) solid var(--colorNeutralStroke2);
}}
.topbar .home {{ color: var(--text); font-weight: var(--fontWeightSemibold); font-size: var(--fontSizeBase400); }}
.topbar .home:hover {{ text-decoration: none; }}
.topbar .crumb {{ color: var(--muted); margin-left: -6px; font-size: var(--fontSizeBase400); }}
.topbar .sp {{ flex-grow: 1; }}
.viewtabs {{ display: flex; align-items: center; gap: 4px; }}
.menubtn {{ display: none; }}

.wrap {{ max-width: 808px; margin: 0 auto; padding: 1.4rem 1.5rem 3.5rem; }}
.wrap[data-view="stats"], .wrap[data-view="history"], .wrap[data-view="missed"] {{ max-width: 1040px; }}
/* With a side column: the 760px question column + 24px gap + 300px side,
   so the toolbar above spans exactly the two. */
.wrap:has(#cluepanel.show), .wrap:has(#sessrail:not([hidden])) {{ max-width: 1132px; }}
.wrap:not([data-view="play"]) #pills {{ display: none; }}
/* The session column only shows from 1200px, or 960px in a room, where it
   is the leaderboard (reader.js syncSession, RAIL_MQ / RAIL_MQ_ROOM). It
   carries the session score, so the tally line steps aside. A room's column
   narrows to 240px before the question column does. */
body[data-room="on"] #sessrail {{ flex: 0 1 300px; min-width: 240px; }}
.wrap:has(#sessrail:not([hidden])) .sessline {{ display: none; }}
/* Which layout a control belongs to (mobile.js sets html[data-layout]). */
html[data-layout="desktop"] .m-only {{ display: none !important; }}
/* The Reading drawer shows only what applies to the kind being played. */
html[data-kind="bonuses"] .t-only, html:not([data-kind="bonuses"]) .b-only {{ display: none !important; }}

/* ---------- toolbar above the question (Fluent subtle buttons) + popovers ---------- */
.qbar {{
  display: flex; align-items: center; flex-wrap: wrap; gap: 4px; padding: 4px;
  background: var(--colorNeutralBackground1); border-radius: var(--radius); box-shadow: var(--shadow2);
}}
.qbar > * {{ flex: none; }}
.qbar .sep {{ width: var(--strokeWidthThin); align-self: stretch; margin: 4px 6px; background: var(--colorNeutralStroke2); }}
.qbar fluent-button, .qbar fluent-menu-button, .qbar fluent-toggle-button {{ white-space: nowrap; }}
.sessline {{ font-size: var(--fontSizeBase200); color: var(--muted); margin-left: auto; padding: 0 8px; font-variant-numeric: tabular-nums;
  white-space: nowrap; }}
.sessline b {{ color: var(--text); font-weight: var(--fontWeightSemibold); }}
.sessline:empty {{ display: none; }}
/* A popover is a .los-sheet: a bottom sheet on a phone (mobile.js), an
   anchored Fluent popover surface under its button on desktop (reader.js
   positions it). */
html[data-layout="desktop"] .pop {{
  position: absolute; right: auto; bottom: auto; width: 340px; max-width: calc(100vw - 24px);
  max-height: min(72vh, 620px); border: var(--strokeWidthThin) solid var(--colorTransparentStroke);
  border-radius: var(--radius); background: var(--colorNeutralBackground1);
  box-shadow: var(--shadow16); padding-bottom: 0;
}}
html[data-layout="desktop"] #pop-set {{ width: 452px; }}
html[data-layout="desktop"] #pop-diff {{ width: 240px; }}
#listin::part(control) {{ font: 12px/1.4 var(--fontFamilyMonospace); }}
html[data-layout="desktop"] .pop .los-sheet-handle {{ display: none; }}
html[data-layout="desktop"] .pop .los-sheet-body {{ padding: 0.95rem 1rem 0.6rem; }}
html[data-layout="desktop"] .los-backdrop {{ display: none !important; }}
html[data-layout="desktop"] body.los-sheet-open {{ overflow: auto; }}
.pop .panel {{ border: none; border-radius: 0; background: none; padding: 0; margin: 0 0 0.9rem; }}
.pop .panel + .panel {{ border-top: 1px solid var(--border); padding-top: 0.85rem; }}

/* ---------- mobile layout (html[data-layout="mobile"], set by the head
   script from theme.layout_switch_script; MOBILE_MQ is the one breakpoint).
   Popovers become bottom sheets, the pills scroll sideways, the view tabs
   fold into a Menu, and the action buttons move to the fixed bottom bar
   #mbar (the timerbar node moves into it). ---------- */
#mbar, .taphint {{ display: none; }}
html[data-layout="mobile"] .topbar {{ padding: 0 8px 0 16px; }}
html[data-layout="mobile"] .menubtn {{ display: inline-flex; margin-left: auto; }}
html[data-layout="mobile"] .viewtabs {{ display: none; }}
html[data-layout="mobile"] .topbar.menu-open .viewtabs {{
  display: flex; flex-direction: column; align-items: stretch; gap: 0;
  position: absolute; right: 8px; top: calc(100% - 4px); z-index: 80; min-width: 13rem;
  background: var(--colorNeutralBackground1); border-radius: var(--radius); box-shadow: var(--shadow16); padding: 4px;
}}
html[data-layout="mobile"] .topbar.menu-open .viewtabs > fluent-button,
html[data-layout="mobile"] .topbar.menu-open .viewtabs > fluent-anchor-button {{ justify-content: flex-start; min-height: 40px; }}
html[data-layout="mobile"] .wrap {{ padding: 12px 12px calc(150px + env(safe-area-inset-bottom)); }}
html[data-layout="mobile"] .qcard {{ box-shadow: none; padding: 12px; }}
html[data-layout="mobile"] .chip {{ padding: 0.4rem 0.9rem; font-size: 0.92rem; }}
html[data-layout="mobile"] .seg button {{ padding: 0.55rem 0.2rem; font-size: 0.9rem; }}
html[data-layout="mobile"] .qtext {{ min-height: 8rem; }}
html[data-layout="mobile"] kbd, html[data-layout="mobile"] [data-kbd]::after {{ display: none; }}
/* Live-question run-out: while a question is live, reader.js unhides the
   spacer so the revealing text can be scrolled anywhere on screen. */
#qspacer {{ height: 70vh; height: 70svh; }}
html[data-layout="mobile"] .controls > #mainbtn, html[data-layout="mobile"] .controls .quietrow {{ display: none; }}
html[data-layout="mobile"] .kbdhint {{ display: none; }}
html[data-layout="mobile"] .taphint {{ display: block; }}
html[data-layout="mobile"] #mbar {{
  display: block; position: fixed; left: 0; right: 0; bottom: 0; z-index: 50;
  background: var(--colorNeutralBackground1); box-shadow: var(--shadow8);
  padding: 0 1rem env(safe-area-inset-bottom);
}}
/* The bar drives the question: only the reader view has one. */
body:has(.wrap:not([data-view="play"])) #mbar {{ display: none; }}
#mbar-timer {{ display: flex; margin: 0 -1rem; }}
#mbar-timer .timerbar {{ position: static; border-radius: 0; width: 100%; height: 3px; }}
.mbar-main {{ padding-top: 0.6rem; }}
.mbar-btns {{ display: flex; justify-content: space-around; padding: 0.25rem 0 0.55rem; }}
.mbar-btns fluent-button {{ min-height: 44px; }}
#m-main {{ width: 100%; }}
.los-sheet-body .dtree .dw {{ min-height: 40px; }}
.los-sheet-body .dtree .twist {{ width: 24px; height: 24px; line-height: 24px; }}
/* Stats view on a narrow screen */
.tablewrap {{ overflow-x: auto; -webkit-overflow-scrolling: touch; max-width: 100%; }}
html[data-layout="mobile"] .bar {{ width: 56px; }}
html[data-layout="mobile"] table.acc td, html[data-layout="mobile"] table.acc th {{ padding-left: 0.35rem; padding-right: 0.35rem; }}
html[data-layout="mobile"] .facetlbl {{ width: 100%; }}
html[data-layout="mobile"] .d-only {{ display: none !important; }}
{sheet_css()}

/* ---------- control panels (live inside the popovers) ---------- */
.panel {{ background: var(--raised); border: 1px solid var(--border); border-radius: 8px; padding: 0.85rem 0.95rem; margin-bottom: 0.9rem; }}
.panel h2 {{
  font-size: var(--fontSizeBase300); font-weight: var(--fontWeightSemibold); color: var(--text); margin-bottom: 0.55rem;
  display: flex; align-items: baseline;
}}
.panel h2 .count {{ margin-left: auto; font-weight: 400; color: var(--muted); font-size: 13px; font-variant-numeric: tabular-nums; }}
.panel h2 .count b {{ color: var(--text); font-weight: 600; }}
.chips {{ display: flex; flex-wrap: wrap; gap: 0.3rem; }}
/* Fluent small outline button / its checked state */
.chip {{
  border: var(--strokeWidthThin) solid var(--colorNeutralStroke1); background: var(--colorNeutralBackground1); color: var(--text);
  border-radius: var(--radius); padding: 1px 8px; min-height: 24px; font-size: var(--fontSizeBase200); user-select: none;
}}
.chip:hover {{ background: var(--colorNeutralBackground1Hover); border-color: var(--colorNeutralStroke1Hover); }}
.chip.on {{ background: var(--colorNeutralBackground1Selected); border-color: var(--colorNeutralStroke1); font-weight: var(--fontWeightSemibold); }}
/* Difficulty popover: one Fluent checkbox per level, its count beside it */
.difflist {{ display: grid; grid-template-columns: 1fr 1fr; grid-auto-flow: column; gap: 0 8px; }}   /* rows set in reader.js: numbers run down each column */
.difflist fluent-field {{ font-variant-numeric: tabular-nums; }}
.difflist .n {{ color: var(--muted); font-size: var(--fontSizeBase200); margin-left: 4px; }}
.chip .n {{ color: var(--muted); font-weight: 400; font-size: 0.75rem; font-variant-numeric: tabular-nums; }}
.subhead {{ font-size: 0.78rem; color: var(--muted); margin: 0.7rem 0 0.35rem; }}
/* Category picker: qbreader's modal (outlined, colour-coded buttons; filled
   = on) plus a Group column, one block per unit in scope. The category
   colours are qbreader's own, the same in both themes. */
.cmodal {{ position: fixed; inset: 0; z-index: 95; background: var(--colorBackgroundOverlay); overflow-y: auto;
  padding: 1.75rem max(16px, env(safe-area-inset-right, 0px)) 1.75rem max(16px, env(safe-area-inset-left, 0px)); }}
.cbox {{ max-width: 1060px; margin: 0 auto; background: var(--colorNeutralBackground1); border-radius: var(--borderRadiusXLarge); box-shadow: var(--shadow64); }}
.chead {{ display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; padding: .8rem 1rem; border-bottom: 1px solid var(--border); }}
.chead h2 {{ font-size: 17px; font-weight: 600; color: var(--bright); }}

.chead .cnt {{ font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; margin-left: auto; }}

.ccols {{ display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(0, 1.35fr); gap: 1rem; padding: 1rem; }}
.ccols h3 {{ text-align: center; font-size: 15px; font-weight: 600; margin: 0 0 .4rem; color: var(--bright); }}
.chint {{ text-align: center; color: var(--muted); font-size: 13px; padding: .3rem 0; }}
.cb {{ display: block; width: 100%; margin: .25rem 0; padding: .3rem .5rem; font-size: 13.5px; text-align: center;
  background: transparent; border: 1px solid var(--k); color: var(--k); border-radius: 0; }}
.cb[aria-pressed="true"], .gb[aria-pressed="true"], .gall[aria-pressed="true"] {{ background: var(--k); color: #fff; }}
.k-lit {{ --k: #4f7cac; }} .k-hist {{ --k: #00a67c; }} .k-sci {{ --k: #d9483b; }} .k-arts {{ --k: #e8740c; }} .k-other {{ --k: #7d858e; }}
.gunit {{ margin-bottom: .7rem; }}
.guhead {{ display: flex; align-items: baseline; gap: .5rem; font-size: 12.5px; color: var(--muted); margin: .1rem 0 .25rem; }}
.guhead b {{ color: var(--text); font-weight: 600; }}
.gall {{ margin-left: auto; font-size: 12px; padding: .05rem .5rem; border: 1px solid var(--k); color: var(--k); background: transparent; }}
.gchips {{ display: flex; flex-wrap: wrap; gap: .25rem; }}
.gb {{ font-size: 12.5px; padding: .15rem .5rem; border: 1px solid var(--k); color: var(--k); background: transparent; text-align: left; }}
.cb:focus-visible, .gb:focus-visible, .gall:focus-visible {{ outline: 2px solid var(--link); outline-offset: 2px; }}
html[data-layout="mobile"] .ccols {{ grid-template-columns: minmax(0, 1fr); }}
html[data-layout="mobile"] .cmodal {{ padding: 0; }}
html[data-layout="mobile"] .cbox {{ border-radius: 0; min-height: 100%; }}
/* Set picker + packet grid */
#setq {{ display: block; width: 100%; max-width: none; }}
#setq::part(root) {{ width: 100%; }}
.setlist {{ margin-top: .5rem; max-height: 250px; overflow-y: auto; border-top: 1px solid var(--border); }}
.setyear {{ font-size: 12px; color: var(--muted); padding: .5rem .2rem .2rem; font-variant-numeric: tabular-nums; }}
.setrow {{ display: grid; grid-template-columns: 1fr auto; gap: .1rem .8rem; width: 100%; text-align: left; background: none;
  border: 0; padding: .38rem .45rem; border-radius: var(--radius); color: var(--text); }}
.setrow:hover {{ background: var(--colorSubtleBackgroundHover); }}
.setrow.on {{ background: var(--colorNeutralBackground1Selected); font-weight: var(--fontWeightSemibold); }}
.setrow.on .meta {{ font-weight: normal; }}
.setrow .nm {{ font-size: 14px; }}
.setrow .meta {{ color: var(--faint); font-size: 12px; grid-column: 1; }}
.setrow .prog {{ grid-row: 1 / span 2; grid-column: 2; align-self: center; text-align: right; font-size: 12px; color: var(--muted);
  font-variant-numeric: tabular-nums; line-height: 1.35; }}
.setrow .prog b {{ color: var(--text); font-weight: 600; }}
.prange {{ display: flex; align-items: center; gap: .45rem; margin-top: .8rem; font-size: 13px; color: var(--muted); }}
.prange label {{ margin-right: .2rem; }}
.prange {{ flex-wrap: wrap; }}
.prange fluent-dropdown {{ width: 160px; font-variant-numeric: tabular-nums; }}
.listhead {{ margin-top: 16px; }}
.upmsg {{ white-space: pre-line; font-size: 12.5px; color: var(--muted); margin: 0 0 8px; }}
.setfoot {{ display: flex; justify-content: space-between; align-items: center; margin-top: .75rem; font-size: 12.5px; color: var(--muted); }}
.pmap {{ margin-top: .6rem; display: grid; gap: 3px; }}
.prow {{ display: grid; grid-template-columns: 1.6rem minmax(0, 1fr) 2.8rem; align-items: center; gap: .4rem; }}
.prow.out {{ opacity: .35; }}
.prow .pn, .prow .pc {{ font-size: 11px; color: var(--faint); font-variant-numeric: tabular-nums; }}
.prow .pn {{ text-align: right; }} .prow .pc {{ color: var(--muted); }}
.sq {{ display: flex; flex-wrap: wrap; gap: 2px; }}
.sq i, .plegend i {{ display: inline-block; width: 11px; height: 11px; border-radius: 2px; flex: none; }}
.pmap.big .sq {{ gap: 3px; }} .pmap.big .sq i {{ width: 18px; height: 18px; border-radius: 3px; }}
.pmap.big .prow {{ grid-template-columns: 1.8rem auto 3rem; justify-content: start; }}
.pmap.big .pn, .pmap.big .pc {{ font-size: 12.5px; }}
.rP {{ background: var(--accent); }} .rC {{ background: var(--good); }} .rW {{ background: var(--bad); }}
.rB3 {{ background: var(--good); }} .rB2 {{ background: var(--good); opacity: .66; }}
.rB1 {{ background: var(--good); opacity: .36; }} .rB0 {{ background: var(--faint); opacity: .55; }}
.rD {{ background: var(--faint); opacity: .55; }} .rH {{ background: var(--faint); opacity: .3; }}
.r0 {{ background: transparent; box-shadow: inset 0 0 0 1px var(--border); }}
.plegend {{ display: flex; flex-wrap: wrap; gap: .3rem .8rem; margin: .45rem 0 0 2rem; font-size: 11.5px; color: var(--muted); }}
.plegend span {{ display: inline-flex; align-items: center; gap: .3rem; }}
.pmap.big .plegend {{ font-size: 12.5px; margin-left: 2.2rem; }}
.setdone {{ text-align: center; padding: 2.4rem 0 1.2rem; }}
.setdone .t {{ font-size: 1.15rem; font-weight: 600; color: var(--text); }}
.setdone .s {{ color: var(--muted); margin-top: .35rem; font-variant-numeric: tabular-nums; }}
.setdone .row {{ display: flex; gap: .6rem; justify-content: center; flex-wrap: wrap; margin-top: 1.2rem; }}
.facetmore {{ align-self: center; }}
/* Fluent Link (as a button) */
.linkbtn {{ background: none; border: none; color: var(--colorBrandForegroundLink); font-size: var(--fontSizeBase200); padding: 0; font-family: var(--sans); }}
.linkbtn:hover {{ color: var(--colorBrandForegroundLinkHover); }}
.linkbtn:hover {{ text-decoration: underline; }}

label.setting {{ display: block; font-size: 0.86rem; color: var(--muted); margin-bottom: 0.6rem; }}
/* Reading drawer (Fluent drawer, Fluent fields) */
#rdrawer fluent-drawer-body::part(content) {{ display: flex; flex-direction: column; gap: 16px; }}
#rdrawer fluent-field.sw {{ display: flex; justify-content: space-between; align-items: center; }}
#rdrawer fluent-slider {{ width: 100%; }}
#rdrawer .val {{ font-variant-numeric: tabular-nums; }}
#rdrawer .sub {{ margin: -8px 0 0; }}
#rdrawer .sub fluent-text-input {{ width: 96px; }}
#rdrawer .hint {{ margin: 0; }}
#rdrawer fluent-radio-group fluent-field {{ margin-right: 12px; }}
#rdrawer .dsec {{ display: flex; flex-direction: column; gap: 4px; }}
#rdrawer .dsec fluent-button {{ justify-content: flex-start; }}
#rdrawer .dlabel {{ font-size: var(--fontSizeBase300); font-weight: var(--fontWeightSemibold); color: var(--text); }}
#rdrawer fluent-accordion-item::part(heading) {{ font-weight: var(--fontWeightSemibold); }}
#rdrawer fluent-accordion-item fluent-field.sw {{ margin-bottom: 4px; }}
label.drilltoggle {{ display: flex; align-items: center; gap: 0.5rem; color: var(--text); cursor: pointer; margin: 0.55rem 0 0.4rem; }}
label.drilltoggle input {{ accent-color: var(--link); width: 15px; height: 15px; }}
label.setting .val {{ color: var(--text); font-weight: 600; font-variant-numeric: tabular-nums; }}
input[type=range] {{ width: 100%; accent-color: var(--link); margin-top: 0.3rem; }}
.seg {{ display: flex; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; margin-top: 0.3rem; }}
.seg button {{ flex: 1; background: var(--bg); border: none; color: var(--text); padding: 0.4rem 0.2rem; font-size: 0.84rem; border-left: 1px solid var(--border); }}
.seg button:first-child {{ border-left: none; }}
.seg button.on {{ background: var(--pick); color: var(--bright); font-weight: 600; }}
.seg input[type=number] {{ flex: 1; background: var(--bg); border: none; border-left: 1px solid var(--border); color: var(--text); padding: 0.4rem 0.4rem; font-size: 0.84rem; min-width: 0; text-align: center; font-family: var(--sans); }}
.seg input[type=number].on {{ background: var(--pick); color: var(--bright); font-weight: 600; }}
.seg input[type=number]:focus {{ outline: none; }}
.hint {{ font-size: 0.78rem; color: var(--muted); margin-top: 0.45rem; line-height: 1.45; }}
kbd {{
  font-family: ui-monospace, Consolas, monospace; font-size: 11px; color: var(--muted);
  border: 1px solid var(--border); border-radius: 4px; padding: 0 4px;
}}

/* ---------- stage: question column + optional side column ---------- */
.stage {{ display: flex; flex-wrap: wrap; gap: 24px; margin-top: 16px; align-items: flex-start; }}
main {{ flex: 999 1 560px; min-width: 0; }}
#view-play {{ max-width: 760px; margin: 0 auto; }}
.side {{ flex: 1 1 300px; max-width: 360px; background: var(--card); border-radius: var(--radius); box-shadow: var(--cardshadow); padding: 12px 16px; }}
.sidehead {{ display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;
  padding-bottom: 6px; border-bottom: var(--strokeWidthThin) solid var(--colorNeutralStroke2); }}
.sidehead h3 {{ font-size: var(--fontSizeBase400); font-weight: var(--fontWeightSemibold); color: var(--text); margin: 0; }}

/* Clue lookup: tappable sentences on finished questions + result column. */
.clue-s {{ cursor: pointer; border-radius: 3px; }}
.clue-s:hover, .clue-s.on {{ background: var(--hover); color: var(--text); text-decoration: underline;
  text-decoration-color: var(--muted); text-underline-offset: 3px; }}
#cluepanel {{ display: none; position: sticky; top: 1rem; max-height: calc(100vh - 2rem); overflow-y: auto; }}
#cluepanel.show {{ display: block; }}
.cluehead {{ position: sticky; top: -12px; padding-top: 12px; margin-top: -12px; background: var(--card); z-index: 1; }}
#cluequery {{ font-size: 13.5px; padding: 10px 0; color: var(--muted); border-bottom: 1px solid var(--border); }}
#cluequery:not(:empty)::before {{ content: '“'; }}
#cluequery:not(:empty)::after {{ content: '”'; }}
.clueitem {{ padding: 10px 8px; margin: 0 -8px; border-bottom: 1px solid var(--border); border-radius: var(--radius); }}
#cluebody .clueitem:hover {{ background: var(--hover); }}
.clueans {{ display: flex; align-items: baseline; gap: 8px; font-size: 13.5px; color: var(--text); font-weight: 600; }}
.clueans a {{ font-weight: normal; font-size: 12.5px; color: var(--link); }}
.cluepos {{ margin-left: auto; color: var(--muted); font-size: 12px; font-weight: normal; white-space: nowrap; text-align: right; }}
.cluetext {{ font-size: 13.5px; color: var(--text); margin-top: 3px; line-height: 1.5; }}
.cluenote {{ padding: 0.7rem 0; font-size: 0.82rem; color: var(--muted); }}
#cluefoot {{ font-size: 12.5px; color: var(--muted); padding-top: 10px; }}
html[data-layout="mobile"] #cluepanel {{
  position: fixed; left: 0; right: 0; bottom: 0; top: auto; z-index: 92; max-width: none;
  max-height: 64vh; background: var(--colorNeutralBackground1); border-radius: var(--borderRadiusXLarge) var(--borderRadiusXLarge) 0 0;
  box-shadow: var(--shadow28); padding: 0 1rem calc(1.2rem + env(safe-area-inset-bottom));
}}
html[data-layout="mobile"] #cluepanel .cluehead {{ padding-top: 0.9rem; }}
html[data-layout="mobile"] #cluepanel .cluehead::before {{
  content: ''; display: block; width: 40px; height: 4px; border-radius: 4px;
  background: var(--border); margin: -0.35rem auto 0.6rem;
}}

/* Session column (read-only view of this session's LOG rows). */
.bigscore {{ display: flex; align-items: baseline; gap: 10px; padding: 16px 0 12px; }}
.bigscore .n {{ font-size: 40px; line-height: 1; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; color: var(--text); }}
.bigscore .n small {{ color: var(--muted); font-size: 24px; font-weight: 400; }}
.bigscore .l {{ color: var(--muted); font-size: 14px; }}
.srow {{ display: grid; grid-template-columns: minmax(0, 1fr) 44px 20px; gap: 8px; align-items: center;
  min-height: 36px; padding: 0 8px; margin: 0 -8px; border-top: var(--strokeWidthThin) solid var(--colorNeutralStroke2); font-size: var(--fontSizeBase300); border-radius: var(--radius); }}
.srow:first-child {{ border-top: none; }}
.srow:hover {{ background: var(--colorSubtleBackgroundHover); }}
.srow.can {{ cursor: pointer; }}
.srow.on {{ background: var(--colorNeutralBackground1Selected); }}
.srow .a {{ white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }}
.srow .at {{ text-align: right; color: var(--muted); font-size: 13px; font-variant-numeric: tabular-nums; }}
.srow .m {{ text-align: center; font-weight: 700; }}
.srow .m.x {{ color: var(--warn); }}
.srow.heard .a {{ color: var(--muted); }}
.srow .m.h {{ color: var(--faint); }}

/* ---------- question ---------- */
.qcard {{ position: relative; background: var(--card); border-radius: var(--radius); box-shadow: var(--cardshadow); padding: 16px 20px 12px; }}
.qmeta {{ display: flex; flex-wrap: wrap; align-items: baseline; font-size: var(--fontSizeBase200); color: var(--muted); }}
.qmeta #m-cat:empty + .diff {{ display: none; }}
.qmeta .diff:not(:empty)::before {{ content: '·'; margin: 0 0.35em; }}
.qmeta .status {{ margin-left: auto; padding-left: 0.8rem; font-variant-numeric: tabular-nums; }}
.status.reading, .status.buzzed {{ color: var(--muted); }}
.status.done-c {{ color: var(--good); font-weight: 600; }}
.status.done-w {{ color: var(--bad); font-weight: 600; }}
.status.dead {{ color: var(--muted); }}
/* Fluent progress bar (medium): reading progress, and the answer clock over it */
.progline {{ position: relative; height: 2px; margin-top: 8px; background: var(--colorNeutralBackground6); border-radius: var(--borderRadiusMedium); overflow: hidden; }}
.qprog {{ position: absolute; inset: 0; }}
.qprog i {{ display: block; height: 100%; width: 0%; background: var(--colorCompoundBrandBackground); border-radius: var(--borderRadiusMedium); }}
.timerbar {{ position: absolute; inset: 0; background: transparent; overflow: hidden; }}
.timerbar i {{ display: block; height: 100%; background: var(--colorPaletteDarkOrangeBackground3); width: 0%; }}

.qtext {{
  font-size: var(--qsize, 17px); line-height: 1.65; color: var(--text);
  margin-top: 14px; min-height: 9rem;
}}
.qtext .skipped {{ color: var(--muted); }}
/* bonuses: the lead-in, then each part with its answer and result under it */
.bq .blead {{ margin-bottom: 0.7rem; }}
.bq .bpart {{ margin: 0 0 0.9rem; }}
.bq .bval {{ color: var(--muted); font-variant-numeric: tabular-nums; }}
.bq .ansline {{ margin: 0.35rem 0 0.1rem; }}
.bq .verdict {{ margin: 0; }}
.bq .bflip {{ margin-left: 0.4rem; }}
.srow.b {{ grid-template-columns: minmax(0, 1fr) 24px 40px; }}
.srow .m.bm {{ font-size: 12px; letter-spacing: 1px; white-space: nowrap; text-align: right; }}
.srow .m.bm .x {{ color: var(--warn); }}
.qtext .unheard {{ color: var(--muted); }}
/* Word fade-in (Reading drawer: Word fade; reader.js wordFade) */
.fw {{ animation-timing-function: cubic-bezier(.2, .6, .35, 1); animation-fill-mode: both; }}
.fw-soft {{ animation-name: fwSoft; }}
@keyframes fwSoft {{ from {{ opacity: 0; }} }}
.qtext .buzzmark {{
  display: inline-block; font-size: 10px; font-weight: var(--fontWeightSemibold); letter-spacing: 0.04em; line-height: 1.5;
  color: var(--colorNeutralForegroundOnBrand); background: var(--colorBrandBackground); border-radius: var(--borderRadiusMedium); padding: 0 5px; margin: 0 4px;
  vertical-align: 0.2em; font-family: var(--sans);
}}
.qtext .buzzmark.ok {{ background: var(--colorPaletteGreenBackground3); }}
.qtext .buzzmark.neg {{ background: var(--colorPaletteRedBackground3); }}
.qtext .powermark {{ color: var(--accent); font-weight: 600; }}
.qtext .caret {{ display: inline-block; width: 2px; height: 1.1em; background: var(--colorBrandBackground); vertical-align: -0.15em; margin-left: 3px; }}
.qtext .empty {{ padding: 2.5rem 0; }}
.skiptoggle {{
  font-family: var(--sans); display: inline-block; font-size: 0.78rem; color: var(--muted);
  background: none; border: 1px dashed var(--colorNeutralStroke1); border-radius: var(--radius);
  padding: 0.12rem 0.6rem; margin-bottom: 0.55rem;
}}
.skiptoggle:hover {{ color: var(--text); border-color: var(--muted); }}

.pvsrc {{ font-size: 13px; color: var(--muted); margin-top: 8px; }}
.railempty {{ font-size: 13px; color: var(--muted); padding: 14px 0; line-height: 1.45; }}
/* Score-clue mode: inline per-gap pills for hidden clue runs, a warm tint
   on notation sentences, and highlighted note runs (the units the reveal
   pacing slows down for). */
.qtext .segtoggle {{ margin: 0.1rem 0.15rem; vertical-align: 0.12em; }}
.qtext .noterun {{ background: color-mix(in srgb, var(--accent) 16%, transparent); color: var(--bright); border-radius: 3px; padding: 0 0.12rem; }}
.qtext .scoresent {{ background: color-mix(in srgb, var(--accent) 7%, transparent); border-radius: 3px; box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 7%, transparent); }}
.qtext .scoremark {{ color: var(--accent); font-size: 0.85em; user-select: none; }}

.dtree {{ margin: 0.55rem 0 0; }}
.drow {{ position: relative; display: flex; align-items: center; gap: 0.3rem; padding: 0.22rem 0 0.3rem; }}
.drow .bar {{ position: absolute; left: 0; bottom: 1px; height: 2px; background: var(--c-selline); border-radius: 1px; pointer-events: none; border: none; width: auto; margin: 0; }}
.drow.lv0 .bar {{ background: var(--link); opacity: 0.75; }}
.twist {{ width: 16px; height: 16px; flex-shrink: 0; background: none; border: none; padding: 0;
  color: var(--faint); font-size: 0.62rem; line-height: 16px; cursor: pointer; transform: rotate(0deg); }}
.twist.open {{ transform: rotate(90deg); color: var(--muted); }}
.twist.leaf {{ visibility: hidden; cursor: default; }}
.dname {{ flex: 1; font-size: 0.82rem; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }}
.drow.lv0 .dname {{ color: var(--text); }}
.drow.zero .dname {{ color: var(--faint); }}
.dpct {{ width: 2.6rem; text-align: right; font-size: 0.74rem; color: var(--faint); font-variant-numeric: tabular-nums; flex-shrink: 0; }}
.drow.lv0 .dpct {{ color: var(--muted); }}
.dw {{ width: 3rem; flex-shrink: 0; background: var(--inset); border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
  border-bottom-color: var(--colorNeutralStrokeAccessible); color: var(--text);
  border-radius: var(--radius); padding: 0.15rem 0.35rem; font-size: 0.82rem; text-align: right; font-variant-numeric: tabular-nums; font-family: var(--sans); }}
.dw:focus {{ outline: none; border-color: var(--link); }}
.dw.untouched {{ color: var(--faint); }}
.dw:disabled {{ opacity: 0.4; }}
.dtree.disabled .bar {{ opacity: 0.25; }}
.dtree.disabled .evenrow {{ display: none; }}
.kids {{ margin-left: 14px; border-left: 1px solid var(--border); padding-left: 6px; }}
.evenrow {{ display: flex; justify-content: flex-end; padding: 0.05rem 0 0.25rem; }}
.evenrow .linkbtn {{ font-size: 0.74rem; color: var(--faint); }}
.evenrow .linkbtn:hover {{ color: var(--link); }}
.distfoot {{ display: flex; justify-content: space-between; align-items: baseline; margin-top: 0.55rem; }}
.disttotal {{ font-size: 0.76rem; color: var(--faint); font-variant-numeric: tabular-nums; }}

/* ---------- buttons (Fluent buttons; the key a button answers to after its label) ---------- */
fluent-button[data-kbd]:not([data-kbd=""])::after {{
  content: attr(data-kbd); font-family: var(--fontFamilyMonospace); font-size: 11px; font-weight: normal; line-height: 16px;
  border: var(--strokeWidthThin) solid currentColor; border-radius: var(--borderRadiusSmall); padding: 0 4px; margin-left: 6px;
  opacity: 0.6;
}}
.controls {{ display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 16px; }}
#mainbtn.big {{ width: 100%; }}
.controls #mainbtn.big + .selfgrade + .quietrow {{ flex-basis: 100%; justify-content: center; }}
.quietrow {{ display: flex; gap: 4px; }}
.controls #mainbtn:not(.big) ~ .quietrow {{ margin-left: auto; }}
.controls #mainbtn:not(.big) ~ .quietrow #pausebtn, .controls #mainbtn:not(.big) ~ .quietrow #skipbtn {{ display: none; }}
.selfgrade {{ display: flex; gap: 8px; align-items: center; }}

.selfgrade .sg.on {{ display: none; }}

.answerrow {{ display: none; margin-top: 16px; }}
.answerrow.show {{ display: block; }}
#answerinput, #chatinput, #histq {{ display: block; width: 100%; max-width: none; }}
#answerinput::part(root), #chatinput::part(root), #histq::part(root) {{ width: 100%; }}
.judge {{ display: none; margin-top: 14px; color: var(--text); }}
/* qbreader-style buzz lines: a coloured Buzz badge (green accepted, red
   rejected, yellow prompt, blue while answering), who, what they said. */
/* A buzz line: badge, name, answer, verdict badge, centred on one line. */
.bline {{ display: flex; flex-wrap: wrap; align-items: center; column-gap: 0.35em; row-gap: 2px;
  font-size: 15px; line-height: 1.55; margin: 2px 0; }}
.bline fluent-badge {{ flex: none; }}
.bline .bsaid, .bline .bnote {{ min-width: 0; overflow-wrap: anywhere; }}
.bline b {{ font-weight: 600; color: var(--bright); }}
.bline .bnote {{ color: var(--muted); font-size: 14px; }}
.ansline {{ margin-bottom: 8px; font-size: 15px; }}
.ansline:has(.answerline:empty) {{ display: none; }}
.anslbl {{ font-weight: 700; letter-spacing: 0.02em; }}
.judge.show {{ display: block; }}
.answerline {{ font-size: 15px; color: inherit; }}
.answerline:empty {{ display: none; }}
.answerline b u, .answerline u b {{ color: inherit; }}
#j-guide {{ color: var(--link); font-size: 14px; margin-left: 6px; }}
#j-guide:empty {{ display: none; }}
.srcline {{ display: none; font-size: 13px; color: var(--muted); margin-top: 8px; }}
.judge.show:not(:has(.verdict.p)) + .srcline {{ display: block; }}

.wikibox {{ display: none; margin-top: 1.6rem; border-top: 1px solid var(--border); padding-top: 0.9rem; }}
.wikibox.show {{ display: block; }}
.wikibox h3 {{ font-size: 13px; font-weight: 600; color: var(--muted); margin-bottom: 0.35rem; }}
.wikibox .topiclink {{ font-size: 1rem; font-weight: 600; }}
.wikibox .tmeta {{ font-size: 0.82rem; color: var(--muted); margin-top: 0.1rem; }}
.wikibox .chips {{ margin-top: 0.5rem; }}
.empty {{ padding: 2.5rem 1.5rem; text-align: center; color: var(--muted); }}
.qdata-error {{ padding: 2.5rem 1.5rem; text-align: center; color: var(--muted); }}

/* ---------- stats view ---------- */
.statgrid {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 0.9rem; margin-bottom: 1.2rem; }}
.stat {{ background: var(--raised); border-radius: var(--radius); box-shadow: var(--shadow2); padding: 0.75rem 0.95rem; }}
.stat .k {{ font-size: 13px; color: var(--muted); }}
.stat .v {{ font-size: 1.65rem; font-weight: 600; color: var(--text); font-variant-numeric: tabular-nums; margin-top: 0.15rem; }}
.stat .v small {{ font-size: 0.85rem; color: var(--muted); font-weight: 400; }}
table.acc {{ width: 100%; border-collapse: collapse; font-size: 0.88rem; }}
/* Bonus stats: the score spread beside part conversion. */
.bsplit {{ display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 0.4rem 0 1rem; }}
html[data-layout="mobile"] .bsplit {{ grid-template-columns: 1fr; gap: 12px; }}
/* My stats: Tossups / Bonuses toggles above the tiles. */
.statgrid .stkind {{ grid-column: 1 / -1; margin: 0; }}
table.acc th {{ text-align: left; font-size: 12.5px; color: var(--muted); font-weight: 600; padding: 0.35rem 0.5rem; border-bottom: 1px solid var(--text); }}
table.acc td {{ padding: 0.42rem 0.5rem; border-bottom: 1px solid var(--border); font-variant-numeric: tabular-nums; }}
table.acc td.name {{ color: var(--text); font-variant-numeric: normal; }}
table.acc td.name .sub {{ color: var(--faint); font-size: 0.78rem; }}
.bar {{ display: inline-block; width: 90px; height: 7px; background: var(--line2); border: 1px solid var(--border); border-radius: 4px; vertical-align: middle; margin-right: 0.5rem; overflow: hidden; }}
.bar i {{ display: block; height: 100%; }}
.pct {{ color: var(--muted); }}
.statnote {{ font-size: 0.82rem; color: var(--muted); margin: 0.8rem 0 1.4rem; }}
.sechead {{ font-size: 1.1rem; font-weight: 600; color: var(--text); margin: 1.6rem 0 0.6rem; border-bottom: 1px solid var(--border); padding-bottom: 0.3rem; }}
.playtag {{ font-size: 0.78rem; color: var(--link); cursor: pointer; }}
.playtag:hover {{ text-decoration: underline; }}
table.acc th.sorth {{ cursor: pointer; user-select: none; white-space: nowrap; }}
table.acc th.sorth:hover {{ color: var(--text); }}
.dimsel {{ display: flex; gap: 0.3rem; flex-wrap: wrap; margin-bottom: 0.6rem; }}
.dimbtn {{
    background: var(--colorNeutralBackground1); border: var(--strokeWidthThin) solid var(--colorNeutralStroke1); color: var(--text);
    border-radius: var(--radius); padding: 3px 10px; font-size: var(--fontSizeBase300); font-family: var(--sans);
}}
.dimbtn:hover {{ background: var(--colorNeutralBackground1Hover); border-color: var(--colorNeutralStroke1Hover); }}
.dimbtn.on {{ background: var(--colorNeutralBackground1Selected); font-weight: var(--fontWeightSemibold); }}
.scopebox {{ background: var(--raised); border-radius: var(--radius); box-shadow: var(--shadow2); padding: 0.7rem 0.9rem 0.55rem; margin-bottom: 1.1rem; }}
.facetrow {{ display: flex; align-items: baseline; gap: 0.45rem; flex-wrap: wrap; padding: 0.22rem 0; }}
.facetlbl {{ font-size: 12.5px; color: var(--muted); width: 92px; flex-shrink: 0; }}
.facetnote {{ font-size: 0.8rem; color: var(--faint); }}
.scopefoot {{ margin-top: 0.35rem; font-size: 0.8rem; color: var(--muted); }}
.scopefoot .linkbtn {{ margin-left: 0.7rem; }}
table.acc td.name .kpart {{ color: var(--faint); }}
.calibcv {{ width: 100%; max-width: 720px; height: auto; margin-bottom: 1.3rem; }}

/* progress-over-time chart (stats) */
.progwrap {{ position: relative; background: var(--raised); border-radius: var(--radius); box-shadow: var(--shadow2); padding: 0.55rem 0.6rem 0.4rem; max-width: 860px; }}
.progcv {{ display: block; width: 100%; height: 300px; }}
.ctlrow {{ display: flex; gap: 0.6rem 1.1rem; flex-wrap: wrap; align-items: center; margin-bottom: 0.6rem; }}
.ctlgrp {{ display: flex; gap: 0.3rem; align-items: center; }}
.ctllbl {{ font-size: 12.5px; color: var(--muted); margin-right: 0.15rem; }}
.wslider {{
    -webkit-appearance: none; appearance: none; width: 150px; height: 3px;
    background: var(--border); border-radius: 2px; outline: none;
}}
.wslider::-webkit-slider-thumb {{
    -webkit-appearance: none; appearance: none; width: 13px; height: 13px;
    border-radius: 50%; background: var(--link); border: 1px solid var(--bg); cursor: pointer;
}}
.wslider::-moz-range-thumb {{
    width: 13px; height: 13px; border-radius: 50%;
    background: var(--link); border: 1px solid var(--bg); cursor: pointer;
}}
.wslider:disabled {{ opacity: 0.4; }}
.wslider:disabled::-webkit-slider-thumb {{ background: var(--faint); cursor: default; }}
.wslider:disabled::-moz-range-thumb {{ background: var(--faint); cursor: default; }}
.wnum {{
    width: 52px; background: var(--inset); border: var(--strokeWidthThin) solid var(--colorNeutralStroke1); border-radius: var(--radius);
    color: var(--text); font-family: var(--sans); font-size: 0.8rem;
    padding: 0.2rem 0.3rem; text-align: right; font-variant-numeric: tabular-nums;
}}
.wnum:focus {{ border-color: var(--link); outline: none; }}
.proglegend {{ display: flex; gap: 0.5rem; flex-wrap: wrap; padding: 0.45rem 0.25rem 0; font-size: 0.8rem; color: var(--muted); }}
.legitem {{
    background: none; border: 1px solid transparent; border-radius: 6px; color: var(--muted);
    font-size: 0.8rem; padding: 0.1rem 0.4rem; display: inline-flex; align-items: center;
}}
.legitem:hover {{ color: var(--text); border-color: var(--border); }}
.legitem.off {{ opacity: 0.4; text-decoration: line-through; }}
.proglegend .sw {{ display: inline-block; width: 18px; height: 3px; border-radius: 2px; vertical-align: middle; margin-right: 0.35rem; }}
.proglegend .sw.dash {{ height: 0; border-top: 3px dashed; border-radius: 0; }}
.progtip {{
    position: absolute; pointer-events: none; background: var(--colorNeutralBackground1);
    border: var(--strokeWidthThin) solid var(--colorTransparentStroke); border-radius: var(--radius); padding: 0.4rem 0.55rem;
    font-size: 0.78rem; color: var(--text); white-space: nowrap; opacity: 0;
    transition: opacity 0.08s; box-shadow: var(--shadow16); z-index: 5;
}}
.progtip .tth {{ color: var(--bright); font-weight: 600; margin-bottom: 0.15rem; }}
.progtip .ttr {{ display: flex; gap: 0.7rem; justify-content: space-between; font-variant-numeric: tabular-nums; }}
.progtip .ttr i {{ font-style: normal; color: var(--faint); }}
canvas.spark {{ width: 96px; height: 22px; vertical-align: middle; cursor: pointer; opacity: 0.85; }}
canvas.spark:hover {{ opacity: 1; }}
table.acc tr.pinned td {{ background: var(--c-raised2); }}
table.acc tr.pinned td.name::before {{
    content: ''; display: inline-block; width: 8px; height: 8px;
    border-radius: 2px; margin-right: 0.45rem; background: var(--pincol);
}}
html[data-layout="mobile"] .progcv {{ height: 220px; }}
html[data-layout="mobile"] .wslider {{ width: 110px; }}
html[data-layout="mobile"] .sparkcell, html[data-layout="mobile"] table.acc th.sparkhead {{ display: none; }}

.calib {{ display: flex; gap: 0.7rem; flex-wrap: wrap; margin-bottom: 1.2rem; }}
.calib-cell {{
    flex: 1; min-width: 110px; background: var(--raised); box-shadow: var(--shadow2);
    border-radius: var(--radius); padding: 0.6rem 0.8rem; text-align: center;
}}
.calib-cell .v {{ font-size: 1.5rem; font-variant-numeric: tabular-nums; margin: 0.15rem 0; }}
.calib-cell .k {{ font-size: 12px; color: var(--muted); }}

/* ---------- history view (searchable log of played questions) ---------- */

#histkind .stkind {{ margin-bottom: 12px; }}
.histrow {{ border-bottom: 1px solid var(--border); }}
.histhead {{ display: flex; gap: 0.7rem; align-items: baseline; flex-wrap: wrap; padding: 0.6rem 0.5rem; cursor: pointer; border-radius: var(--radius); }}
.histhead:hover {{ background: var(--hover); }}
.hist-ans {{ font-size: 15px; font-weight: 600; color: var(--text); }}
.hist-meta {{ font-size: 0.8rem; color: var(--muted); }}
.hist-res {{ margin-left: auto; font-size: 0.8rem; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }}
.hist-res.c {{ color: var(--good); }} .hist-res.w {{ color: var(--bad); }} .hist-res.d {{ color: var(--muted); }}
.histbody {{ display: none; padding: 0.3rem 0.5rem 0.9rem; }}
.histbody.show {{ display: block; }}
.histbody .qfull {{ font-size: 15px; line-height: 1.65; color: var(--text); }}
.histbody > .answerline {{ margin-top: 0.5rem; font-size: 15px; display: block; }}
#histmore {{ margin-top: 0.8rem; }}

/* ---------- missed clues report ---------- */
.mc {{ background: var(--card); border-radius: var(--radius); box-shadow: var(--shadow2); margin-bottom: 0.8rem; overflow: hidden; }}
.mc-head {{ display: flex; align-items: center; gap: 0.55rem; padding: 0.6rem 0.8rem 0.5rem; flex-wrap: wrap; }}
.mc-depth {{ font-variant-numeric: tabular-nums; font-size: 0.86rem; font-weight: 600; min-width: 2.6rem; text-align: right; color: var(--text); }}
.mc-depth small {{ font-weight: 400; font-size: 0.68rem; color: var(--muted); }}
.mc-res {{ font-size: 0.72rem; padding: 0.05rem 0.45rem; border-radius: 99px; border: 1px solid; }}
.mc-res.dead {{ color: var(--muted); border-color: var(--border); }}
.mc-res.neg {{ color: var(--bad); border-color: var(--bad); }}
.mc-res.ok {{ color: var(--good); border-color: var(--good); }}
.mc-ans {{ font-weight: 600; color: var(--text); font-size: 0.94rem; }}
.mc-ans a {{ font-size: 0.78rem; font-weight: 400; margin-left: 0.3rem; }}
.mc-meta {{ margin-left: auto; font-size: 0.76rem; color: var(--muted); white-space: nowrap; }}
.mc-bar {{ height: 3px; background: var(--line2); position: relative; }}
.mc-bar i {{ position: absolute; left: 0; top: 0; bottom: 0; }}
.mc-bar i.neg {{ background: var(--bad); }}
.mc-bar i.ok {{ background: var(--good); }}
.mc-bar i.dead {{ background: var(--faint2, var(--border)); }}
.mc-q + .mc-q {{ border-top: 1px solid var(--border); }}
.mc-query {{ padding: 0.55rem 0.8rem 0.55rem; font-size: 0.86rem; color: var(--muted); border-bottom: 1px solid var(--line2); }}
.mc-query .lbl {{ font-size: 0.72rem; color: var(--faint); display: block; margin-bottom: 0.1rem; }}
.mc-sim {{ padding: 0.35rem 0.8rem 0.55rem; }}
.mc-sim .cluenote {{ padding: 0.35rem 0; }}
.mc-sim .clueitem {{ margin: 0; padding-left: 0; padding-right: 0; border-color: var(--line2); }}
.simtoggle {{ background: none; border: none; color: var(--link); font-size: 0.8rem; cursor: pointer; padding: 0.2rem 0; }}
.simlist {{ display: none; }}
.simlist.open {{ display: block; }}
@media (prefers-reduced-motion: reduce) {{ .timerbar i {{ transition: none !important; }} }}
/* Multiplayer rooms (reader.js "multiplayer rooms"): the scoreboard strip
   on the question card, the room popover, the room feed under the question
   and the countdown above the players table (qbreader's layout). */
.roombar {{ display: flex; flex-wrap: wrap; align-items: center; gap: 0.3rem 0.4rem; margin-bottom: 0.6rem;
  font-size: 0.84rem; font-variant-numeric: tabular-nums; }}
.roombar[hidden] {{ display: none; }}
.roombar .rcode {{ background: none; border: none; padding: 0; color: var(--muted); font-size: 0.78rem;
  letter-spacing: 0.04em; margin-right: 0.2rem; }}
.roombar .rcode:hover {{ color: var(--link); }}
.roombar .rp {{ border: 1px solid var(--border); border-radius: var(--radius); padding: 0.1rem 0.6rem; white-space: nowrap; }}
.roombar .rp b {{ font-weight: 600; margin-left: 0.15rem; }}
.roombar .rp.me {{ border-color: var(--pickline); background: var(--pick); color: var(--bright); }}
.roombar .rp.buzz {{ border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-dim); }}
.roombar .rp.out {{ opacity: 0.5; text-decoration: line-through; }}
.roombar .rp.off {{ border-style: dashed; color: var(--faint); }}
.roombar .rwarn {{ color: var(--warn); font-size: 0.78rem; }}
.roombar .rbtimer {{ margin-left: auto; font-size: 1.1rem; font-weight: 600; color: var(--bright); }}
.roombar .rbtimer small {{ font-size: 0.75em; }}
/* With the side column showing, its countdown is the one. */
.wrap:has(#sessrail:not([hidden])) .roombar .rbtimer {{ display: none; }}
.roomtimer {{ display: none; height: 64px; font-size: 56px; line-height: 64px; font-weight: 600; color: var(--bright);
  font-variant-numeric: tabular-nums; margin-bottom: 10px; }}
.roomtimer small {{ font-size: 30px; }}
body[data-room="on"] .roomtimer {{ display: block; }}
.rmrow {{ display: flex; gap: 0.4rem; margin-top: 0.6rem; }}
.rmrow fluent-text-input {{ flex: 1; min-width: 0; }}
#roompanel > fluent-text-input {{ display: block; width: 100%; margin-bottom: 12px; }}
#roompanel fluent-text-input::part(root) {{ width: 100%; }}
#rm-url {{ font-family: ui-monospace, Consolas, monospace; font-size: 11.5px; overflow-wrap: anywhere; margin-top: -0.2rem; }}
#rm-url:empty {{ display: none; }}
.rmcode {{ letter-spacing: 0.08em; margin-left: 0.35rem; color: var(--bright); }}
.rmerr:empty {{ display: none; }}
/* In a room everyone's controls edit the shared settings, except multibuzz
   (rooms use lockouts) and drill (it's built from your own history). */
body[data-room="on"] #multibuzzfield, body[data-room="on"] #multibuzzrow,
body[data-room="on"] #drillfield, body[data-room="on"] #drillrow {{ display: none; }}
/* The room feed, under the question card: the message box, then chat,
   game events, buzz lines and finished-question cards, newest on top. */
/* qbreader's room controls: Next/Skip, Pause and Chat on the left, Buzz
   on the right, above the question; the answer and chat boxes open right
   under them. Phones keep the bottom bar (with a Chat button). */
.roomctl {{ display: none; align-items: center; gap: 8px; margin-bottom: 14px; }}
body[data-room="on"] .roomctl {{ display: flex; }}
.roomctl #rc-next {{ min-width: 84px; }}
.roomctl #rc-buzz {{ margin-left: auto; min-width: 128px; }}
.chatrow {{ display: flex; gap: 8px; margin-bottom: 14px; }}
.chatrow[hidden] {{ display: none; }}
/* In a room the chat box is out of sight: what you type shows in your line
   at the top of the feed (qbreader's live chat), with a cursor. */
body[data-room="on"] .chatrow {{ position: fixed; left: 0; top: 0; width: 1px; height: 1px; margin: 0;
  overflow: hidden; opacity: 0; pointer-events: none; }}
.chatlog .flive.mine::after {{ content: ''; display: inline-block; width: 1.5px; height: 1.05em; margin-left: 1px;
  vertical-align: text-bottom; background: currentColor; animation: chatCaret 1s steps(1) infinite; }}
@keyframes chatCaret {{ 50% {{ opacity: 0; }} }}
@media (prefers-reduced-motion: reduce) {{ .chatlog .flive.mine::after {{ animation: none; }} }}
body[data-room="on"] .answerrow {{ margin: 0 0 14px; }}
body[data-room="on"] .controls #mainbtn, body[data-room="on"] .controls .quietrow {{ display: none; }}
body[data-room="on"] .controls {{ margin-top: 10px; }}
html[data-layout="mobile"] body[data-room="on"] .roomctl {{ display: none; }}
#m-chat {{ display: none; }}
body[data-room="on"] #m-chat {{ display: inline-block; }}
body[data-room="on"] #m-prev {{ display: none; }}
.chatpanel {{ margin-top: 1.2rem; }}
.chatpanel[hidden] {{ display: none; }}
.chatlog {{ display: flex; flex-direction: column; gap: 5px; font-size: 0.9rem; line-height: 1.45; }}
.chatlog .fl {{ overflow-wrap: anywhere; }}
.chatlog .fl b {{ font-weight: 600; color: var(--bright); }}
.chatlog .fev {{ font-style: italic; color: var(--muted); }}
.chatlog .fev b {{ color: var(--text); }}
.chatlog .fchat.me b {{ color: var(--link); }}
.chatlog .flive {{ color: var(--muted); }}
.chatlog .qh {{ margin: 3px 0; }}
.chatlog .bline {{ font-size: inherit; margin: 0; }}
.chatlog .bline .bnote {{ font-size: inherit; }}
.qhist[hidden] {{ display: none; }}
/* Previous questions: collapsed cards under the chat, newest first. */
.qhist {{ margin-top: 1.2rem; display: flex; flex-direction: column; gap: 8px; }}
.qhist:empty {{ display: none; }}
.qh {{ background: var(--card); border-radius: var(--radius); box-shadow: var(--shadow2); overflow: hidden; }}
.qh-head {{ display: flex; align-items: baseline; gap: 12px; width: 100%; background: var(--raised); border: none;
  color: var(--text); padding: 9px 14px; text-align: left; font-size: 15px; font-family: var(--sans); }}
.qh-head:hover {{ background: var(--hover); }}
.qh-ans {{ flex: 1; min-width: 0; }}
.qh-meta {{ font-size: 12px; color: var(--muted); white-space: nowrap; }}
.qh-res {{ font-size: 12px; font-weight: 600; white-space: nowrap; color: var(--muted); }}
.qh-res.ok {{ color: var(--good); }}
.qh-res.neg {{ color: var(--bad); }}
.qh-body {{ display: none; padding: 2px 14px 12px; }}
.qh.open .qh-body {{ display: block; }}
.qh.open .qh-head {{ border-bottom: 1px solid var(--line2); }}
.qh .qtext {{ font-size: calc(var(--qsize, 17px) * 0.92); min-height: 0; margin-top: 10px; }}
.qh .ansline {{ margin-top: 10px; }}
.qh-foot {{ display: flex; gap: 6px 14px; flex-wrap: wrap; font-size: 13px; color: var(--muted); margin-top: 8px; }}
html[data-layout="mobile"] .qh-meta {{ display: none; }}
/* Score table above "This session": each player's powers/10s/negs/0s and points. */
.scorebox {{ margin-bottom: 18px; }}
.sbt {{ width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }}
.sbt th {{ font-size: 11px; font-weight: 600; color: var(--muted); text-align: center; padding: 0 4px 6px;
  border-bottom: 1px solid var(--line2); }}
.sbt th.nm {{ text-align: left; font-size: 15px; color: var(--text); padding-left: 0; }}
.sbt td {{ text-align: center; font-size: 15px; padding: 7px 4px; border-bottom: 1px solid var(--line2); color: var(--text); }}
.sbt td.nm {{ text-align: left; padding-left: 0; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }}
.sbt th.pts, .sbt td.pts {{ text-align: right; padding-right: 0; }}
.sbt td.pts {{ font-weight: 700; font-size: 17px; }}
.sbt td.pw {{ color: var(--accent); font-weight: 600; }}
.sbt td.ng {{ color: var(--bad); font-weight: 600; }}
.sbt tr.me td.nm {{ font-weight: 600; color: var(--bright); }}
.sbt tr.off td {{ color: var(--faint); }}
.sbt tr.buzz td.nm {{ color: var(--link); font-weight: 700; }}
.sbt tr.buzz td.nm::after {{ content: ' · buzzed'; font-size: 11px; font-weight: 600; }}
.sbt tr.out td.nm {{ text-decoration: line-through; color: var(--muted); }}
/* With the score table showing, the strip above the question keeps only the
   room code and connection warnings; narrower pages (no table) keep the
   player chips. */
.wrap:has(#sessrail:not([hidden])) .roombar .rp {{ display: none; }}
.sbfoot {{ display: flex; justify-content: flex-end; margin: -10px 0 14px; }}
.sbcel {{ font-size: 12px; color: var(--muted); margin-top: 6px; text-align: right; }}
/* The room question's buzz lines (judged + the one being typed), under the
   question until the next one starts. */
.liveans {{ margin-top: 10px; color: var(--text); overflow-wrap: anywhere; }}
.liveans[hidden] {{ display: none; }}
</style>
</head>
<body>
<header class="topbar" id="topbar">
  <a class="home" href="index.html">Library of Stock</a><span class="crumb">/ Reader</span>
  <span class="sp"></span>
  <fluent-button class="menubtn" id="open-menu" appearance="subtle" aria-expanded="false" aria-controls="viewtabs">Menu</fluent-button>
  <nav class="viewtabs" id="viewtabs">
    <fluent-tablist id="tabs" appearance="subtle" activeid="tab-play">
      <fluent-tab id="tab-play">Reader</fluent-tab>
      <fluent-tab id="tab-stats">My stats</fluent-tab>
      <fluent-tab id="tab-missed">Missed clues</fluent-tab>
      <fluent-tab id="tab-history">History</fluent-tab>
    </fluent-tablist>
    <fluent-anchor-button appearance="subtle" href="wiki.html">Wiki</fluent-anchor-button>
    <fluent-button appearance="subtle" id="pill-room" data-pop="room" aria-haspopup="dialog"><span id="pl-room">Multiplayer</span></fluent-button>
    <fluent-button appearance="subtle" id="open-sync" data-pop="sync" style="display:none">Sign in</fluent-button>
  </nav>
</header>

<div class="wrap" id="wrap" data-view="play">
  <div class="qbar" id="pills" role="toolbar" aria-label="Questions">
    <fluent-toggle-button appearance="subtle" id="kind-tossups" pressed>Tossups</fluent-toggle-button>
    <fluent-toggle-button appearance="subtle" id="kind-bonuses">Bonuses</fluent-toggle-button>
    <span class="sep" aria-hidden="true"></span>
    <fluent-button appearance="subtle" class="d-only" id="pill-scope" aria-haspopup="dialog" aria-controls="catmodal"><span data-l="scope">All categories</span></fluent-button>
    <fluent-menu-button appearance="subtle" class="d-only" id="pill-diff" data-pop="diff" aria-haspopup="dialog"><span data-l="diff">Difficulty</span></fluent-menu-button>
    <fluent-menu-button appearance="subtle" class="d-only" id="pill-set" data-pop="set" aria-haspopup="dialog"><span data-l="setlist">Any set or list</span></fluent-menu-button>
    <fluent-button appearance="subtle" class="d-only" id="pill-read" aria-haspopup="dialog" aria-controls="rdrawer"><span data-l="read">Reading</span></fluent-button>
    <fluent-button appearance="subtle" class="m-only" id="m-settings" aria-haspopup="dialog" aria-controls="rdrawer">Settings</fluent-button>
    <span class="sessline" id="sessline"></span>
  </div>

  <div class="stage">
  <main>
    <section id="view-play">
      <div class="qcard" id="qcard">
        <div class="roomctl" id="roomctl">
          <fluent-button appearance="primary" id="rc-next" data-kbd="N">Start</fluent-button>
          <fluent-button id="rc-pause" data-kbd="P" disabled>Pause</fluent-button>
          <fluent-button id="rc-chat" data-kbd="Enter">Chat</fluent-button>
          <fluent-button appearance="primary" id="rc-buzz" data-kbd="Space" disabled>Buzz</fluent-button>
        </div>
        <form class="chatrow" id="chatrow" hidden>
          <fluent-text-input id="chatinput" maxlength="300" placeholder="Chat" autocomplete="off" enterkeyhint="send" aria-label="Chat"></fluent-text-input>
        </form>
        <div class="roombar" id="roombar" hidden></div>
        <div class="qmeta">
          <span id="m-cat"></span><span class="diff" id="m-diff"></span>
          <span class="status" id="m-status"></span>
        </div>
        <div class="progline" aria-hidden="true">
          <div class="qprog"><i id="qprogfill"></i></div>
          <div class="timerbar"><i id="timerfill"></i></div>
        </div>
        <div class="qtext" id="qtext"></div>
        <div class="liveans" id="liveans" hidden aria-live="polite"></div>
        <div class="answerrow" id="answerrow">
          <fluent-text-input id="answerinput" control-size="large" placeholder="Answer&hellip;" autocomplete="off" spellcheck="false" aria-label="Your answer"></fluent-text-input>
        </div>
        <div class="judge" id="judge">
          <div class="ansline"><span class="anslbl">ANSWER:</span> <span class="answerline" id="answerline"></span> <a id="j-guide" href="#"></a></div>
          <div class="verdict" id="verdict"></div>
        </div>
        <div class="srcline" id="srcline"><span id="m-set"></span><span id="m-src"></span></div>
        <div class="controls">
          <fluent-button appearance="primary" size="large" class="big" id="mainbtn" disabled>Start</fluent-button>
          <div class="selfgrade" id="selfgrade" style="display:none">
            <fluent-button class="sg" id="sg-right" title="Override the checker: count it correct">I was right</fluent-button>
            <fluent-button class="sg" id="sg-wrong" title="Override the checker: count it wrong">I was wrong</fluent-button>
          </div>
          <div class="quietrow">
            <fluent-button appearance="transparent" id="pausebtn" class="t-only" data-kbd="P" disabled>Pause</fluent-button>
            <fluent-button appearance="transparent" id="skipbtn" data-kbd="S" disabled title="Not counted in stats">Skip</fluent-button>
            <fluent-button appearance="transparent" id="prevbtn" data-kbd="K" disabled title="Review the previous question (k)">Previous</fluent-button>
          </div>
        </div>
      </div>
      <div class="wikibox" id="wikibox">
        <div id="w-topicblock">
          <h3>From the wiki</h3>
          <div><a class="topiclink" id="w-topic" href="#"></a></div>
          <div class="tmeta" id="w-meta"></div>
          <div class="chips" id="w-tags"></div>
          <div class="chips" id="w-rel" style="margin-top:0.4rem"></div>
        </div>
      </div>
      <section class="chatpanel" id="chatpanel" hidden aria-label="Room">
        <div class="chatlog" id="chatlog" aria-live="polite"></div>
      </section>
      <section class="qhist" id="qhist" aria-label="Previous questions"></section>
      <div id="qspacer" hidden></div>
    </section>

    <section id="view-stats" style="display:none">
      <div class="statgrid" id="statgrid"></div>
      <div class="statnote" id="statnote"></div>
      <div id="statbody"></div>
    </section>

    <section id="view-missed" style="display:none">
      <div class="statnote" id="missednote"></div>
      <div id="missedlist"></div>
    </section>

    <section id="view-history" style="display:none">
      <div id="histkind"></div>
      <div class="histsearch"><fluent-text-input id="histq" type="search" control-size="large" placeholder="Search answer, category, set&hellip;" autocomplete="off" aria-label="Search history"></fluent-text-input></div>
      <div class="statnote" id="histnote"></div>
      <div id="histlist"></div>
    </section>
  </main>

  <aside class="side" id="cluepanel" aria-live="polite">
    <div class="cluehead">
      <div class="sidehead"><h3>Similar clues</h3><fluent-button appearance="subtle" size="small" icon-only id="clueclose" aria-label="Close similar clues"><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="m4.09 4.22.06-.07a.5.5 0 0 1 .63-.06l.07.06L10 9.29l5.15-5.14a.5.5 0 0 1 .63-.06l.07.06c.18.17.2.44.06.63l-.06.07L10.71 10l5.14 5.15c.18.17.2.44.06.63l-.06.07a.5.5 0 0 1-.63.06l-.07-.06L10 10.71l-5.15 5.14a.5.5 0 0 1-.63.06l-.07-.06a.5.5 0 0 1-.06-.63l.06-.07L9.29 10 4.15 4.85a.5.5 0 0 1-.06-.63l.06-.07z"/></svg></fluent-button></div>
      <div id="cluequery"></div>
    </div>
    <div id="cluebody"></div>
    <div id="cluefoot"></div>
  </aside>

  <aside class="side" id="sessrail" hidden>
    <div class="roomtimer" id="roomtimer" aria-live="off"></div>
    <div class="scorebox" id="scorebox"></div>
    <div class="sbfoot"><button class="linkbtn" id="sb-clear">Clear stats</button></div>
    <div class="sidehead"><h3>This session</h3><button class="linkbtn" id="rail-stats">My stats</button></div>
    <div id="rail-list"></div>
  </aside>
  </div>
</div>

<div id="mbar">
  <div id="mbar-timer"></div>
  <div class="mbar-main"><fluent-button appearance="primary" size="large" id="m-main" disabled>Start</fluent-button></div>
  <div class="mbar-btns">
    <fluent-button appearance="transparent" id="m-pause" class="t-only" disabled>Pause</fluent-button>
    <fluent-button appearance="transparent" id="m-skip" disabled>Skip</fluent-button>
    <fluent-button appearance="transparent" id="m-prev" disabled title="Previous question">Previous</fluent-button>
    <fluent-button appearance="transparent" id="m-chat">Chat</fluent-button>
  </div>
</div>

<div class="cmodal" id="catmodal" hidden role="dialog" aria-modal="true" aria-labelledby="cattitle">
  <div class="cbox">
    <div class="chead"><h2 id="cattitle">Select Categories</h2>
      <fluent-button appearance="primary" size="small" id="cattoggle">Toggle all</fluent-button>
      <span class="cnt" id="catcount"></span>
      <fluent-button appearance="subtle" icon-only id="catclose" aria-label="Close"><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="m4.09 4.22.06-.07a.5.5 0 0 1 .63-.06l.07.06L10 9.29l5.15-5.14a.5.5 0 0 1 .63-.06l.07.06c.18.17.2.44.06.63l-.06.07L10.71 10l5.14 5.15c.18.17.2.44.06.63l-.06.07a.5.5 0 0 1-.63.06l-.07-.06L10 10.71l-5.15 5.14a.5.5 0 0 1-.63.06l-.07-.06a.5.5 0 0 1-.06-.63l.06-.07L9.29 10 4.15 4.85a.5.5 0 0 1-.06-.63l.06-.07z"/></svg></fluent-button></div>
    <div class="ccols">
      <div><h3>Category</h3><div id="c-cat"></div></div>
      <div><h3>Subcategory</h3><div id="c-sub"></div></div>
      <div><h3>Alternate Subcategory</h3><div id="c-alt"></div></div>
      <div class="gcol"><h3>Group</h3><div id="c-grp"></div></div>
    </div>
  </div>
</div>

<!-- Difficulty and Set or list popovers: anchored Fluent popover surfaces
     on desktop, bottom sheets on a phone. -->
<div class="los-sheet pop" id="pop-set" role="dialog" aria-label="Set or list">
  <div class="los-sheet-handle"></div>
  <div class="los-sheet-body">
    <div class="panel">
      <h2>Set <button class="linkbtn" id="setup" style="margin-left:auto">Upload packets</button><button class="linkbtn" id="setany" style="margin-left:16px">Any set</button></h2>
      <input id="upfile" type="file" accept=".docx,.json" multiple hidden>
      <div class="upmsg" id="upmsg" hidden></div>
      <fluent-text-input id="setq" type="search" placeholder="Search sets" autocomplete="off" aria-label="Search sets"></fluent-text-input>
      <div class="setlist" id="setlist"></div>
      <div id="setdetail" hidden>
        <div class="prange"><label for="pfrom">Packets</label><fluent-dropdown id="pfrom" aria-label="from packet"><fluent-listbox id="pfrom-l"></fluent-listbox></fluent-dropdown><span>to</span><fluent-dropdown id="pto" aria-label="to packet"><fluent-listbox id="pto-l"></fluent-listbox></fluent-dropdown></div>
        <div id="setmap"></div>
        <div class="setfoot"><span id="setfoot"></span><button class="linkbtn" id="setstats">Stats for this set</button></div>
      </div>
      <h2 class="listhead">Question list <button class="linkbtn" id="listclear" style="margin-left:auto">No list</button></h2>
      <fluent-textarea id="listin" block rows="5" resize="vertical" spellcheck="false" placeholder="Paste question ids, e.g. a file from cards_to_questions.py" aria-label="Question ids"></fluent-textarea>
      <div class="setfoot"><span id="listfoot"></span><button class="linkbtn" id="listplay">Play this list</button></div>
    </div>
  </div>
</div>
<div class="los-sheet pop" id="pop-diff" role="dialog" aria-label="Difficulty">
  <div class="los-sheet-handle"></div>
  <div class="los-sheet-body">
    <div class="panel" id="panel-diff">
      <h2>Difficulty</h2>
      <div class="difflist" id="f-diffs"></div>
    </div>
  </div>
</div>

<!-- Reading: a Fluent drawer from the right. On a phone it also holds the
     question scope (the toolbar there has only the toggles + Settings). -->
<fluent-drawer id="rdrawer" position="end" size="small">
  <fluent-drawer-body>
    <span slot="title"><span class="d-only">Reading</span><span class="m-only">Settings</span></span>
    <fluent-button slot="close" appearance="transparent" icon-only id="rdclose" aria-label="Close"><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="m4.09 4.22.06-.07a.5.5 0 0 1 .63-.06l.07.06L10 9.29l5.15-5.14a.5.5 0 0 1 .63-.06l.07.06c.18.17.2.44.06.63l-.06.07L10.71 10l5.14 5.15c.18.17.2.44.06.63l-.06.07a.5.5 0 0 1-.63.06l-.07-.06L10 10.71l-5.15 5.14a.5.5 0 0 1-.63.06l-.07-.06a.5.5 0 0 1-.06-.63l.06-.07L9.29 10 4.15 4.85a.5.5 0 0 1-.06-.63l.06-.07z"/></svg></fluent-button>
    <div class="dsec m-only">
      <fluent-button id="ds-scope" aria-haspopup="dialog"><span data-l="scope">All categories</span></fluent-button>
      <fluent-button id="ds-diff" data-pop="diff" aria-haspopup="dialog"><span data-l="diff">Difficulty</span></fluent-button>
      <fluent-button id="ds-set" data-pop="set" aria-haspopup="dialog"><span data-l="setlist">Any set or list</span></fluent-button>
    </div>
    <fluent-divider class="m-only"></fluent-divider>
    <fluent-field label-position="above" class="b-only"><label slot="label">Answer by</label>
      <fluent-radio-group slot="input" id="bonusanswer" orientation="vertical" name="bonusanswer">
        <fluent-field label-position="after"><label slot="label">Typing</label><fluent-radio slot="input" value="type"></fluent-radio></fluent-field>
        <fluent-field label-position="after"><label slot="label">Reveal, then mark</label><fluent-radio slot="input" value="reveal"></fluent-radio></fluent-field>
      </fluent-radio-group></fluent-field>
    <fluent-field label-position="above" class="t-only"><label slot="label"><span>Speed: <span class="val" id="wpmval"></span> wpm</span></label>
      <fluent-slider slot="input" id="wpm" min="120" max="700"></fluent-slider></fluent-field>
    <fluent-field label-position="above" id="sentfield" class="t-only"><label slot="label">Sentences read</label>
      <fluent-radio-group slot="input" id="sentmode" orientation="vertical" name="sentmode">
        <fluent-field label-position="after"><label slot="label">Full question</label><fluent-radio slot="input" value="full"></fluent-radio></fluent-field>
        <fluent-field label-position="after"><label slot="label">Last n sentences</label><fluent-radio slot="input" value="last"></fluent-radio></fluent-field>
        <fluent-field title="read only sentences containing musical notation" label-position="after"><label slot="label">&#9834; Score</label><fluent-radio slot="input" value="score"></fluent-radio></fluent-field>
      </fluent-radio-group></fluent-field>
    <div class="sub t-only" id="sentlast" hidden><fluent-text-input id="sentn" type="number" min="1" max="99" inputmode="numeric" aria-label="read only the last n sentences"></fluent-text-input></div>
    <div class="sub t-only" id="scoregrow" style="display:none"><fluent-field label-position="after"><label slot="label">Also read the giveaway</label><fluent-checkbox slot="input" id="scoregive" checked></fluent-checkbox></fluent-field></div>
    <div class="hint t-only" id="scorehint" style="display:none">Only sentences containing musical notation (note runs) are revealed; other clues collapse into tappable pills. The scope narrows to questions with notation, and read-aloud is unavailable in this mode.</div>
    <fluent-field label-position="above"><label slot="label"><span>Text size: <span class="val" id="fsizeval"></span></span></label>
      <fluent-slider slot="input" id="fsize" min="13" max="28"></fluent-slider></fluent-field>
    <fluent-field label-position="above" class="t-only"><label slot="label">Word fade</label>
      <fluent-radio-group slot="input" id="wordfade" orientation="horizontal" name="wordfade">
        <fluent-field label-position="after"><label slot="label">None</label><fluent-radio slot="input" value="none"></fluent-radio></fluent-field>
        <fluent-field label-position="after"><label slot="label">Soft</label><fluent-radio slot="input" value="soft"></fluent-radio></fluent-field>
        <fluent-field label-position="after"><label slot="label">Trail</label><fluent-radio slot="input" value="trail"></fluent-radio></fluent-field>
      </fluent-radio-group></fluent-field>
    <fluent-field class="sw t-only" label-position="before"><label slot="label">Cursor</label><fluent-switch slot="input" id="caret"></fluent-switch></fluent-field>
    <fluent-field class="sw t-only" label-position="before" id="voicetoggle"><label slot="label">Read aloud (voice)</label><fluent-switch slot="input" id="voice"></fluent-switch></fluent-field>
    <div id="voicerow" class="t-only" style="display:none">
      <fluent-field label-position="above"><label slot="label"><span>Voice speed: <span class="val" id="vrateval"></span></span></label>
        <fluent-slider slot="input" id="vrate" min="0.6" max="1.6" step="0.05"></fluent-slider></fluent-field>
    </div>
    <fluent-field class="sw t-only" label-position="before" id="multibuzzfield"><label slot="label">Multiple buzzes</label><fluent-switch slot="input" id="multibuzz"></fluent-switch></fluent-field>
    <div id="multibuzzrow" class="t-only" style="display:none">
      <div class="hint">Wrong answers resume the reading. The first neg still counts.</div>
    </div>
    <fluent-field class="sw t-only" label-position="before" id="drillfield"><label slot="label">Drill my weaknesses</label><fluent-switch slot="input" id="drill"></fluent-switch></fluent-field>
    <div id="drillrow" class="t-only" style="display:none">
      <fluent-field label-position="above"><label slot="label"><span>Focus: <span class="val" id="focusval">balanced</span></span></label>
        <fluent-slider slot="input" id="focus" min="0" max="100" value="55"></fluent-slider></fluent-field>
    </div>
    <fluent-accordion>
      <fluent-accordion-item id="distpanel"><span slot="heading">Category distribution</span>
        <fluent-field class="sw" label-position="before"><label slot="label">Follow distribution</label><fluent-switch slot="input" id="usedist" checked></fluent-switch></fluent-field>
        <fluent-field class="sw" label-position="before"><label slot="label">Take turns exactly instead of at random</label><fluent-switch slot="input" id="exactdist"></fluent-switch></fluent-field>
        <div class="dtree" id="disttree"></div>
        <div class="distfoot">
          <button class="linkbtn" id="distreset">Reset to standard</button>
          <span class="disttotal" id="disttotal"></span>
        </div>
      </fluent-accordion-item>
    </fluent-accordion>
    <fluent-field label-position="above" id="panel-cluesearch"><label slot="label">Clue search</label>
      <fluent-radio-group slot="input" id="csmode" orientation="horizontal" name="csmode">
        <fluent-field label-position="after"><label slot="label">Cloud</label><fluent-radio slot="input" value="cloud"></fluent-radio></fluent-field>
        <fluent-field label-position="after"><label slot="label">In browser</label><fluent-radio slot="input" value="local"></fluent-radio></fluent-field>
      </fluent-radio-group></fluent-field>
    <div class="hint">Cloud needs sign in. In browser runs the model on this device, 600 MB, downloads once.</div>
    <div class="hint" id="csprog" style="display:none"></div>
    <div class="hint kbdhint t-only"><kbd>Space</kbd> buzz &middot; <kbd>Enter</kbd> submit &middot; <kbd>N</kbd> next &middot; <kbd>K</kbd> show/hide the last question &middot; <kbd>S</kbd> skip &middot; <kbd>P</kbd> pause</div>
    <div class="hint taphint">Skip is never counted. Swipe the question left to skip or advance, right to go back.</div>
  </fluent-drawer-body>
</fluent-drawer>
<div class="los-sheet pop" id="pop-room" role="dialog" aria-label="Multiplayer">
  <div class="los-sheet-handle"></div>
  <div class="los-sheet-body">
    <div class="panel" id="roompanel"></div>
  </div>
</div>
<div class="los-sheet pop" id="pop-sync" role="dialog" aria-label="Sync">
  <div class="los-sheet-handle"></div>
  <div class="los-sheet-body">
    <div class="panel" id="syncpanel" style="display:none">
      <h2>Sync</h2>
      <div id="syncbody"></div>
    </div>
  </div>
</div>

<script src="lib/js/qdata.js?v={js_v('qdata.js')}"></script>
<script src="lib/js/mobile.js?v={js_v('mobile.js')}"></script>
<script src="lib/js/answer_checker.js?v={js_v('answer_checker.js')}"></script>
<script src="lib/js/reveal_units.js?v={js_v('reveal_units.js')}"></script>
<script src="lib/js/clue_search.js?v={js_v('clue_search.js')}"></script>
<script src="lib/js/reader_room.js?v={js_v('reader_room.js')}"></script>
<script>window.LOS_YAPP_URL = 'lib/js/yapp/yapp.js?v={js_v('yapp/yapp.js')}';</script>
<script src="lib/js/reader.js?v={js_v('reader.js')}"></script>
<script src="lib/js/sync.js?v={js_v('sync.js')}"></script>
</body>
</html>
"""


def build() -> None:
    out_path = ROOT / "reader.html"
    out_path.write_text(page_html(), encoding="utf-8")
    print("Built reader.html")


if __name__ == "__main__":
    build()
