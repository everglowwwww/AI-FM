import { useEffect, useEffectEvent, useRef } from 'react';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import { stations, type StationId } from '../data/stations';

type StackScreenProps = {
  station: StationId;
  onPosition: (title: string) => void;
  lang: 'EN' | 'CN';
  album?: string;
  playingAlbum?: string;
  onArtist: (name: string) => void;
  visible: boolean;
  dark: boolean;
  onTheme: () => void;
  onLanguage: (lang: 'EN' | 'CN') => void;
  onBack: () => void;
  onPreview: (index: number) => void;
};

export const StackScreen = ({ station, onPosition, lang, album, playingAlbum, onArtist, visible, dark, onTheme, onLanguage, onBack, onPreview }: StackScreenProps) => {
  const { tracks: queue, artists } = stations[station];
  const tracks = queue.map(({ archiveTitle, title }, index) => ({ album: archiveTitle, title, index }))
    .filter(track => track.album);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const cn = lang === 'CN';
  const themeLabel = dark ? (cn ? '浅色模式' : 'Light mode') : (cn ? '深色模式' : 'Dark mode');

  const syncStack = () => {
    const frame = iframeRef.current;
    frame?.contentWindow?.postMessage({ type: 'STACK_SYNC', station, dark, lang, visible, album, playingAlbum, tracks, artists: Object.keys(artists) }, location.origin);
  };
  useEffect(syncStack, [station, dark, lang, album, playingAlbum, visible]);
  useEffect(() => {
    if (visible) iframeRef.current?.focus({ preventScroll: true });
  }, [visible]);

  const receive = useEffectEvent((event: MessageEvent) => {
    if (event.source !== iframeRef.current?.contentWindow || event.origin !== location.origin) return;
    const message = event.data;
    if (message?.type === 'STACK_READY') syncStack();
    if (!visible) return;
    if (message?.type === 'STACK_POSITION' && typeof message.title === 'string') onPosition(message.title);
    if (message?.type === 'STACK_ARTIST' && Object.hasOwn(artists, message.artist)) onArtist(message.artist);
    if (message?.type === 'STACK_LANG') onLanguage(cn ? 'EN' : 'CN');
    if (message?.type === 'STACK_PREVIEW' && tracks.some(t => t.index === message.index)) onPreview(message.index);
  });
  useEffect(() => {
    const handler = (event: MessageEvent) => receive(event);
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  return (
    <div className={`relative h-dvh w-full ${dark ? 'bg-[#1b1919] text-[#faf5ef]' : 'bg-[#ece9df] text-[#24211e]'}`}>
      <iframe
        ref={iframeRef}
        src="./3d-album-stack/index.html"
        title="3D Album Stack"
        className="block h-full w-full border-0"
        onLoad={syncStack}
      />
      <nav className="archive-nav" aria-label={cn ? '唱片馆' : 'Record archive'}>
        <button type="button" onClick={onBack} aria-label={cn ? '返回电台' : 'Back to Chill FM'}>
          <ArrowLeft size={16} aria-hidden />
          {cn ? '返回电台' : <><span className="full-back">Back to Chill FM</span><span className="short-back">Radio</span></>}
        </button>
        <button type="button" aria-label={themeLabel} onClick={onTheme}>
          {dark ? <Sun size={15} aria-hidden /> : <Moon size={15} aria-hidden />}
          <span>{themeLabel}</span>
        </button>
      </nav>
    </div>
  );
};
