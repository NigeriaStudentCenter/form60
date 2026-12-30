# StrongStart
A 60-day bodyweight training programme by the British School of Outdoor Education. Planned address: https://strongstart.bsoedu.org . Earlier name: FORM60 (saved-data keys and this repository keep the old name so existing progress still opens).

Mobile-first bodyweight training web app with two pathways: StrongStart Youth (13–17, with a parent or guardian) and StrongStart Young Adults (18 and over).

## Version 2 (30 December 2026)
- Start check: age group, guardian agreement for under-18s, readiness questions, beginner or intermediate level. Under-13s cannot start.
- Youth programme with four new movements (balance, march, side step, bear hold), at most two sets, and play ideas on recovery days.
- One OMO library (`web/omo-library.js`) using HeyGen embeds. All 38 clips are recorded in `omo-recovery-manifest.json`.
- Suggested next step (rules, not AI), achievements, printable certificates, ongoing plan after Day 60, new rounds.
- Encrypted file to move progress between devices. This is not cloud sync.
- School page: learners hand over an activity-only summary; nothing is uploaded.
- Installable web app with offline pages. OMO clips and camera analysis need a connection.
- Under-18s cannot use live AI chat or the talking avatar. The browser sends the age group and the server refuses youth requests; ages are self-declared.

## Still needed before public launch
- Better versions of the four clips with a visible mistake (bird dog, calf raise, bent-knee push-up, dead bug).
- HeyGen master files: sign in to HeyGen and download the originals. The app depends on HeyGen until then.
- OPENAI_API_KEY and LiveAvatar settings on the host, then a live test.
- Camera testing with real people on real phones.
- Accounts, cloud sync, school licences and payments are not built. They need a database, a sign-in system and price decisions.

## Run
Run npm install, npm run build, then npm run dev -- --port 4173.
Run checks: npm test. See INTEGRATION.md for server-side service activation.

## Included
60-day sequence across three phases, three weekly strength sessions, recovery spacing, lighter sessions, 12 exercise guides with simplified two-position illustrations, optional speech cues, warmup/rest/cooldown timers, session resume, readiness check, local progress, JSON export/import and explicit progression acceptance.
The full programme is generated in web/data.js. Workout volume adapts to recent self-reported logs. The Coach studio adds optional OpenAI text conversation and LiveAvatar video conversation when provider credentials are configured, plus experimental camera practice for side-on squats and floor push-ups. Quick guidance remains available without a provider.

## Data
Progress stays in browser localStorage. Clearing browser data removes it. Export backups from Progress. Workout logs have no cloud sync. Camera analysis is opt-in and on-device; camera frames are not uploaded. Opt-in text and avatar conversations go to the respective providers. See the in-app consent notices and INTEGRATION.md.

## Product scope and next release
This is a working web MVP, not an iOS/Android store release. Illustrations are schematic and not validated exercise demonstrations. The owner confirmed on 30 December 2026 that a qualified professional reviewed and approved the sessions and clips. Add licensed instructor video or reviewed motion capture for the human-avatar experience. Live AI has protected server endpoints and consent gates but still requires service activation and end-to-end testing. Camera practice needs real-device and qualified movement-specific validation; joint angles alone cannot establish safe form. Native packaging, offline assets, account sync, accessibility testing with users and device beta trials are subsequent work.

## Evidence
Programme background links are in the app's Safety & programme notes: CDC adult activity guidance and NHS strength exercises and video library. These sources do not endorse or validate this specific programme.

## GitHub repository and hosting
This repository contains the app source and video references. The current live app is https://form60-calisthenics.trcncpd-7285.chatgpt.site .

GitHub Actions runs tests and builds the existing Worker bundle. This workflow does not deploy a website. GitHub Pages cannot run the Worker API; live chat and avatar token endpoints depend on server-side secrets and the Sites authenticated-user header. Do not deploy this Worker on a different host without replacing that trusted authentication integration.

Use Node.js 22 and `npm ci`, then `npm test` and `npm run build`. Local preview uses `npm run dev`; it is a development server, not production authentication.

Never commit `.env` or `.env.local`. `.env.example` contains empty placeholders only. Configure provider keys in the production host's secret settings.

Nineteen OMO clips are used: fifteen as previews and four with a visible mistake that the app explains.
