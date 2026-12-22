// Real renders of the game's own code: run game/index.html's script
// against a canvas implementation, step real frames, save the canvas.
// Usage: NODE_PATH=/tmp/shot/node_modules node shots.cjs
const fs = require('fs'), path = require('path'), vm = require('vm');
const { createCanvas } = require('@napi-rs/canvas');
const html = fs.readFileSync(path.join(__dirname, 'game/index.html'), 'utf8');
const src = html.split('<script>')[1].split('</script>')[0];
for (const n of [1, 2, 3, 4]) {
  const canvas = createCanvas(1280, 480);
  canvas.addEventListener = () => {};
  canvas.setPointerCapture = () => {};
  canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1280, height: 480 });
  let raf = null;
  const sandbox = {
    console, URLSearchParams, Math, Date, JSON, Set, Map,
    performance: { now: () => 1000 },
    location: { search: '?shot=' + n },
    document: {
      body: { classList: { add() {} } },
      getElementById: id => id === 'cv' ? canvas : { onclick: null, textContent: '' },
    },
    addEventListener: () => {},
    requestAnimationFrame: cb => { raf = cb; },
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  for (let i = 0; i < 90 && raf; i++) { const cb = raf; raf = null; cb(1000 + i * 16.7); }
  const out = path.join(__dirname, 'screenshots', 'shot' + n + '.jpg');
  fs.writeFileSync(out, canvas.toBuffer('image/jpeg', 88));
  console.log(out, fs.statSync(out).size, 'bytes');
}
