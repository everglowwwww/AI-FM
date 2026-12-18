import { useEffect, useRef } from 'react';
import { ArrowUpRight, Pause, Play, X } from 'lucide-react';
import type { Track } from '../types/music';
import { RECORDS, type RecordTitle } from '../data/records';
import type { ArtistProfile } from '../types/music';
import type { PlaybackStatus } from '../lib/useRadioPlayer';
import { formatTime } from '../utils/time';

type Props = {
  artist: ArtistProfile;
  tracks: Track[];
  cn: boolean;
  index: number;
  status: PlaybackStatus;
  elapsed: number;
  onTrack: (index: number) => void;
  onRecord: (title: RecordTitle) => void;
  onClose: () => void;
};

export function ArtistPanel({ artist, tracks, cn, index, status, elapsed, onTrack, onRecord, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const songs = tracks.map((track, i) => ({ track, i })).filter(({ track }) => track.artist === artist.name);
  const primary = songs.find(song => song.i === index) ?? songs[0];
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  return (
    <dialog ref={dialog} className="artist-panel" aria-labelledby="artist-name"
      onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="artist-scroll custom-scrollbar">
        <header>
          <span>{cn ? '音乐人档案' : 'Artist archive'}</span>
          <button aria-label={cn ? '关闭音乐人档案' : 'Close artist archive'} onClick={onClose}><X size={18} /></button>
        </header>
        <div className="artist-identity">
          <div className="artist-art" aria-hidden>
            <img src={primary.track.cover} alt="" referrerPolicy="no-referrer" />
          </div>
          <div><h2 id="artist-name">{artist.name}</h2>
            {artist.alias && <small>{artist.alias}</small>}
          </div>
        </div>
        <p>{cn ? artist.bioCn : artist.bio}</p>
        <section>
          <h3>{cn ? '收录曲目' : 'On the radio'} <small>{String(songs.length).padStart(2, '0')}</small></h3>
          {songs.map(({ track, i }) => {
            const current = i === index;
            const active = current && (status === 'playing' || status === 'loading');
            const action = active ? (cn ? '暂停' : 'Pause') : (cn ? '试听' : 'Preview');
            const state = current && status === 'failed' ? (cn ? '重试' : 'Retry')
              : current && status === 'loading' ? (cn ? '加载中' : 'Loading')
              : current && status === 'ended' ? (cn ? '重播' : 'Replay')
              : current ? formatTime(elapsed) + ' / 0:30' : '0:30';
            return (
              <button className="artist-song" key={i} aria-label={action + ' · ' + track.title}
                aria-current={current} onClick={() => onTrack(i)}>
                <span>{active ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}</span>
                {track.title}
                <small>{state}</small>
              </button>
            );
          })}
        </section>
        <section>
          <h3>{cn ? '相关唱片' : 'Related records'} <small>{String(artist.records.length).padStart(2, '0')}</small></h3>
          <div className="artist-records">
            {artist.records.map(title => (
              <button key={title} onClick={() => onRecord(title)}
                aria-label={(cn ? '在唱片馆查看' : 'Open in archive') + ' · ' + title}>
                <img src={RECORDS[title].cover} alt="" referrerPolicy="no-referrer" />
                <span>{title}<small>{RECORDS[title].artist} · {RECORDS[title].year}</small></span>
                <ArrowUpRight size={16} aria-hidden />
              </button>
            ))}
          </div>
        </section>
      </div>
    </dialog>
  );
}
