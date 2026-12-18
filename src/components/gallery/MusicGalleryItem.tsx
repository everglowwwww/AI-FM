import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Track } from '../../types/music';

type Props = {
  track: Track;
  active: boolean;
  playing: boolean;
  cn: boolean;
  onClick: () => void;
};

export function MusicGalleryItem({ track, active, playing, cn, onClick }: Props) {
  const [imageFailed, setImageFailed] = useState(false);
  const action = track.archiveTitle
    ? (cn ? '查看专辑' : 'Open album')
    : (cn ? '阅读音乐故事' : 'Read track story');
  const label = active ? action : (cn ? '试听' : 'Preview');

  return (
    <button
      type="button"
      aria-label={`${label} · ${active && track.archiveTitle ? track.album : track.title}`}
      aria-current={active}
      title={active ? action : track.title}
      className="record-slot"
      onClick={onClick}
    >
      <span className="record-package">
        <span className="record-art">
          <span className="vinyl" aria-hidden="true">
            <span style={{ animationPlayState: playing && active ? 'running' : 'paused' }} />
          </span>
          <span className="sleeve">
            {imageFailed ? track.album : (
              <img src={track.cover} alt={track.album} referrerPolicy="no-referrer"
                draggable={false} onError={() => setImageFailed(true)} />
            )}
          </span>
        </span>
        <span className="record-caption">
          <strong>{track.album} <ArrowUpRight size={14} aria-hidden /></strong>
          <span>{track.artist}</span>
        </span>
      </span>
    </button>
  );
}
