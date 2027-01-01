# LinguaLive — Live Translation Studio

Responsive, installable PWA for live speech and text translation. Static frontend; no database, account, paid package, or paid API key is required.

## Features
- Live microphone transcription via browser Web Speech API.
- Segment-by-segment translation in chronological order.
- Chrome on-device Translator API when supported; LibreTranslate adapter as a free/open fallback.
- Text translation, speech playback, local history, copy/export, configurable endpoint, dark/light themes, and responsive desktop/tablet/mobile layouts.
- PWA shell caching; history/settings remain in local browser storage.

## Run
Serve this directory over localhost or HTTPS (microphone access requires a secure context). `python3 -m http.server 4173` is sufficient. Run `npm test` and `npm run build` for validation.

## Important limits
Browser speech recognition support and processing location vary; the standard Web Speech API may use a browser-operated remote recognition service. Chrome on-device translation requires compatible Chrome versions and downloads language packs. Public LibreTranslate mirrors are community-operated, can be rate-limited or unavailable, and have no uptime guarantee. For dependable service, configure a self-hosted LibreTranslate endpoint; its compute costs are outside this static Vercel app. PWA offline caching covers the app shell only, not speech recognition, translation models, or remote requests.

## Projects evaluated
WhisperLiveKit (Apache-2.0), whisper.cpp WASM (MIT code; large local model files), LibreTranslate (AGPL-3.0), Argos Translate (MIT/CC0), EveryTongue (GPL-3.0), and Seamless Communication (model licenses include CC-BY-NC 4.0; not included as a default commercial engine).

Application code: MIT. See `THIRD_PARTY_NOTICES.md` for component boundaries and licenses.