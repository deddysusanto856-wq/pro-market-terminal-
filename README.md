# LinguaLive — Live Translation Studio

A responsive web and installable PWA for live speech-to-text translation and text translation. Built without paid API keys, paid SDKs, runtime packages, accounts, databases, analytics, or application-owned backend services.

## Features
- Live microphone transcription using the browser Web Speech API, with translation of finalized speech segments.
- Optional on-device translation through the browser Translator API when supported; LibreTranslate-compatible endpoint fallback.
- Two-language transcript stream, chronological segments, copy/export, and text-to-speech playback.
- Configurable source/target language, translation engine, API endpoint and optional endpoint key.
- Local browser history and settings; no account required.
- Dark, light, and system themes; adjustable transcript scale.
- Responsive desktop/tablet/mobile layouts, portrait/landscape support, and PWA install prompt.
- Offline app-shell caching. Remote translation and browser speech services still require connectivity.

## Build and test
```bash
npm test
npm run build
```

Vercel builds the static site into `dist/`. No environment variables or secrets are required.

## Open-source components and license boundaries
The app code is MIT-licensed. The translation fallback speaks the LibreTranslate API and is designed to work with a self-hosted LibreTranslate server or a compatible community instance. LibreTranslate is AGPL-3.0; this app does not bundle or fork its server code. The optional browser Translator API is provided by compatible browsers and is not an open-source engine. No paid component is required.

Related projects evaluated:
- WhisperLiveKit (Apache-2.0): real-time streaming ASR and speaker diarization; better suited to a separately hosted compute backend.
- whisper.cpp / whisper.wasm (MIT): local speech recognition in browser/WASM; models are large downloads and performance depends on device hardware.
- LibreTranslate (AGPL-3.0): self-hosted translation REST API, based on Argos Translate.
- Argos Translate (MIT/CC0): offline neural translation engine for Python deployments.
- EveryTongue (GPL-3.0): live event interpretation orchestration with pluggable STT/translation/TTS components.
- Seamless Communication: code is MIT, but some model weights are CC-BY-NC 4.0 and therefore not a default for unrestricted commercial usage.

## Important limitations
- Browser Web Speech recognition support differs across browsers and operating systems. The browser may send audio to its speech service unless on-device recognition is supported and enabled.
- Browser Translator API availability is uneven. Language packs may need to be downloaded and supported language pairs vary.
- Public LibreTranslate mirrors are community-operated, can be rate-limited, disabled, or reject browser CORS requests; they have no uptime guarantee. Configure a self-hosted instance for reliable service.
- Offline PWA support caches only the interface assets. It does not include speech recognition models or offline translation models.
- Translation quality depends on the selected engine and language pair. Live partial transcripts are displayed as the browser emits finalized recognition results; this is not simultaneous interpreter-grade streaming.
- This static Vercel deployment does not host WhisperLiveKit or Argos inference. Those engines require a separately provisioned local machine or server; GPU/CPU hosting is not cost-free.

## Source archive
The site source files are packaged in `.source/lingualive-source.tar.gz.part-*.b64`. The build script validates and extracts the archive to `dist/` before deployment. Reassemble with:
```bash
cat .source/lingualive-source.tar.gz.part-*.b64 | base64 -d > lingualive-source.tar.gz
tar -xzf lingualive-source.tar.gz
```

## License
MIT for this application. Review `THIRD_PARTY_NOTICES.md` for external component licenses.
