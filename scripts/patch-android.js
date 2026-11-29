// Adds the Android permissions/queries the reminders, voice and mic need.
const fs = require('fs');
const f = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(f, 'utf8');
const perms = ['POST_NOTIFICATIONS', 'SCHEDULE_EXACT_ALARM', 'USE_EXACT_ALARM', 'RECEIVE_BOOT_COMPLETED', 'WAKE_LOCK', 'VIBRATE', 'RECORD_AUDIO', 'INTERNET'];
perms.forEach(p => {
  if (!x.includes(`android.permission.${p}"`)) x = x.replace('</manifest>', `    <uses-permission android:name="android.permission.${p}" />\n</manifest>`);
});
if (!x.includes('<queries>')) {
  x = x.replace('</manifest>', `    <queries>
        <intent><action android:name="android.intent.action.TTS_SERVICE" /></intent>
        <intent><action android:name="android.speech.RecognitionService" /></intent>
    </queries>
</manifest>`);
}
fs.writeFileSync(f, x);
// notification sound for the "dp-voice" channel
fs.mkdirSync('android/app/src/main/res/raw', { recursive: true });
fs.copyFileSync('www/pragya_alert.wav', 'android/app/src/main/res/raw/pragya_alert.wav');
console.log('AndroidManifest patched + alert sound copied ✔');
