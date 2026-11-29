# Doctor Pragya — Android APK & iPhone app

Ye project aapki WordPress site ke liye pehle se set hai (`www/config.js` me site ka address hai).
App ka design aur features wahi hain jo website wale app ke hain, plus:

- **Phone khud alarm bajata hai.** Reminders phone par hi schedule hote hain, internet ya app band ho tab bhi.
- **Hindi awaaz bina internet ke bhi.** Android ki Google Hindi voice use hoti hai. Admin me cloud voice on ho to wo bhi chalti hai.
- **Mic se Hindi me bol sakte hain.**

---

## Android APK: 4 steps, free, computer pe kuch install nahi karna

1. **github.com** par free account banao → **New repository** → naam `doctor-pragya-app` → *Private* → Create.
2. Repo me **"uploading an existing file"** par click karo → is zip ke andar ka **saara content** (folders samet, `.github` bhi) drag-drop karo → **Commit**.
   > `.github` folder chhupa hua ho sakta hai. Mac par `Cmd+Shift+.`, Windows par View → Hidden items on karo.
3. Repo me **Actions** tab kholo. "Build Android APK" apne aap chalega (~6–8 min). Na chale to **Run workflow** dabao.
4. Build hara ✅ hone par APK seedhe link par milti hai. Phone ke browser me kholo:
   `https://github.com/<aapka-username>/doctor-pragya-app/releases/latest/download/DoctorPragya.apk`
   Ya repo ke right side me **Releases → Doctor Pragya APK (latest) → DoctorPragya.apk**.
   (Private repo ho to phone browser me GitHub login hona chahiye. Ya run ke **Artifacts** se zip download karo.)
   (Phone poochega "Unknown apps allow?" → Allow.)

**Phone par pehli baar:** app kholo → onboarding → **Notifications allow** → app khud "Alarms & reminders" ki permission maangegi → **Allow**.
Phir Settings (avatar) → 🔔 Notifications → **Check** → "Test notification bhejo" → app band karke 10 sec wait karo — notification Pragya ki awaaz ke saath aana chahiye.

**Xiaomi / Vivo / Oppo / Realme** phones me battery saver alarms rok deta hai:
Settings → Apps → Doctor Pragya → Battery → **No restrictions**, aur **Autostart ON**.

**Notification ki awaaz:** build ke waqt app aapki site se Pragya ki Hindi awaaz ("काम का समय हो गया है…") le leti hai, agar admin me Gemini/Sarvam voice set hai. Warna ek pyari chime bajti hai.

### Play Store par daalna ho to
- Release build ke liye signing key chahiye. Android Studio kholo: `npm install && npm run android:prepare && npx cap open android`, phir Build → Generate Signed Bundle.
- Play Console ka ek-baar ka fee $25 hai.
- Play policy: `USE_EXACT_ALARM` permission sirf alarm/reminder category ke apps ko milti hai. Agar review me reject ho to `scripts/patch-android.js` se ye line hata do. `SCHEDULE_EXACT_ALARM` rehne do.
- Health app hone ki wajah se Play Console me "Health apps declaration" form bharna padega.

---

## iPhone

### Option A: Free, abhi (recommended)
Safari me `https://<aapki-site>/doctor-pragya/` kholo → **Share → Add to Home Screen** → Home Screen wali app kholo → notifications allow.
iOS 16.4+ par background reminders (push) chalte hain. Ye website ke server se aate hain, isliye admin me cron set hona zaroori hai.

### Option A2: Asli iPhone app, free (apne phone ke liye)
Repo me push karte hi **"Build iOS app"** GitHub Mac par khud chalta hai aur `DoctorPragya-iOS-unsigned.ipa` banata hai (Releases → latest-ios).
Windows/Mac par **Sideloadly** (sideloadly.io) install karo → iPhone USB se jodo → IPA daalo → apna Apple ID → Start.
iPhone: Settings → General → VPN & Device Management → apne Apple ID ko **Trust** · Settings → Privacy & Security → **Developer Mode ON**.
Free Apple ID wali app **7 din** chalti hai, phir Sideloadly se dobara install (data bacha rehta hai).

### Option B: App Store app (same project)
Jo chahiye:
1. **Apple Developer account**: $99 per saal.
2. **Mac + Xcode**, ya cloud Mac service (jaise Codemagic). Cloud Mac ho to apna Mac nahi chahiye.

Mac par:
```bash
npm install
npm run ios:prepare
npx cap open ios
```
Xcode me Team select karo → Product → Archive → App Store Connect upload.

iOS app me reminders phone par hi schedule hote hain. iOS ek time par **64** pending notifications rakhta hai, isliye app agle ~1 din ke reminders schedule karti hai. App roz khulti rahe to apne aap refresh hote rahenge.

---

## Site badli ya settings badli?
- **Voice / AI provider badla?** App har baar khulne par site se latest settings le leti hai. Rebuild nahi chahiye.
- **Plugin update hua (naya design/feature)?** WordPress admin → Doctor Pragya → **Download app project** dobara karo → GitHub par files replace karo → naya APK.

## v1.3 — Login, categories, logo
- App pehli baar khulte hi **mobile number + password** se account banwata hai (site par plugin v1.3.0 hona zaroori). Details: WP Admin → Doctor Pragya → **Members**.
- Admin me jo **logo** set hai, build ke time `scripts/fetch-icon.js` usi se app icon banata hai — logo badla to Actions me dobara build chalayein.
