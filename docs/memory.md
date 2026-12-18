active_area: static Chill FM showcase on GitHub Pages
current_task: Static radio demo. The latest 2026-12-18 notes below supersede earlier AI and deployment instructions.
relevant_files:
  - docs/PRODUCT_BRIEF.md
  - docs/AUDIO_SOURCE_AUDIT.md
  - docs/research/2026-12-16-netease-catalog.json
  - docs/memory.md
assumptions:
  - The user explicitly removed AI on 2026-12-18. No API keys or backend are needed.
  - Keep the original 11 titles and order. Audio depends on third-party players.
done:
  - Added the Nujabes/Shing02 Luv(sic) sequence to the local track catalog.
  - Replaced mojibake Chinese labels in App and IntroOverlay with readable Chinese.
  - Reduced Home layout padding, player width, gallery height, gallery card size, and right carousel footprint.
  - Changed the Home layer to overflow hidden to avoid visible vertical scrollbars.
  - Applied a compact Home stage scale, reduced the main radio width, tightened radio screen/body spacing, and narrowed the right gallery footprint.
  - Linked the project to Vercel project `chill-fm`.
  - Added `vercel.json` so Vercel uses the Vite framework, `npm run build`, `npm install`, and `dist`.
  - Added `GROQ_API_KEY` to the Vercel production environment without printing the secret.
  - Deployed production to `https://chill-fm.vercel.app`.
  - Verified the deployed homepage returns HTTP 200 and Vercel inspect reports Ready.
  - Checked Vercel project error logs for the last hour; no logs were found.
  - Added `chillfm.dev` to the Vercel project `chill-fm`.
  - Vercel reports `chillfm.dev` is not configured yet because DNS still needs `A chillfm.dev 76.76.21.21` at the domain provider, or Vercel nameservers.
  - Removed the Home gallery card's black bottom gradient overlay, inset ring, dark wrapper background, and inactive black shadow.
  - Kept a lighter warm active-card shadow so the active cover still has depth without a black transparent block.
  - Removed the screenshot capture feature, screenshot state/ref/handler/button, and `html2canvas` dependency.
  - Enlarged the Now Playing track title and status text, using the freed control-row space.
  - Renamed the root Vite HTML title, 3D stack HTML title, and app metadata name to `MyChill`.
  - Verified the old `My Google AI Studio App` title no longer appears outside generated or source output.
  - Initialized a local git repository on branch `main`.
  - Added generated build outputs and local deployment/config secrets to `.gitignore`.
  - Created the first local commit `cb5092d Initial MyChill app`.
  - Installed GitHub CLI `gh` via winget.
  - GitHub CLI authenticated successfully as `ryanyeong`.
  - Created the public GitHub repository `ryanyeong/MyChill`.
  - Added `origin` as `https://github.com/ryanyeong/MyChill.git`.
  - Pushed local `main` to `origin/main`.
  - Verified with npm run lint and npm run build.
  - Verified with `rg` that `MyChill` is present in source and generated HTML titles.
  - Verified the GitHub repo with `gh repo view ryanyeong/MyChill`.
  - Confirmed no tracked source file contains a real `gsk_` key.
  - Confirmed the previous Vite config injected `GROQ_API_KEY` into the frontend bundle, creating production exposure risk.
  - Added `api/ask-artist.js` as the server-side Groq/Llama route.
  - Updated the route to Vercel's Web Standard `POST(request)` function style after the first production deploy returned an early platform error.
  - Updated `src/services/groqService.ts` so the browser calls `/api/ask-artist` instead of Groq directly.
  - Removed `GROQ_API_KEY` injection from the root Vite config.
  - Removed the unused `GEMINI_API_KEY` injection from the 3D stack Vite config as additional hardening.
  - Updated `.env.example` to mark `GROQ_API_KEY` as server-only.
  - Updated README to note that local AI API testing should use `vercel dev --listen 3000`.
  - Rewrote mojibake `AGENTS.md` with the current backend Groq boundary.
  - Removed stale Gemini key instructions from the stack README and env example.
  - Pushed the backend security migration to GitHub in commits `e359f73` and `eea8ac2`.
  - User chose to ignore Vercel deployment for now and only require the GitHub/frontend exposure risk to be addressed.
  - Synced the user's remote README update without modifying it.
  - Removed redundant `AGENTS_final.md`; `AGENTS.md` and `docs/` are the active collaboration docs.
  - User confirmed a public portfolio product scope and prioritized preserving original tracks, accepting official-platform listening links.
  - Kept all 11 tracks and added their catalog-matched NetEase song IDs and bilingual links in both the radio and stack mini player.
  - Added pause-on-external-listening, actual-event playback status, an initialization timeout, and a per-track unavailable fallback instead of error-skipping the queue.
  - Fixed initial playback by loading/playing the current track in the YouTube ready callback, and removed volume from initialization dependencies.
  - Added missing React type declarations; main typecheck, stack typecheck, and full build pass.
  - Verified initial playback without the prior pause/play workaround, pause/resume, track-to-link synchronization, Chinese labels, AI modal open/close, stack layout, and cross-screen playback continuity in the browser.

## Historical state before 2026-12-18

in_progress:
  - Mainland official-platform playback and exact recording versions remain to be verified per track.
  - Domestic in-app audio migration is not implemented; YouTube remains the in-app source, with explicit domestic official-platform links.
blockers:
  - All 11 tracks have NetEase catalog candidates, but exact recording versions and full-track external playback remain unverified.
  - Browser site-safety policy blocked the NetEase official page during playback verification; do not treat catalog results as proof of playback.
  - QQ Music official OpenAPI overview says individual developer applications are not currently supported; commercial onboarding and app approval are required.
  - Vercel production may still be serving the older deployment until redeployed.
  - The previously used Groq key should still be rotated because an old frontend deployment and chat history may have exposed it.
next_step: Validate official-platform listening on a mainland connection and exact recordings; only migrate in-app playback after a permitted source passes end-to-end checks.

## 2026-12-16 product discovery

- Created `docs/PRODUCT_BRIEF.md` for the confirmed public portfolio scope, MVP, known runtime issues, and validation plan.
- Created `docs/AUDIO_SOURCE_AUDIT.md` and a dated JSON metadata report for all 11 tracks; no audio was downloaded or cached.
- Verified QQ Music's official onboarding statement at `https://y.qq.com/music_developer/#/docs/openapi#/overview`.
- Runtime issues found before this iteration: missing React types caused the gallery JSX `key` error, and initial playback required manual pause/play. Both were fixed and rechecked in this iteration. User previously confirmed audible YouTube playback.
- Local Groq configuration and the Vercel API runtime remain absent from plain `npm run dev`.
- Added `src/components/OfficialListeningLink.tsx`, static catalog IDs, playback fixes, and the corresponding docs. `package-lock.json` now also includes React type dependencies; its pre-existing optional-dependency removals were retained.

## 2026-12-18 static showcase

- User requested a public GitHub Pages demo, unchanged playlist, AI removal, reliable audio choices and local favorites. The older Groq and Vercel entries describe previous versions. No server is required for the demo.
- Current remote is everglowwwww/AI-FM. Only built assets and .nojekyll were pushed to gh-pages. Main stayed at 0d9c2ea. Source changes are local and uncommitted, including earlier package-lock changes. Do not replace the working tree with main or the generated deployment.
- Main and stack Vite bases are relative. Hash changes preserve /AI-FM/. The shared source deck is visible across screens. A blocked YouTube API falls back to Apple previews where present, with NetEase links for all songs. Favorites are stored per browser. See AUDIO_SOURCE_AUDIT.md for recording and playback caveats.
- Checked both TypeScript projects, full build, diff whitespace, unchanged title/artist/order, script-blocked preview fallback, desktop and 390x844 mobile layout, stack preview/full article/Chinese toggle, cross-page favorites, reload, filtering and removal. Only browser player signals and timers were verified. No direct mainland test.
- Live site https://everglowwwww.github.io/AI-FM/ tested for splash, Feather playback, Apple preview, favorites persistence, and album navigation. Mass Appeal can buffer on repeat. Follow-up static build 313ff2b keeps pre-roll time out of track progress.

## Radio layout correction

- Removed the separate left source panel. ListeningOptions is part of both transports. The preview loads on request. When switching from Apple preview to Respiration or stopping playback the media element is removed and the original cover returns.
- Verified the screenshot case, blocked YouTube fallback, playback, stop, archive continuity, and mobile layout. Both type checks and the full build passed. Published static files to gh-pages at e0dbad6. Main remains untouched.

## 2026-12-18 Audio-only showcase

- Supersedes the video and fallback designs. The user wants static album artwork with no video window anywhere. The radio and archive share a native audio player. Use per-song iTunes previews, store attribution and links, and the existing NetEase song pages. Each preview ends after about 30 seconds and waits for the listener to select another song or replay it.
- Both type checks, build, and whitespace checks passed. Tested all 11 clips locally and on GitHub Pages by observing the playback state and advancing media time. Checked desktop and mobile layouts, pause, seek, volume, Favorites persistence and cross-screen playback locally. No mainland network or full-track verification.
- Published the static build to gh-pages at ea9aaba. The seven public assets matched the local build. Source changes remain in the working tree.

## 2026-12-18 Record archive layout

- Removed the archive mini player and reserved sidebar. The radio footer now opens the centered full-screen archive, including when minimized. Playback and favorites controls are on the radio. The same preview continues until it ends, and paused playback stays paused.
- Checked both TypeScript projects, the production build, original 11 tracks, desktop and mobile layouts (including 320×568), rolling through albums, peeking, reading, theme, language, and returning. Published static assets to gh-pages at ede3e9b and compared all seven served files to dist. On the public site Feather progressed from 1.3 to 4.7 seconds across navigation. Main remains unchanged.

## 2026-12-18 Radio homepage

- Centered the retro receiver and record sleeves on a warm ivory background. The record gallery scrolls horizontally above the radio on phones. The bilingual playlist, favorites and story views share one space. Eight songs link directly to three matching album previews. The other three open their track notes.
- Verified both TypeScript projects, build, original track order and preview links, desktop and narrow screens down to 320×568, scrolling, favorites after reload, themes and archive navigation. Static release 618aef2 matched all seven public files. Feather advanced from 3.1 to 6.3 seconds while visiting Modal Soul and returning on Pages. Source changes remain local.

## 2026-12-18 3D vinyl archive

- Reworked the stack into 15 fixed sleeves with center selection, circular scroll, drag, keyboard navigation and bilingual booklets. Three albums link to eight existing previews via the radio. Theme and language are shared. NetEase is in the story and iTunes credit is below the receiver.
- Both typechecks, full build and whitespace checks passed. Verified 15 booklets, 11 preview starts and progress, playback continuity, pause, favorites on reload, narrow and desktop layouts, language and theme. No real-device or mainland network verification.
- Published static release 28dff1f. All seven served assets matched dist. Direct #stack entry on Pages opened Modal Soul, and selecting Luv(sic) pt2 from Hexalogy returned to the radio and advanced to 4.3s. Source remains local.

## 2026-12-18 Opening, artists and navigation

- Dark by default with a saved light option. The opening shows a red tuner and a steady Feather invitation. Removed the CHILL toggle. Five artist dialogs now play tracks from the existing queue and open related records. Booklets support previous and next records and links to available profiles.
- Both typechecks, build and diff checks passed. Verified playback progress on all 11 previews, 5 profiles, 15 booklets, pause, replay, volume, seeking, navigation, language, keyboard use, theme and favorites persistence. Checked desktop and 320/390px browser layouts. After testing, fixed and retested picking a track through a profile when the radio had been collapsed. Real phones and mainland network access remain unverified.
- Published static release f30851d on gh-pages. All seven served files matched dist. Verified the Pages opening, Feather progress through the Nujabes dialog into Luv(sic) Hexalogy, then the pt2 preview back on the radio. Main source remains local.
