// Adds iOS permission texts (mic + speech) to Info.plist.
const fs = require('fs');
const f = 'ios/App/App/Info.plist';
let x = fs.readFileSync(f, 'utf8');
const add = {
  NSMicrophoneUsageDescription: 'Pragya aapki awaaz sunkar jawab deti hai.',
  NSSpeechRecognitionUsageDescription: 'Bol kar sawaal poochne ke liye.'
};
Object.entries(add).forEach(([k, v]) => {
  if (!x.includes(k)) x = x.replace(/<\/dict>\s*<\/plist>\s*$/, `\t<key>${k}</key>\n\t<string>${v}</string>\n</dict>\n</plist>\n`);
});
fs.writeFileSync(f, x);
console.log('Info.plist patched ✔');
