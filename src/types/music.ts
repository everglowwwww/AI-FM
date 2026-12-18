import type { RecordTitle } from '../data/records';

export interface Track {
  title: string;
  artist: string;
  duration: number;
  story: string;
  storyCn: string;
  album: string;
  archiveTitle?: RecordTitle;
  cover: string;
  previewUrl: string;
  neteaseSongId: number;
  storeUrl: string;
}

export interface ArtistProfile {
  name: string;
  bio: string;
  bioCn: string;
  records: RecordTitle[];
}
