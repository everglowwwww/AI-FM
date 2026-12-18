// Shared with the iframe without importing the radio's playlists.
export const presets = {
  jazz: { name: 'Jazz Hip-Hop', cn: 'Jazz Hip-Hop', frequency: 88.5, led: '#D64550' },
  city: { name: 'City Pop', cn: 'City Pop', frequency: 92.7, led: '#ff72ac' },
  classical: { name: 'Classical', cn: '古典乐', frequency: 96.9, led: '#edb669' },
  rnb: { name: 'Mandarin R&B', cn: '华语 R&B', frequency: 101.1, led: '#62cbbb' },
};
export type StationId = keyof typeof presets;
export function isStation(value: unknown): value is StationId {
  return typeof value === 'string' && Object.hasOwn(presets, value);
}
