/* Admin me jo logo set hai, usi se app icon banao (build ke time). Fail hone par default icon rahega. */
const fs = require('fs'), path = require('path');
const cfg = fs.readFileSync(path.join(__dirname, '../www/config.js'), 'utf8');
const rest = (cfg.match(/"rest":\s*"([^"]+)"/) || [])[1];
(async () => {
  try {
    if (!rest) return;
    const c = await (await fetch(rest + 'config', { signal: AbortSignal.timeout(15000) })).json();
    if (!c.logo) return console.log('fetch-icon: logo set nahi, default icon');
    const buf = Buffer.from(await (await fetch(c.logo, { signal: AbortSignal.timeout(20000) })).arrayBuffer());
    const sharp = require('sharp');
    const R = path.join(__dirname, '../resources');
    await sharp(buf).resize(1024, 1024, { fit: 'contain', background: '#ffffff' }).flatten({ background: '#ffffff' }).png().toFile(path.join(R, 'icon.png'));
    const fg = await sharp(buf).resize(620, 620, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
    await sharp({ create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: fg, gravity: 'center' }]).png().toFile(path.join(R, 'icon-foreground.png'));
    await sharp({ create: { width: 1024, height: 1024, channels: 4, background: '#ffffff' } }).png().toFile(path.join(R, 'icon-background.png'));
    console.log('fetch-icon: logo se icon bana', c.logo);
  } catch (e) { console.log('fetch-icon: skip –', e.message); }
})();
