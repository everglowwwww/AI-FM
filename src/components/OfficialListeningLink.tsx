import { ExternalLink } from 'lucide-react';
import type { Track } from '../types/music';

type OfficialListeningLinkProps = {
  track: Track;
  lang: 'EN' | 'CN';
  onOpen: () => void;
  className?: string;
};

export const OfficialListeningLink = ({ track, lang, onOpen, className = '' }: OfficialListeningLinkProps) => !track.neteaseSongId ? null : (
  <a
    href={`https://music.163.com/song?id=${track.neteaseSongId}`}
    target="_blank"
    rel="noopener noreferrer"
    onClick={onOpen}
    aria-label={lang === 'CN' ? `在网易云音乐收听 ${track.title}（新窗口）` : `Listen to ${track.title} on NetEase Music (new tab)`}
    title={lang === 'CN' ? '在网易云打开；可播放版本及账号权限由平台决定' : 'Opens NetEase Music; available editions and account access depend on the platform'}
    className={`inline-flex items-center justify-center gap-1.5 rounded-md font-mono text-[9px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
  >
    {lang === 'CN' ? '网易云收听' : 'NETEASE MUSIC'}
    {track.neteaseVersion && ` · ${track.neteaseVersion}`}
    <ExternalLink size={10} aria-hidden="true" />
  </a>
);
