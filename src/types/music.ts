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
  neteaseSongId?: number;
  neteaseVersion?: string;
  storeUrl: string;
}

export interface ArtistProfile {
  name: string;
  alias?: string;
  bio: string;
  bioCn: string;
  records: RecordTitle[];
}
