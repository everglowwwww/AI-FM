import { ARTISTS, TRACKS } from './musicLibrary.ts';
import { CITY_ARTISTS, CITY_TRACKS } from './cityPop.ts';
import { CLASSICAL_ARTISTS, CLASSICAL_TRACKS, RNB_ARTISTS, RNB_TRACKS } from './selections.ts';
import { presets, type StationId } from './frequencies.ts';
export type { StationId };

export const stations = {
  jazz: { ...presets.jazz, tracks: TRACKS, artists: ARTISTS },
  city: { ...presets.city, tracks: CITY_TRACKS, artists: CITY_ARTISTS },
  classical: { ...presets.classical, tracks: CLASSICAL_TRACKS, artists: CLASSICAL_ARTISTS },
  rnb: { ...presets.rnb, tracks: RNB_TRACKS, artists: RNB_ARTISTS },
};
export const stationIds = Object.keys(stations) as StationId[];
export const library = stationIds.flatMap(station =>
  stations[station].tracks.map((track, index) => ({ station, track, index }))
);
