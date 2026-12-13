# Code Recorder

A phone-sized recorder for the events of an adult cardiac arrest code. Large keys time-stamp rhythm checks, shocks, epinephrine and other steps. Timers track the 2 minute CPR cycle and the time since the last dose and shock. The code ends with a plain-text timeline to copy.

A personal aid, not the legal code record. Leave out patient identifiers.

Live site: https://bettericu.github.io/coderecorder/

## Install on an iPhone

1. Open the site in Safari with a connection.
2. Tap Share, then Add to Home Screen.
3. Open it once from the new icon while still online and wait for "Ready to use offline." under Start Code.

After that it opens with no connection. Codes are saved on the phone only and are never sent anywhere. Use the Home Screen icon every time, so saved codes stay in one place.

## Files

- `index.html` is the whole app.
- `sw.js` keeps a copy on the device so it works offline.
- `manifest.webmanifest` and `icons/` give it a Home Screen name and icon.

## Updating

Replace the files and push to `main`. A phone fetches the new version the next time it opens with a connection and shows it from the launch after that. A code in progress is never interrupted.
