# FORM / 60
Mobile-first calisthenics web app for generally healthy adult beginners.

## Run
Run npm install, npm run build, then npm run dev -- --port 4173.
Run checks: npm test. See INTEGRATION.md for server-side service activation.

## Included
60-day sequence across three phases, three weekly strength sessions, recovery spacing, lighter sessions, 12 exercise guides with simplified two-position illustrations, optional speech cues, warmup/rest/cooldown timers, session resume, readiness check, local progress, JSON export/import and explicit progression acceptance.
The full programme is generated in web/data.js. Workout volume adapts to recent self-reported logs. The Coach studio adds optional OpenAI text conversation and LiveAvatar video conversation when provider credentials are configured, plus experimental camera practice for side-on squats and floor push-ups. Quick guidance remains available without a provider.

## Data
Progress stays in browser localStorage. Clearing browser data removes it. Export backups from Progress. Workout logs have no cloud sync. Camera analysis is opt-in and on-device; camera frames are not uploaded. Opt-in text and avatar conversations go to the respective providers. See the in-app consent notices and INTEGRATION.md.

## Product scope and next release
This is a working web MVP, not an iOS/Android store release. Illustrations are schematic and not validated exercise demonstrations. Before commercial fitness use, commission qualified programme and demonstration review. Add licensed instructor video or reviewed motion capture for the human-avatar experience. Live AI has protected server endpoints and consent gates but still requires service activation and end-to-end testing. Camera practice needs real-device and qualified movement-specific validation; joint angles alone cannot establish safe form. Native packaging, offline assets, account sync, accessibility testing with users and device beta trials are subsequent work.

## Evidence
Programme background links are in the app's Safety & programme notes: CDC adult activity guidance and NHS strength exercises and video library. These sources do not endorse or validate this specific programme.

## GitHub repository and hosting
This repository contains the app source and video references. The current live app is https://form60-calisthenics.trcncpd-7285.chatgpt.site .

GitHub Actions runs tests and builds the existing Worker bundle. This workflow does not deploy a website. GitHub Pages cannot run the Worker API; live chat and avatar token endpoints depend on server-side secrets and the Sites authenticated-user header. Do not deploy this Worker on a different host without replacing that trusted authentication integration.

Use Node.js 22 and `npm ci`, then `npm test` and `npm run build`. Local preview uses `npm run dev`; it is a development server, not production authentication.

Never commit `.env` or `.env.local`. `.env.example` contains empty placeholders only. Configure provider keys in the production host's secret settings.

All 19 Omo previews are present through external HeyGen video references. Seven have known movement errors disclosed in the app. These are not professionally validated technique demonstrations.
