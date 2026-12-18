# Architecture

Chill FM is a Vite + React single page app with a second isolated 3D album screen served from the `3d-album-stack` npm workspace.

## Main App Flow

- `src/main.tsx` mounts React.
- The app defaults to dark and stores explicit theme choices in `chill-fm.theme.v1`. The intro, radio, artist dialog and archive share this state.
- The radio and the 3D workspace import the same record metadata from `src/data/records.ts`. ArtistPanel derives playable rows from TRACKS and passes selections back to the radio. STACK_SYNC includes available artist names and the currently playing album. STACK_ARTIST opens the matching profile after the parent checks the artist name.
- `src/App.tsx` owns the main runtime state: track selection, theme, language, layered routing, gallery and artist panels.
- `src/components/OfficialListeningLink.tsx` renders the current track's official NetEase song-page link from its static `neteaseSongId`; it appears in the track story. Opening the link pauses in-app playback. It is navigation, not an embedded player or audio-stream resolver.
- `3d-album-stack` is built as an npm workspace and copied into the main static output by `scripts/build-with-stack.mjs`.
- The root `package.json` owns dependency installation and the single root `package-lock.json`.

## Module Boundaries

- `src/types/` stores shared TypeScript shapes.
- `src/data/` stores local curated music and artist catalog data.
- `src/lib/` stores browser/API helpers that are not React components.
- `src/utils/` stores small pure helpers.
- `src/components/` stores reusable UI islands extracted from `App.tsx`.

## Static demo

- The app and 3D workspace use relative Vite bases and hash navigation. The Pages build is served at /AI-FM/ from gh-pages. There is no server API.
- useRadioPlayer owns one active HTMLAudioElement for the selected artist preview. User interaction starts a clip. Switching songs releases the previous element and ignores its delayed events. The real media duration drives the slider. Loading or buffering times out after 15 seconds. Each preview stops at the end.
- ListeningOptions places the iTunes badge and credit below the radio. Both the store and story links pause the clip before opening a new tab. No video player is loaded.
- useFavorites persists the current catalog IDs in localStorage and listens to storage events. Favorite controls and list filtering stay on the radio.

## Integration Rules

- Keep audio state in App across view changes. The gallery always renders artwork.
- NetEase song IDs come from a dated catalog-only audit. No NetEase API is called at runtime, and no platform audio is proxied or cached. Exact editions and mainland playback are not yet verified.
- Keep the 3D album stack in an iframe to preserve its own interaction model.
- Home and Stack are independent layered screens, not a shared horizontal `200vw` layout. Home may stay mounted for playback continuity, while Stack appears as a fixed overlay.
- The full-width archive has no separate player. The radio footer opens it even if the radio is minimized. After STACK_READY, StackScreen sends theme, language, visibility, optional album and linked track indices to the same-origin iframe via STACK_SYNC. The stack uses fixed artwork URLs. STACK_LANG switches both views and STACK_PREVIEW returns to the radio for an explicitly linked track. Both sides check origin and source.
- Use npm workspaces for dependency sharing; do not add a separate `3d-album-stack/package-lock.json`.
- Prefer small extractions from `App.tsx` over large state-management rewrites until the player logic is isolated intentionally.
