import type { Track } from '../types/music';

type Props = {
  track: Track;
  onOpen: () => void;
  lang: 'EN' | 'CN';
};

export function ListeningOptions({ track, onOpen, lang }: Props) {
  return (
    <div className="radio-sources">
      <a href={track.storeUrl} target="_blank" rel="noopener noreferrer" onClick={onOpen}
        aria-label={lang === 'CN' ? `在 iTunes 查看 ${track.title}` : `Get ${track.title} on iTunes`}>
        <img src="./itunes-store.svg" className="h-[30px] w-auto" alt="Get it on iTunes" />
      </a>
      <span>provided courtesy of iTunes</span>
    </div>
  );
}
