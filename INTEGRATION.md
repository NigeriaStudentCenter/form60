# Coaching Studio activation and validation

The app has been migrated from a static site to a Worker so permanent API credentials never reach browser code. Existing programme data stays in the same browser storage key.

## What is implemented
- OpenAI Responses API proxy with authenticated requests, same-origin POST checks, explicit consent, input bounds, timeouts, no response storage requested, and a bounded fitness education prompt. Conversation history stays in page memory and is sent for each turn; provider retention policies remain applicable.
- LiveAvatar FULL-mode session-token proxy; official pinned SDK, WebRTC video/audio, avatar captions, stop/disconnect cleanup, and180-second maximum sessions. Microphone consent is separate from text and camera consent. The avatar converses; it does not perform exercise demonstrations or see camera practice.
- MediaPipe local pose worker, opt-in camera, side-view squat/push-up landmark analysis, confidence gating, aspect-correct joint angles, timed personal-range calibration and estimated rep counter. Tracking loss resets a partial repetition. No video upload/recording path exists. Google/jsDelivr deliver dependencies and the SDK may send operational metrics.

## Activation required
1. Enable OpenAI Developers in ChatGPT to configure a server-side API key through the approved workflow. Set OPENAI_API_KEY; OPENAI_MODEL defaults to gpt-4.1-mini. A ChatGPT subscription is not an API billing allocation. Confirm an API project budget before learner rollout.
2. A LiveAvatar API account is required for interactive streaming. HeyGen video-generation access alone may not include LiveAvatar API access. Choose a licensed stock avatar and voice. Create a context using AVATAR-CONTEXT.txt, review it, then configure LIVEAVATAR_API_KEY, LIVEAVATAR_AVATAR_ID, LIVEAVATAR_VOICE_ID and LIVEAVATAR_CONTEXT_ID as runtime values. No keys belong in HTML, chat messages or source.
3. Publish after configuration. Test an actual text turn, actual avatar audio/video, captions, microphone denial, disconnect/reconnect and hidden-tab cleanup. Service configured means keys exist, not that provider credentials/credits are verified.

## Local development
npm install
npm run build
npm run dev -- --port 4173
npm test
Local preview intentionally uses no paid provider credentials. Its API exposes unavailable states; mocked tests exercise provider request handling without spending credits.

## Release boundary
Camera estimates are experimental, not validated form correction. Test with consented adults across device sizes, clothing, skin tones, lighting, angles, occlusion and disabilities; obtain qualified exercise review. Measure false counts and false reassurance. Single-camera angles cannot establish safe form, joint loading or pain. Do not add automated exercise progression based on these estimates.

The current per-user rate limit is12requests/minute per Worker isolate, not a durable global spending cap. Use provider-side budgets and add durable rate limiting before a public/commercial release. Site remains owner-private. The AI never automatically changes workout state. LiveAvatar safety behaviour depends on the configured reviewed context; do not enable with a generic context.

Sources: https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker/web_js ; https://github.com/google-ai-edge/mediapipe/tree/master/mediapipe/tasks/web/vision ; https://github.com/heygen-com/liveavatar-web-sdk ; https://liveavatar.readme.io/reference/create_session_token_v1_sessions_token_post ; https://developers.openai.com/api/reference/resources/responses/methods/create

## Verification completed
Programme tests and9coaching/pose unit tests pass. Browser QA checked the consent gate and320px/390px layouts without horizontal overflow. The MediaPipe model loaded after switching to a classic worker. This cloud browser lacks worker WebGL2 support; real frame inference and camera accuracy could not be validated here. The app now detects that condition before requesting a camera and explains manual alternatives. Live provider calls were tested with mocked responses only because credentials are not configured.


## Version 2 notes
- /api/chat and /api/avatar/token return 403 when `audience` is `youth`. Age is self-declared, so do not treat this as verified age control.
- /api/chat accepts an optional `context` (day, push, legs, band). Only checked whole numbers and a true/false value reach the prompt.
- The pose engine loaded successfully in the desktop app browser on 30 December 2026. Counting accuracy with real people is still untested.
- Old direct `resource2.heygen.ai` file links return 403 because they need a temporary signature. Use `https://app.heygen.com/embeds/<id>`.
