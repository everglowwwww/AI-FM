/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useEffectEvent, useRef, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { ArtistPanel } from './components/ArtistPanel';
import { IntroOverlay } from './components/IntroOverlay';
import { StackScreen } from './components/StackScreen';
import { OfficialListeningLink } from './components/OfficialListeningLink';
import { ListeningOptions } from './components/ListeningOptions';
import { FavoriteButton } from './components/FavoriteButton';
import { MusicGalleryItem } from './components/gallery/MusicGalleryItem';
import { ARTISTS, TRACKS } from './data/musicLibrary';
import { drawMatrixText, SEG } from './lib/dotMatrix';
import { useRadioPlayer } from './lib/useRadioPlayer';
import { useFavorites } from './lib/useFavorites';
import type { ArtistProfile } from './types/music';
import { formatTime } from './utils/time';

const sliderStyle = (ratio: number) => ({ '--fill': `${ratio * 100}%` } as CSSProperties);

// End caps keep both neighboring covers visible at the ends of the queue.
const sleeves = [TRACKS[TRACKS.length - 1], ...TRACKS, TRACKS[0]];

const themeKey = 'chill-fm.theme.v1';

function initialDarkMode() {
  try {
    return localStorage.getItem(themeKey) !== 'light';
  } catch {
    return true;
  }
}

export default function App() {
  const [hasLaunched, setHasLaunched] = useState(false);
  const [screenIndex, setScreenIndex] = useState<0 | 1>(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [view, setView] = useState<'queue' | 'favorites' | 'story'>('queue');
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [archiveTitle, setArchiveTitle] = useState<string>();
  const { favorites, toggle, sessionOnly } = useFavorites();
  const [isDarkMode, setIsDarkMode] = useState(initialDarkMode);
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    try {
      localStorage.setItem(themeKey, isDarkMode ? 'light' : 'dark');
    } catch {
      // The choice still applies for this visit when storage is unavailable.
    }
  };
  const [isMinimized, setIsMinimized] = useState(false);
  const [lang, setLang] = useState<'EN' | 'CN'>(() => navigator.language.startsWith('zh') ? 'CN' : 'EN');
  const [selectedArtist, setSelectedArtist] = useState<ArtistProfile | null>(null);
  
  const galleryRef = useRef<HTMLDivElement>(null);
  const queueRef = useRef<HTMLDivElement>(null);
  const receiverRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coverImageRef = useRef<HTMLImageElement | null>(null);
  const currentTrack = TRACKS[currentTrackIndex];
  const [songTitle, guests] = currentTrack.title.split(/\s*\(feat\. (.+)\)$/);
  const isFavorite = favorites.includes(currentTrack.neteaseSongId);
  const toggleCurrent = () => toggle(currentTrack.neteaseSongId);
  const player = useRadioPlayer(currentTrack);
  const { currentTime, currentDuration, volume, status } = player;
  const isPlaying = status === 'playing';
  const canPause = isPlaying || status === 'loading';
  const cn = lang === 'CN';
  const playbackLabel = {
    loading: cn ? '加载试听' : 'LOADING',
    playing: cn ? '试听 30s' : '30s PREVIEW',
    paused: cn ? '试听暂停' : 'PAUSED',
    ended: cn ? '试听结束' : 'END OF PREVIEW',
    failed: cn ? '重试试听' : 'RETRY',
  }[status];
  const selectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    player.play(TRACKS[index]);
  };
  const handleNext = () => selectTrack((currentTrackIndex + 1) % TRACKS.length);
  const handlePrev = () => selectTrack((currentTrackIndex + TRACKS.length - 1) % TRACKS.length);
  const togglePlayback = () => {
    if (canPause) player.pause();
    else player.play(currentTrack);
  };
  const previewFromArchive = (index: number) => {
    setIsMinimized(false);
    setView('queue');
    selectTrack(index);
  };

  useEffect(() => {
    const handleHashChange = () => setScreenIndex(window.location.hash === '#stack' ? 1 : 0);
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (hasLaunched) window.history.replaceState(null, '', screenIndex === 1 ? '#stack' : '#home');
  }, [screenIndex, hasLaunched]);

  useEffect(() => {
    document.documentElement.lang = cn ? 'zh-CN' : 'en';
  }, [cn]);

  useEffect(() => {
    if (!volumeOpen) return;
    const outside = (event: PointerEvent) => {
      if (!(event.target as Element).closest('.radio-volume')) setVolumeOpen(false);
    };
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVolumeOpen(false);
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', close);
    };
  }, [volumeOpen]);

  const goToStackScreen = (title?: string) => {
    setArchiveTitle(title);
    setScreenIndex(1);
    setSelectedArtist(null);
  };

  const openRecord = () => {
    if (currentTrack.archiveTitle) {
      goToStackScreen(currentTrack.archiveTitle);
    } else {
      setIsMinimized(false);
      setView('story');
      receiverRef.current?.scrollIntoView({ block: 'nearest' });
    }
  };

  const goToHomeScreen = () => {
    setArchiveTitle(undefined);
    setScreenIndex(0);
  };

  const handleLaunch = () => {
    setHasLaunched(true);
    player.play(currentTrack);
  };

  useEffect(() => {
    const queue = queueRef.current;
    const active = queue?.querySelector('[aria-current="true"]');
    if (!queue || !active) return;
    const revealTrack = () => {
      const row = active.getBoundingClientRect();
      const list = queue.getBoundingClientRect();
      if (row.top < list.top) queue.scrollTop += row.top - list.top;
      else if (row.bottom > list.bottom) queue.scrollTop += row.bottom - list.bottom;
    };
    const observer = new ResizeObserver(revealTrack);
    observer.observe(queue);
    return () => observer.disconnect();
  }, [currentTrackIndex, view, isMinimized, favorites]);

  // Only settle on one track after scrolling. Do not load every intermediate song.
  const selectFromScroll = useEffectEvent(selectTrack);
  useEffect(() => {
    const container = galleryRef.current;
    if (!container || !hasLaunched) return;
    const covers = Array.from(container.querySelectorAll('button'));
    const horizontal = () => covers[0].offsetLeft !== covers[1].offsetLeft;
    const position = (button: HTMLElement) => horizontal()
      ? button.offsetLeft + (button.offsetWidth - container.clientWidth) / 2
      : button.offsetTop + (button.offsetHeight - container.clientHeight) / 2;
    const centerCover = () => {
      const offset = position(covers[currentTrackIndex + 1]);
      container.scrollTo(horizontal() ? { left: offset, top: 0 } : { top: offset, left: 0 });
    };
    centerCover();
    const observer = new ResizeObserver(centerCover);
    observer.observe(container);
    let timer: number;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const scroll = horizontal() ? container.scrollLeft : container.scrollTop;
        const distance = (index: number) => Math.abs(position(covers[index]) - scroll);
        const nearest = covers.reduce((best, _, i) => distance(i) < distance(best) ? i : best, 0);
        const index = (nearest + TRACKS.length - 1) % TRACKS.length;
        if (index !== currentTrackIndex) selectFromScroll(index);
      }, 180);
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      container.removeEventListener('scroll', onScroll);
    };
  }, [hasLaunched, currentTrackIndex]);

  // Load Cover Image for Canvas (Fallback/Initial)
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    coverImageRef.current = null;
    img.onload = () => { coverImageRef.current = img; };
    img.src = currentTrack.cover;
    return () => { img.onload = null; };
  }, [currentTrack.cover]);

  // Clock & Visualizer Drawing Logic
  useEffect(() => {
    if (!hasLaunched) return;

    let animationFrameId: number;
    let waveOffset = 0;

    const draw = () => {
      const cv = canvasRef.current;
      if (!cv) return;
      const ctx = cv.getContext('2d');
      if (!ctx) return;

      const now = new Date();
      const h = now.getHours().toString().padStart(2, '0');
      const m = now.getMinutes().toString().padStart(2, '0');
      const timeStr = `${h}:${m}`;

      ctx.clearRect(0, 0, cv.width, cv.height);

      const PADDING = 15;
      const ART_SIZE = 70;
      
      // Draw Album Cover Thumbnail (Left Side)
      if (coverImageRef.current) {
        ctx.save();
        // Subtle Border for the art
        ctx.strokeStyle = '#D64550';
        ctx.lineWidth = 1;
        ctx.strokeRect(PADDING, (cv.height - ART_SIZE) / 2 - 5, ART_SIZE, ART_SIZE);
        
        // The Image itself
        ctx.globalAlpha = 0.95;
        ctx.filter = 'grayscale(100%) contrast(115%) brightness(1.3)';
        ctx.drawImage(coverImageRef.current, PADDING, (cv.height - ART_SIZE) / 2 - 5, ART_SIZE, ART_SIZE);
        
        // Scanline effect over art
        ctx.globalAlpha = 0.2;
        ctx.fillStyle = '#000';
        for (let i = 0; i < ART_SIZE; i += 2) {
          ctx.fillRect(PADDING, (cv.height - ART_SIZE) / 2 - 5 + i, ART_SIZE, 1);
        }
        ctx.restore();
      }

      const dotSize = 5; // Reduced from 6 for side layout
      const gap = 2;
      const RIGHT_CONTENT_X = PADDING + ART_SIZE + 22;

      // Draw Title "CHILL"
      const titleDotSize = 1.5;
      const titleGap = 1;
      drawMatrixText(ctx, "CHILL FM", RIGHT_CONTENT_X, 12, titleDotSize, titleGap, '#D64550');

      // Draw Time (Shifted Right)
      const timeOffY = 28; 
      let currentX = RIGHT_CONTENT_X;
      timeStr.split('').forEach((d) => {
        if (d === ':') {
          const cx = currentX + dotSize / 2;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(cx, timeOffY + dotSize + gap + dotSize / 2, dotSize / 2 - 1, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(cx, timeOffY + 3 * dotSize + 2 * gap + dotSize / 2, dotSize / 2 - 1, 0, Math.PI * 2);
          ctx.fill();
          currentX += dotSize + gap + 4;
          return;
        }
        
        const grid = SEG[d];
        if (!grid) return;

        for (let row = 0; row < 5; row++) {
          for (let col = 0; col < 3; col++) {
            ctx.fillStyle = grid[row][col] ? '#ffffff' : 'rgba(255, 255, 255, 0.05)';
            ctx.beginPath();
            if (ctx.roundRect) {
              ctx.roundRect(currentX + col * (dotSize + gap), timeOffY + row * (dotSize + gap), dotSize, dotSize, 1);
            } else {
              ctx.rect(currentX + col * (dotSize + gap), timeOffY + row * (dotSize + gap), dotSize, dotSize);
            }
            ctx.fill();
          }
        }
        currentX += 3 * (dotSize + gap) + 6;
      });

      // Draw Audio Wave (Right Bottom)
      if (isPlaying) {
        waveOffset += 0.03;
        const waveX = RIGHT_CONTENT_X;
        const waveY = timeOffY + (5 * (dotSize + gap)) + 12;
        const barWidth = 2;
        const barGap = 2;

        for (let i = 0; i < 35; i++) {
          const height = Math.abs(Math.sin(waveOffset + i * 0.2)) * 12 + 2;
          ctx.fillStyle = i % 2 === 0 ? '#D64550' : 'rgba(214, 69, 80, 0.3)';
          ctx.fillRect(waveX + i * (barWidth + barGap), waveY + (14 - height) / 2, barWidth, height);
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationFrameId);
  }, [hasLaunched, isDarkMode, isPlaying, lang]);

  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  return (
    <div
      className={`relative h-dvh w-full overflow-hidden ${isDarkMode ? 'bg-black' : 'bg-bg'}`}>
      <IntroOverlay dark={isDarkMode} hasLaunched={hasLaunched} lang={lang} onLaunch={handleLaunch} />
      <div
        className={`radio-layer absolute inset-0 z-10 overflow-y-auto no-scrollbar transition-opacity duration-500 ${screenIndex === 0 ? 'opacity-100' : 'opacity-0'}`}
        inert={!hasLaunched || screenIndex !== 0}
        aria-hidden={!hasLaunched || screenIndex !== 0}
      >
    <div className={`radio-scene ${isDarkMode ? 'night' : ''}`}>
      <div className="radio-layout">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={hasLaunched ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          ref={receiverRef} className="receiver-unit"
        >
        <div className="receiver">
          <div className="screen-container dial">
            <div className="screen-glow" />
            <canvas ref={canvasRef} width="300" height="96" aria-hidden />
            <div className="dial-settings">
              <button type="button" onClick={() => setLang(cn ? 'EN' : 'CN')}
                aria-label="EN CN" title="Switch Language / 切换语言">
                <span className={cn ? '' : 'lit'}>EN</span><span className={cn ? 'lit' : ''}>CN</span>
              </button>
              <button type="button" onClick={() => setIsMinimized(!isMinimized)}
                title={cn ? (isMinimized ? '展开电台' : '收起电台') : (isMinimized ? 'Expand radio' : 'Collapse radio')}
                aria-label={cn ? (isMinimized ? '展开电台' : '收起电台') : (isMinimized ? 'Expand radio' : 'Collapse radio')}>
                {isMinimized ? <ChevronDown size={17} /> : <ChevronUp size={17} />}
              </button>
            </div>
            <div className="dial-base">
              <button type="button" onClick={toggleTheme}
                aria-label={cn ? (isDarkMode ? '浅色模式' : '深色模式') : (isDarkMode ? 'Light mode' : 'Dark mode')}>
                {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
              </button>
              <span>{days[now.getDay()]} — {now.getDate()} {months[now.getMonth()]}</span>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {!isMinimized && (
              <motion.div key="radio-body-controls" className="overflow-hidden"
                initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32 }}>
                <div className="radio-controls">
                  <div className="current-song">
                    <div>
                      <h1>{songTitle}</h1>
                      <button type="button" onClick={() => setSelectedArtist(ARTISTS[currentTrack.artist])}>
                        {currentTrack.artist}{guests && ` feat. ${guests}`} <ArrowUpRight size={12} aria-hidden />
                      </button>
                    </div>
                    <FavoriteButton active={isFavorite} lang={lang} onToggle={toggleCurrent} />
                  </div>
                  <div className="transport">
                    <span className="preview-state" role="status">
                      <i className={isPlaying ? 'playing' : ''} />{playbackLabel}
                    </span>
                    <div className="transport-keys">
                      <button type="button" aria-label={cn ? '上一首' : 'Previous track'} onClick={handlePrev}>
                        <SkipBack size={16} fill="currentColor" />
                      </button>
                      <button type="button" className="play-key" onClick={togglePlayback}
                        aria-label={canPause ? (cn ? '暂停' : 'Pause track') : (cn ? '播放' : 'Play track')}>
                        {canPause ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
                      </button>
                      <button type="button" aria-label={cn ? '下一首' : 'Next track'} onClick={handleNext}>
                        <SkipForward size={16} fill="currentColor" />
                      </button>
                    </div>
                    <div className="radio-volume">
                      <button type="button" aria-label={cn ? '调节音量' : 'Adjust volume'}
                        aria-expanded={volumeOpen} onClick={() => setVolumeOpen(!volumeOpen)}>
                        {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                      </button>
                      {volumeOpen && (
                        <div className="volume-popover">
                          <input type="range" className="radio-slider" aria-label={cn ? '音量' : 'Volume'} min="0" max="1" step="0.01"
                            value={volume} onChange={event => player.adjustVolume(event.target.valueAsNumber)}
                            style={sliderStyle(volume)} />
                          <span>{Math.round(volume * 100)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="timeline">
                    <span>{formatTime(currentTime)}</span>
                    <input type="range" className="radio-slider" aria-label={cn ? '播放进度' : 'Seek'}
                      disabled={!currentDuration || status === 'failed'}
                      min="0" max={currentDuration} step="0.1" value={Math.min(currentTime, currentDuration)}
                      style={sliderStyle(currentDuration ? currentTime / currentDuration : 0)}
                      onChange={event => player.seek(event.target.valueAsNumber)} />
                    <span>{currentDuration ? formatTime(currentDuration) : '–:––'}</span>
                  </div>
                </div>
                <div className="library-switch">
                  <button aria-pressed={view === 'queue'} onClick={() => setView('queue')}>
                    {cn ? '播放列表' : 'Playlist'} <span>{TRACKS.length}</span>
                  </button>
                  <button aria-pressed={view === 'favorites'} onClick={() => setView('favorites')}>
                    {cn ? '我的收藏' : 'Favorites'} <span>{favorites.length}</span>
                  </button>
                  <button aria-pressed={view === 'story'} onClick={() => setView('story')}>
                    {cn ? '音乐故事' : 'Story'}
                  </button>
                </div>
                {sessionOnly && <p className="px-4 text-[11px]">{cn ? '收藏仅本次访问有效' : 'Favorites saved for this session only'}</p>}
                {view === 'story' ? (
                  <article key={currentTrack.neteaseSongId} className="radio-queue song-notes custom-scrollbar">
                    <h2>{currentTrack.album}</h2>
                    <p>{cn ? currentTrack.storyCn : currentTrack.story}</p>
                    <button type="button" onClick={() => setSelectedArtist(ARTISTS[currentTrack.artist])}>
                      {cn ? '认识' : 'About'} {currentTrack.artist} <ArrowUpRight size={14} />
                    </button>
                    <OfficialListeningLink track={currentTrack} lang={lang} onOpen={player.pause} />
                  </article>
                ) : (
                  <div ref={queueRef} key={view} className="radio-queue custom-scrollbar">
                    {view === 'favorites' && !favorites.length && (
                      <p className="empty-queue">{cn ? '点按歌曲旁的爱心，将歌曲收藏到这里。' : 'Tap the heart beside a song to save it here.'}</p>
                    )}
                    {TRACKS.map((track, i) => {
                      const saved = favorites.includes(track.neteaseSongId);
                      if (view === 'favorites' && !saved) return null;
                      return (
                        <div key={track.neteaseSongId} className={`queue-item ${i === currentTrackIndex ? 'selected' : ''}`}>
                          <button aria-current={i === currentTrackIndex} onClick={() => selectTrack(i)}>
                            {i === currentTrackIndex && isPlaying ? (
                              <span className="eq-meter" aria-hidden><i /><i /><i /><i /></span>
                            ) : <span>{String(i + 1).padStart(2, '0')}</span>}
                            <span className="queue-title"><strong>{track.title}</strong><small>{track.artist}</small></span>
                          </button>
                          <FavoriteButton active={saved} lang={lang} onToggle={() => toggle(track.neteaseSongId)} title={track.title} />
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        <button type="button" onClick={() => goToStackScreen(currentTrack.archiveTitle)} className="archive-entry">
          <span className="archive-sleeves" aria-hidden="true">
            {[TRACKS[0], TRACKS[7], TRACKS[1]].map(track => (
              <img key={track.neteaseSongId} src={track.cover} alt="" referrerPolicy="no-referrer" />
            ))}
          </span>
          <span className="text-[15px] font-semibold tracking-wide">{cn ? '进入 3D 唱片馆' : 'Explore 3D Albums'}</span>
          <ArrowRight size={20} className="ml-auto" aria-hidden />
        </button>
        </div>
        <ListeningOptions track={currentTrack} onOpen={player.pause} lang={lang} />
      </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={hasLaunched ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="record-wall"
        >
          <div ref={galleryRef} className="record-scroll no-scrollbar"
            role="group" aria-label={cn ? '浏览唱片' : 'Browse records'}>
            {sleeves.map((track, slot) => (
              <MusicGalleryItem key={slot} track={track} cn={cn} playing={isPlaying}
                active={slot === currentTrackIndex + 1}
                onClick={() => slot === currentTrackIndex + 1
                  ? openRecord()
                  : selectTrack((slot + TRACKS.length - 1) % TRACKS.length)} />
            ))}
          </div>
        </motion.div>
    </div> {/* --- End of Main Content Layout --- */}

      {selectedArtist && (
        <ArtistPanel artist={selectedArtist} cn={cn} status={status} index={currentTrackIndex} elapsed={currentTime}
          onTrack={i => {
            if (i === currentTrackIndex && canPause) player.pause();
            else previewFromArchive(i);
          }}
          onRecord={goToStackScreen} onClose={() => setSelectedArtist(null)} />
      )}
    </div>
    </div>
      <div
        className={`archive-layer fixed inset-0 z-30 transition-all duration-[450ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
          screenIndex === 1 ? 'pointer-events-auto opacity-100 translate-x-0' : 'pointer-events-none opacity-0 translate-x-full'
        }`}
        inert={!hasLaunched || screenIndex !== 1}
        aria-hidden={!hasLaunched || screenIndex !== 1}
      >
        {hasLaunched && (
          <StackScreen playingAlbum={isPlaying ? currentTrack.archiveTitle : undefined}
            onArtist={name => {
              goToHomeScreen();
              setSelectedArtist(ARTISTS[name]);
            }}
            album={archiveTitle} lang={lang} dark={isDarkMode} visible={screenIndex === 1}
            onTheme={toggleTheme} onLanguage={setLang} onBack={goToHomeScreen}
            onPreview={index => {
              previewFromArchive(index);
              goToHomeScreen();
            }} />
        )}
      </div>
    </div>
  );
}

