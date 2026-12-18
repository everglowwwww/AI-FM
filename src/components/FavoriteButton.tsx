import { Heart } from 'lucide-react';

type Props = {
  active: boolean;
  lang: 'CN' | 'EN';
  onToggle: () => void;
  title?: string;
  className?: string;
};

export function FavoriteButton({ active, lang, onToggle, title, className = '' }: Props) {
  const label = lang === 'CN'
    ? (active ? '取消收藏' : '收藏当前歌曲')
    : (active ? 'Remove from favorites' : 'Favorite track');
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      aria-label={title ? `${label} · ${title}` : label}
      title={label}
      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors hover:bg-accent/10 ${active ? 'text-accent' : ''} ${className}`}
    >
      <Heart size={15} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}
