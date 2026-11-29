// Builds the notification sound: chime + Pragya's Hindi voice ("काम का समय हो गया है…") from your site.
// Uses ffmpeg (Linux/Android build) or afconvert (macOS/iOS build) to decode the voice; joins WAVs in JS.
// Falls back to the chime alone if the site has no cloud voice.
const fs = require('fs'), { execSync } = require('child_process');
const cfg = fs.readFileSync('www/config.js', 'utf8');
const rest = (cfg.match(/"rest"\s*:\s*"([^"]+)"/) || [])[1];
const out = 'www/pragya_alert.wav';
const has = c => { try { execSync('command -v ' + c, { stdio: 'ignore' }); return true; } catch (e) { return false; } };

function pcm(file) { // 16-bit mono WAV → { rate, data }
  const b = fs.readFileSync(file);
  let p = 12, rate = 24000, data = null;
  while (p + 8 <= b.length) {
    const id = b.toString('ascii', p, p + 4), len = b.readUInt32LE(p + 4);
    if (id === 'fmt ') rate = b.readUInt32LE(p + 12);
    if (id === 'data') data = b.subarray(p + 8, p + 8 + len);
    p += 8 + len + (len % 2);
  }
  return { rate, data };
}
function wav(rate, data) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVEfmt ', 8);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(rate, 24);
  h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
}

(async () => {
  fs.copyFileSync('resources/chime.wav', out);
  if (!rest || rest.includes('YOUR-SITE')) return console.log('Site URL not set → chime only');
  try {
    const j = await (await fetch(rest + 'alert-sound')).json();
    if (!j.url) return console.log('No cloud voice on site → chime only');
    const ext = j.url.split('.').pop().split('?')[0];
    const src = '/tmp/pragya_voice.' + ext, dec = '/tmp/pragya_voice_24k.wav';
    fs.writeFileSync(src, Buffer.from(await (await fetch(j.url)).arrayBuffer()));
    if (has('ffmpeg')) execSync(`ffmpeg -y -loglevel error -i ${src} -ar 24000 -ac 1 -c:a pcm_s16le ${dec}`);
    else if (has('afconvert')) execSync(`afconvert -f WAVE -d LEI16@24000 -c 1 ${src} ${dec}`);
    else return console.log('No audio decoder → chime only');
    const a = pcm('resources/chime.wav'), v = pcm(dec);
    if (v.rate !== a.rate || !v.data) return console.log('Voice format mismatch → chime only');
    const max = a.rate * 2 * 28; // iOS limit is 30 s
    fs.writeFileSync(out, wav(a.rate, Buffer.concat([a.data, v.data]).subarray(0, max)));
    console.log('Voice alert sound ready ✔ (' + ((a.data.length + v.data.length) / a.rate / 2).toFixed(1) + 's)');
  } catch (e) { fs.copyFileSync('resources/chime.wav', out); console.log('Voice fetch failed → chime only:', e.message); }
})();
