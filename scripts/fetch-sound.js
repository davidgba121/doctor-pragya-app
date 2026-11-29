// Builds the notification sound: chime + Pragya's Hindi voice ("काम का समय हो गया है…") from your site.
// Falls back to the chime alone if the site has no cloud voice or ffmpeg is missing.
const fs = require('fs'), { execSync } = require('child_process');
const cfg = fs.readFileSync('www/config.js', 'utf8');
const rest = (cfg.match(/"rest"\s*:\s*"([^"]+)"/) || [])[1];
const out = 'www/pragya_alert.wav';
(async () => {
  fs.copyFileSync('resources/chime.wav', out);
  if (!rest || rest.includes('YOUR-SITE')) return console.log('Site URL not set → chime only');
  try {
    const j = await (await fetch(rest + 'alert-sound')).json();
    if (!j.url) return console.log('No cloud voice on site → chime only');
    const buf = Buffer.from(await (await fetch(j.url)).arrayBuffer());
    const ext = j.url.split('.').pop().split('?')[0];
    fs.writeFileSync('/tmp/pragya_voice.' + ext, buf);
    execSync(`ffmpeg -y -loglevel error -i resources/chime.wav -i /tmp/pragya_voice.${ext} -filter_complex "[0:a]aresample=24000,aformat=channel_layouts=mono[a];[1:a]aresample=24000,aformat=channel_layouts=mono[b];[a][b]concat=n=2:v=0:a=1,atrim=0:28" -c:a pcm_s16le ${out}`);
    console.log('Voice alert sound ready ✔');
  } catch (e) { fs.copyFileSync('resources/chime.wav', out); console.log('Voice fetch failed → chime only:', e.message); }
})();
