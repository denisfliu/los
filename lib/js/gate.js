// Site password gate. The deploy (lib/render/gate.py) inlines this file at
// the top of <head> in every served page. Until the browser has the password
// saved (localStorage, shared by every page of the site), it stops the page
// loading and shows a password box in its place. Not real security: the
// password is right here and the repo is public.
(function () {
  var KEY = 'losGateV1', PASS = 'daddy-danny';
  try { if (localStorage.getItem(KEY) === PASS) return; } catch (e) {}
  try { window.stop(); } catch (e) {}
  var d = document;
  d.documentElement.innerHTML = '<head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<meta name="robots" content="noindex,nofollow"><title>Password</title><style>'
    + ':root{color-scheme:light dark;font-family:"Segoe UI",system-ui,-apple-system,sans-serif}'
    + 'body{margin:0;min-height:100vh;display:grid;place-items:center;background:Canvas;color:CanvasText}'
    + 'form{display:flex;flex-direction:column;gap:8px;width:min(280px,calc(100vw - 48px))}'
    + 'label{font-size:14px;font-weight:600}'
    + 'input{font:inherit;font-size:14px;padding:6px 10px;border:1px solid #8a8886;border-radius:4px;background:Field;color:FieldText}'
    + 'input:focus{outline:2px solid #0f6cbd;outline-offset:-1px}'
    + 'button{font:inherit;font-size:14px;font-weight:600;padding:6px 12px;border:0;border-radius:4px;background:#0f6cbd;color:#fff;cursor:pointer}'
    + 'button:hover{background:#115ea3}'
    + '#gatemsg{font-size:13px;color:#c50f1f;min-height:1.3em;margin:0}'
    + '</style></head><body><form id="gate" autocomplete="on">'
    + '<label for="gatepw">Password</label>'
    + '<input id="gatepw" name="password" type="password" autocomplete="current-password" autofocus>'
    + '<button type="submit">Enter</button><p id="gatemsg" role="alert"></p></form></body>';
  var form = d.getElementById('gate'), input = d.getElementById('gatepw');
  input.focus();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (input.value.trim() !== PASS) {
      d.getElementById('gatemsg').textContent = 'Wrong password.';
      input.select();
      return;
    }
    try { localStorage.setItem(KEY, PASS); } catch (err) {}
    location.reload();
  });
})();
