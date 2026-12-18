# Decisions

## 2026-12-18 Radio layout

Keep the dot-matrix display and red buttons on a warm ivory background. Center the receiver and sleeve together on desktop. Move the sleeve above the receiver on narrow screens. Share a fixed space for the playlist, favorites and bilingual notes so opening a story keeps the controls in place. Use explicit album matches for cover navigation and keep the full archive available in the footer.

## 2026-12-16: Preserve Tracks with Official Listening Links

Decision: Keep all 11 original tracks and the working YouTube playback path, and add static, per-track NetEase official song-page links in the radio and stack mini player. The user chose preserving original songs and accepted official-platform navigation when tracks cannot be embedded.

Reason: Catalog candidates exist for all tracks, but exact recordings and full-track external playback have not been verified. The browser site-safety gate prevented NetEase page verification, and QQ Music's official OpenAPI overview currently excludes individual developer onboarding. An unverified stream URL would not establish reliable mainland playback.

Impact: Opening the official page pauses in-app playback. The UI distinguishes YouTube in-app playback from official-platform navigation; no domestic in-app playback is claimed. Catalog evidence is stored under `docs/research/`. A player error now preserves the current track and presents the fallback rather than skipping through the entire queue.

Validation: Main and stack typechecks and the complete build pass. Browser verification covered initial playback, pause/resume, track/link synchronization, Chinese labels, AI modal open/close, stack layout, and playback continuity across screens. Official-platform playback remains unverified.

## 2026-04-26: Incremental App.tsx Refactor

Decision: Extract stable data, types, utility helpers, YouTube loader, gallery card, intro overlay, and stack iframe screen into focused modules while leaving the playback state machine in `App.tsx`.

Reason: `App.tsx` had grown beyond 1500 lines. The safest first pass is to move low-coupling code without changing user-facing behavior.

Impact: Future changes to catalog data, gallery cards, intro UI, and stack screen routing can be made in smaller files. Playback behavior remains centralized for now.

## 2026-04-26: npm Workspace Dependency Layout

Decision: Convert `3d-album-stack` into an npm workspace managed by the Chill FM root package.

Reason: Both projects are Vite/React apps with repeated dependencies and duplicated lockfiles. Workspaces allow dependency hoisting and one root lockfile while preserving the iframe-based runtime boundary.

Impact: Dependency installation should be run from the repository root. Build scripts now call `npm --workspace 3d-album-stack run build`; `3d-album-stack/package-lock.json` is intentionally removed.

## 2026-04-26: Layered Screen Routing

Decision: Replace the previous `200vw` horizontal stage with independent Home and Stack screen layers.

Reason: The shared horizontal layout allowed Home's minimum height and background to affect the Stack page, causing visual bleed and iframe positioning issues. A fixed Stack overlay preserves page independence while keeping the playback host mounted.

Impact: `screenIndex` now controls opacity, transform, pointer events, and z-index instead of translating a shared two-screen flex track. Music playback remains uninterrupted because the player host stays mounted in the App tree.

## 2026-04-26: Stack Theme Messaging

Decision: Add Stack page light/dark mode through parent-to-iframe `postMessage` instead of direct DOM access or iframe reloads.

Reason: The 3D album stack remains iframe-isolated, so theme state should cross the boundary through an explicit message contract. This preserves stack scroll position, card preview/full state, and interaction continuity.

Impact: `StackScreen` owns the light/dark toggle and sends `{ type: "STACK_THEME", theme }`; `3d-album-stack` listens for that message and applies `data-theme` to its root wrapper.

## 2026-04-30: Server-Side Groq Boundary

Decision: Move Groq/Llama assistant calls from the Vite frontend bundle to the Vercel serverless API route `/api/ask-artist`.

Reason: The previous Vite `define` configuration injected `GROQ_API_KEY` into browser JavaScript at build time. That is acceptable only for quick demos, not for a public production deployment.

Impact: `src/services/groqService.ts` now sends artist questions to the local API route. `api/ask-artist.js` uses Vercel's Web Standard function signature, reads `GROQ_API_KEY` server-side, builds the archivist prompt, calls Groq, and returns only the assistant answer to the browser.

Follow-up hardening: Remove unused frontend AI-key injection from the `3d-album-stack` Vite config as well, so future environment variables are not accidentally bundled into the iframe app.

## 2026-12-18 Static portfolio demo

The user chose a static showcase on GitHub Pages, preserving the original playlist. This supersedes the Groq integration and hidden playback assumptions in earlier notes. Remove the assistant UI, client, serverless route and key template. Keep the shared visible player outside both screens. Use the official Apple Music preview widget when selected or when YouTube cannot play, and keep explicit NetEase links. Store favorites locally. Publish built assets only from gh-pages.

## Radio layout correction

Removed the standalone source panel following screenshot feedback. Keep the native player in the active album position on wide screens and share it across views. The radio and archive offer inline listening options. Unsupported previews and stopped playback restore the cover without a placeholder.

## 2026-12-18 Audio-only artist previews

The user wants album art visible throughout playback and no video window on either screen. This supersedes the earlier video placements. Remove YouTube and the Apple widget. Play individual iTunes previews through native audio with a corresponding store link and attribution. Each clip stops at the end. Keep all 11 tracks and the external NetEase links.

## 2026-12-18 Center the record archive

Remove the archive mini player and the space reserved for it. The full viewport belongs to the album stack. Keep controls, store links and favorites on the radio. The radio remains mounted so navigating preserves playback and pause state. Give the archive a dedicated red entry at the base of the radio, including its minimized state.

## 2026-12-18 Vinyl archive

Keep the continuous circular 3D stack and show seven sleeves at rest. Select the center record by snapping after scroll or drag, then open its booklet in one click. The radio keeps its audio element during reading. Eight songs link back from three booklets. The iTunes badge and credit sit below the receiver, and the NetEase link is in the song story.

Pin cover and store URLs by album to prevent search rankings from swapping albums or editions. The Uyama Hiroto entry now uses the title and year of the album described in its notes, [A Son of the Sun](https://music.apple.com/us/album/a-son-of-the-sun/1367831450). The displayed years for [Luv(sic) Hexalogy](https://music.apple.com/us/album/luv-sic-hexalogy/1361503700) and [Hundred Eight Stars](https://music.apple.com/us/album/hundred-eight-stars/354643804) follow the album listings.

## 2026-12-18 Radio and artist navigation

Open in dark mode by default and remember explicit light or dark choices. Keep the illuminated receiver and remove the CHILL toggle. The five artist profiles use the radio queue for playable tracks. Related records show their actual credits, including collaborations. Browsing preserves audio state. Choosing a song from an archive expands the radio controls. Booklets can be read in sequence and link back to available artist profiles.
