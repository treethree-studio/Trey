const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const pkg = require('../package.json');
const read = file => fs.readFileSync(path.join(__dirname, '..', 'assets', file));

for (const name of [pkg.productName, pkg.build.productName, pkg.build.nsis.shortcutName]) {
  assert.equal(name, 'Trey');
}
const { nsis, win, fileAssociations } = pkg.build;
for (const icon of [win.icon, nsis.installerIcon, nsis.uninstallerIcon, fileAssociations[0].icon]) {
  assert.equal(icon, 'assets/app.ico');
}

// Compare original assets without re-encoding the small T artwork.
for (const line of read('official-logo.sha256').toString().trim().split(/\r?\n/)) {
  const [digest, name] = line.split(/\s+/);
  // A patch applied on Windows can convert SVG line endings before Git reads .gitattributes.
  const data = name.endsWith('.svg') ? read(name).toString().replace(/\r\n/g, '\n') : read(name);
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'), digest, name);
}
const ico = read('app.ico');
assert.equal(ico.readUInt32LE(0), 0x00010000);
const sizes = [16, 20, 24, 32, 40, 48, 64, 96, 128, 256];
assert.equal(ico.readUInt16LE(4), sizes.length);
for (const [i, size] of sizes.entries()) {
  const entry = 6 + 16 * i;
  const length = ico.readUInt32LE(entry + 8);
  const start = ico.readUInt32LE(entry + 12);
  const frame = ico.subarray(start, start + length);
  assert.equal(frame.length, length);
  assert.equal(ico[entry] || 256, size);
  assert.equal(ico[entry + 1] || 256, size);
  assert.equal(frame.readUInt32BE(16), size);
  assert.equal(frame.readUInt32BE(20), size);
  if (size === 48) assert(frame.equals(read('mark.png')), 'Title bar icon differs from the 48 px layer');
}
console.log('Trey branding verified.');
