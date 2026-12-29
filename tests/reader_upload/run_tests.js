// Reader uploaded packets: the REAL upload block of reader.js (sliced), fed
// .docx packets made here and read by the vendored YAPP port
// (lib/js/yapp/), plus the room-facing checks (hash, limits, numbering).
// The room relay itself is tested in tests/reader_rooms.
// Run: node tests/reader_upload/run_tests.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '../..');
const src = fs.readFileSync(path.join(ROOT, 'lib/js/reader.js'), 'utf8');
function slice(a, b) {
  const i = src.indexOf(a), j = src.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error('marker not found: ' + a);
  return src.slice(i, j);
}
let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log('  ok  ' + name); }
  else { fail++; console.log('FAIL  ' + name + (extra !== undefined ? '  ' + JSON.stringify(extra) : '')); }
}

// A .docx YAPP reads: numbered tossups, ANSWER lines, a <category> note;
// then bonuses: a lead-in, [10] parts (with an e/m/h mark when given).
async function docx(makeZip, tossups, bonuses) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const run = (t, u) => '<w:r>' + (u ? '<w:rPr><w:b/><w:u w:val="single"/></w:rPr>' : '') + '<w:t xml:space="preserve">' + esc(t) + '</w:t></w:r>';
  let body = '<w:p>' + run('Tossups') + '</w:p>';
  tossups.forEach((t, i) => {
    body += '<w:p>' + run((i + 1) + '. ' + t.q) + '</w:p>';
    body += '<w:p>' + run('ANSWER: ') + run(t.a, true) + '</w:p>';
    if (t.m) body += '<w:p>' + run('<' + t.m + '>') + '</w:p>';
  });
  if (bonuses && bonuses.length) {
    body += '<w:p>' + run('Bonuses') + '</w:p>';
    bonuses.forEach((b, i) => {
      body += '<w:p>' + run((i + 1) + '. ' + b.l) + '</w:p>';
      b.p.forEach((pt, k) => {
        body += '<w:p>' + run('[10' + (b.d ? b.d[k] : '') + '] ' + pt) + '</w:p>';
        body += '<w:p>' + run('ANSWER: ') + run(b.a[k], true) + '</w:p>';
      });
      if (b.m) body += '<w:p>' + run('<' + b.m + '>') + '</w:p>';
    });
  }
  const doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    + '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + body + '</w:body></w:document>';
  const types = '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
    + '<Default Extension="xml" ContentType="application/xml"/>'
    + '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
  const rels = '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
  return makeZip([{ name: '[Content_Types].xml', data: types }, { name: '_rels/.rels', data: rels }, { name: 'word/document.xml', data: doc }]);
}
const file = (name, bytes) => ({ name, arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), text: async () => Buffer.from(bytes).toString('utf8') });

// Enough of DOMParser for upPlain/upAnswer: tags, b/u/i kept by upAnswer.
function fakeDom(html) {
  const nodes = [], stack = [{ tagName: 'BODY', childNodes: nodes }];
  const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  for (const part of String(html).replace(/^<body>/, '').split(/(<\/?[a-zA-Z]+[^>]*>)/)) {
    if (!part) continue;
    const m = part.match(/^<(\/?)([a-zA-Z]+)/);
    if (m && m[1]) { if (stack.length > 1) stack.pop(); continue; }
    if (m) { const el = { nodeType: 1, tagName: m[2].toUpperCase(), childNodes: [] }; stack[stack.length - 1].childNodes.push(el); stack.push(el); continue; }
    stack[stack.length - 1].childNodes.push({ nodeType: 3, nodeValue: dec(part) });
  }
  const text = n => n.nodeType === 3 ? n.nodeValue : n.childNodes.map(text).join('');
  const body = { childNodes: nodes, get textContent() { return nodes.map(text).join(''); } };
  return { body };
}

(async () => {
  const { makeZip } = await import(pathToFileURL(path.join(ROOT, 'lib/js/yapp/zip.js')).href);
  const ctx = vm.createContext({
    console, Map, Set, JSON, Math, Number, String, Array, Object, Promise, Error, Uint8Array, URL,
    DOMParser: function () { this.parseFromString = fakeDom; },
    document: { baseURI: pathToFileURL(ROOT + '/reader.html').href }, window: {},
    sessionStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = v; } },
  });
  ctx.__import = u => import(u);
  vm.runInContext(`
    const $ = () => ({});
    let CAT = null, ID2ROW = new Map(), BID2ROW = new Map(); const SET_ROWS = {}, SETINFO = new Map();
    const setPick = { slug: null, name: null };
    const UP_RE = /^up-[0-9a-f]{12}$/; let UP_SET0 = 1;
    function scoreMask(s) { return s.map(() => false); } function splitSentences(t) { return [t]; }
    ` + slice('const QB_CATS', '\nconst QB_ALTS') + slice('/* ---------- uploaded packets', '\nlet catReady').replace('await import(yappUrl())', 'await __import(yappUrl())') + slice('// An uploaded packet\'s row keeps', '\nfunction recordBonus') + `
    globalThis.__api = { upTax, upClean, upRead, upRegister, upHash, upTag, setCat(c) { CAT = c; }, BID2ROW };`, ctx, { filename: 'reader.js (upload slice)' });
  const U = ctx.__api;

  console.log('category notes');
  const tax = t => { const r = U.upTax(t); return r.c + '/' + r.s; };
  check('Literature - American', tax('Literature - American - Novel, Editor') === 'Literature/American Literature');
  check('Science, Biology', tax('<Science - Biology>') === 'Science/Biology');
  check('Fine Arts - Music', tax('Fine Arts - Music') === 'Fine Arts/Auditory Fine Arts');
  check('Pop Culture - Music stays pop culture', tax('Pop Culture - Music') === 'Pop Culture/Music');
  check('Social Science is not Science', tax('Social Science - Econ') === 'Social Science/Social Science');
  check('Religion is its own subcategory', tax('Religion') === 'Religion/Religion');
  check('a bare subject', tax('Physics') === 'Science/Physics');
  check('no note, no category', tax('') === '/');

  console.log('reading .docx packets (the YAPP port)');
  const mk = (r, n) => Array.from({ length: n }, (x, i) => ({
    q: 'In round ' + r + ', this composer number ' + (i + 1) + ' wrote a ballet whose premiere caused a riot (*) in Paris. For 10 points, name this composer.',
    a: 'Igor Stravinsky', m: 'Fine Arts - Music' }));
  const f10 = file('2026 Mock - Round 10.docx', await docx(makeZip, mk(10, 3)));
  const f2 = file('2026 Mock - Round 2.docx', await docx(makeZip, mk(2, 4)));
  const r = await U.upRead([f10, f2]);
  check('reads both files', r.set && r.set.packets.length === 2 && !r.errors.length, r.error || r.errors);
  check('packets in file-name order (2 before 10)', r.set.packets[0].name === '2026 Mock - Round 2' && r.set.packets[1].name === '2026 Mock - Round 10');
  check('packet numbers from the file names', r.set.packets[0].n === 2 && r.set.packets[1].n === 10);
  check('the set is named by what the files share', r.set.name === '2026 Mock');
  const t0 = r.set.packets[0].tossups[0];
  check('question text keeps the power mark', /caused a riot \(\*\) in Paris/.test(t0.q), t0.q);
  check('the answer keeps its bold underline', t0.a === '<b><u>Igor Stravinsky</u></b>', t0.a);
  check('the category note comes along', t0.m === 'Fine Arts - Music', t0.m);
  check('the hash is the content\'s', r.set.h === U.upClean({ name: r.set.name, packets: r.set.packets }).h && /^[0-9a-f]{12}$/.test(r.set.h));

  const bad = await U.upRead([file('notes.docx', new Uint8Array([1, 2, 3, 4]))]);
  check('a file YAPP can\'t read says so', bad.error && /notes\.docx/.test(bad.error), bad);
  const json = await U.upRead([file('Round 3.json', Buffer.from(JSON.stringify({ tossups: [{ question: 'This <b>man</b> (*) did it.', answer: '<b><u>Him</u></b> &amp; co', metadata: 'History - World' }] })))]);
  check('YAPP\'s .json works too', json.set && json.set.packets[0].tossups[0].q === 'This man (*) did it.' && json.set.packets[0].tossups[0].a === '<b><u>Him</u></b> & co', json.set && json.set.packets[0].tossups[0]);
  const same = await U.upRead([file('Round 1.docx', await docx(makeZip, mk(1, 2))), file('Round 1 (copy).docx', await docx(makeZip, mk(9, 2)))]);
  check('repeated numbers: packets count 1, 2', same.set.packets.every(p => p.n == null));

  console.log('bonuses');
  const bmk = n => Array.from({ length: n }, (x, i) => ({
    l: 'This composer number ' + (i + 1) + ' wrote three ballets for the Ballets Russes. For 10 points each:',
    p: ['Name this composer of The Firebird.', 'Stravinsky\'s The Rite of Spring premiered in this city.', 'This choreographer staged The Rite.'],
    a: ['Igor Stravinsky', 'Paris', 'Vaslav Nijinsky'], d: i ? null : ['e', 'm', 'h'], m: 'Fine Arts - Music' }));
  const fb = await U.upRead([file('Mock Round 4.docx', await docx(makeZip, mk(4, 2), bmk(3)))]);
  const pb = fb.set && fb.set.packets[0];
  check('bonuses come along with the tossups', pb && pb.tossups.length === 2 && pb.bonuses.length === 3, fb.error || fb.errors);
  const b0 = pb.bonuses[0];
  check('a bonus keeps its lead-in, parts and answers', /Ballets Russes/.test(b0.l) && b0.p.length === 3 && b0.a[1] === '<b><u>Paris</u></b>', b0);
  check('part values and e/m/h marks', b0.v.join() === '10,10,10' && b0.d && b0.d.join('') === 'emh' && pb.bonuses[1].d === null, [b0.v, b0.d, pb.bonuses[1].d]);
  check('a bonus\'s category note', b0.m === 'Fine Arts - Music');
  const bonly = await U.upRead([file('Bonus packet.json', Buffer.from(JSON.stringify({ tossups: [], bonuses: [
    { leadin: 'For 10 points each:', parts: ['Name <i>this</i> city.', 'Name this river.'], answers: ['<b><u>Paris</u></b>', '<b><u>Seine</u></b>'], values: [10, 10], difficultyModifiers: null, metadata: 'Geography' }] })))]);
  const bo = bonly.set && bonly.set.packets[0];
  check('a .json of only bonuses is a packet', bo && bo.bonuses.length === 1 && !bo.tossups.length && bo.bonuses[0].p[0] === 'Name this city.', bonly.error || bo);
  const bj = U.upClean({ name: 'x', packets: [{ name: 'p', tossups: [], bonuses: [
    { l: 'L', p: ['a', 'b'], a: ['A'], v: [], m: '' },                 // a part without an answer
    { l: 'L', p: ['a', 'b'], a: ['A', 'B'], v: [15, 'x'], d: ['e', 'q'] },  // odd values and marks
  ] }] });
  check('a bonus missing an answer is dropped', bj.packets[0].bonuses.length === 1);
  check('odd values become 10; partial marks are dropped', bj.packets[0].bonuses[0].v.join() === '15,10' && bj.packets[0].bonuses[0].d === null, bj.packets[0].bonuses[0]);

  console.log('limits');
  check('no tossups: nothing', U.upClean({ name: 'x', packets: [{ name: 'p', tossups: [] }] }) === null);
  const many = U.upClean({ name: 'x', packets: [{ name: 'p', tossups: Array.from({ length: 90 }, () => ({ q: 'q', a: 'a' })) }] });
  check('at most 60 tossups a packet', many.packets[0].tossups.length === 60);
  check('changed text changes the hash', U.upClean({ name: 'x', packets: [{ name: 'p', tossups: [{ q: 'q', a: 'a' }] }] }).h
    !== U.upClean({ name: 'x', packets: [{ name: 'p', tossups: [{ q: 'q!', a: 'a' }] }] }).h);

  console.log('the catalog');
  const T = { id: ['a'], set: [0], packet: [1], number: [1], category: [0], subcategory: [0], alternate_subcategory: [-1], difficulty: [7], section: [-1], answerline: [-1], notation: [0] };
  U.setCat({ tossups: T, sets: [{ slug: 'real', name: 'Real' }], category_values: ['Fine Arts'], subcategory_values: ['Auditory Fine Arts'] });
  const si = U.upRegister(r.set);
  check('the set comes after the real ones', si === 1 && T.id.length === 8 && T.set[7] === 1);
  check('rows carry packet numbers and categories', T.packet[1] === 2 && T.packet[7] === 10 && T.category[1] === 0 && T.subcategory[1] === 0 && T.difficulty[1] === null);
  check('registering again adds nothing', U.upRegister(r.set) === 1 && T.id.length === 8);
  check('every column grows together', Object.values(T).every(a => a.length === 8));
  const B = { id: ['b'], set: [0], packet: [1], number: [1], category: [0], subcategory: [0], alternate_subcategory: [-1], difficulty: [7], section: [[-1, -1, -1]], answerline: [-1] };
  const T2 = { id: [], set: [], packet: [], number: [], category: [], subcategory: [], alternate_subcategory: [], difficulty: [], section: [], answerline: [], notation: [] };
  U.setCat({ tossups: T2, bonuses: B, sets: [{ slug: 'real', name: 'Real' }], category_values: ['Fine Arts'], subcategory_values: ['Auditory Fine Arts'] });
  const sb = U.upRegister(fb.set);
  const bid = B.id[1];
  check('bonuses join the bonus table', sb === 1 && B.id.length === 4 && B.set[3] === 1 && B.packet[1] === 4 && U.BID2ROW.get(bid) === 1, B.id);
  check('bonus ids differ from tossup ids', /^up-[0-9a-f]{12}-1-b1$/.test(bid) && !T2.id.includes(bid), bid);
  check('a bonus row has a section per part', Array.isArray(B.section[1]) && B.section[1].length === 3);
  check('every bonus column grows together', Object.values(B).every(a => a.length === 4));
  const row = {}; U.upTag(row, { id: bid, setName: 'Mock Round 4', pkt: { number: 4, name: 'Mock Round 4' } });
  check('a played row keeps the set name and packet', row.up === 'Mock Round 4' && row.upk === 4, row);
  const real = {}; U.upTag(real, { id: '62e1531ffa61a9ba79f35837', setName: 'Real', pkt: { number: 1 } });
  check('a catalog question\'s row gets no tag', !('up' in real) && !('upk' in real));

  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
