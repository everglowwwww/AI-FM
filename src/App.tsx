/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { ArtistPanel } from './components/ArtistPanel';
import { IntroOverlay } from './components/IntroOverlay';
import { StackScreen } from './components/StackScreen';
import { OfficialListeningLink } from './components/OfficialListeningLink';
import { ListeningOptions } from './components/ListeningOptions';
import { FavoriteButton } from './components/FavoriteButton';
import { MusicGalleryItem } from './components/gallery/MusicGalleryItem';
import { library, stations, type StationId } from './data/stations';
import { Tuner } from './components/Tuner';
import { drawMatrixText, SEG } from './lib/dotMatrix';
import { useRecordScroll } from './lib/useRecordScroll';
import { useRadioPlayer } from './lib/useRadioPlayer';
import { isStation } from './data/frequencies';
import { RECORDS } from './data/records';
import { trackKey, useFavorites } from './lib/useFavorites';
import type { ArtistProfile } from './types/music';
import { formatTime } from './utils/time';

const sliderStyle = (ratio: number) => ({ '--fill': `${ratio * 100}%` } as CSSProperties);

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
  const [station, setStation] = useState<StationId>(() => {
    const id = new URLSearchParams(location.search).get('station');
    return isStation(id) ? id : 'jazz';
  });
  const [lastTrack, setLastTrack] = useState<Record<StationId, number>>({ jazz: 0, city: 0, classical: 0, rnb: 0 });
  const lastRecord = useRef<Partial<Record<StationId, string>>>({});
  const { tracks, artists } = stations[station];
  const currentTrackIndex = lastTrack[station];
  const sleeves = [tracks[tracks.length - 1], ...tracks, tracks[0]];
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
  
  const queueRef = useRef<HTMLDivElement>(null);
  const receiverRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coverImageRef = useRef<HTMLImageElement | null>(null);
  const currentTrack = tracks[currentTrackIndex];
  const [songTitle, guests] = currentTrack.title.split(/\s*\(feat\. (.+)\)$/);
  const record = currentTrack.archiveTitle && RECORDS[currentTrack.archiveTitle];
  const isFavorite = favorites.includes(trackKey(currentTrack));
  const toggleCurrent = () => toggle(trackKey(currentTrack));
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
  const selectTrack = (index: number, target = station) => {
    if (target !== station) setStation(target);
    if (index !== lastTrack[target]) delete lastRecord.current[target];
    setLastTrack(prev => ({ ...prev, [target]: index }));
    player.play(stations[target].tracks[index], target !== station);
  };
  const tune = (target: StationId) => {
    if (target === station) return;
    setView('queue');
    setVolumeOpen(false);
    setStation(target);
    if (canPause) player.play(stations[target].tracks[lastTrack[target]], true);
    else player.clear();
  };
  const handleNext = () => selectTrack((currentTrackIndex + 1) % tracks.length);
  const handlePrev = () => selectTrack((currentTrackIndex + tracks.length - 1) % tracks.length);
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
    if (!hasLaunched) return;
    const url = new URL(location.href);
    if (station !== 'jazz') url.searchParams.set('station', station);
    else url.searchParams.delete('station');
    url.hash = screenIndex === 1 ? 'stack' : 'home';
    window.history.replaceState(null, '', url);
  }, [screenIndex, hasLaunched, station]);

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
  }, [currentTrackIndex, station, view, isMinimized, favorites]);

  const gallery = useRecordScroll(
    currentTrackIndex, tracks.length, station, hasLaunched && screenIndex === 0, selectTrack
  );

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
    const led = stations[station].led;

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
        ctx.strokeStyle = led;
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
      drawMatrixText(ctx, "CHILL FM", RIGHT_CONTENT_X, 12, titleDotSize, titleGap, led);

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
          ctx.fillStyle = i % 2 === 0 ? led : led + '55';
          ctx.fillRect(waveX + i * (barWidth + barGap), waveY + (14 - height) / 2, barWidth, height);
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationFrameId);
  }, [hasLaunched, isPlaying, station]);

  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  return (
    <div
      className={`relative h-dvh w-full overflow-hidden ${isDarkMode ? 'bg-black' : 'bg-bg'}`}>
      <IntroOverlay station={station} dark={isDarkMode} hasLaunched={hasLaunched} lang={lang} onLaunch={handleLaunch} />
      <div
        className={`radio-layer absolute inset-0 z-10 overflow-y-auto no-scrollbar transition-opacity duration-500 ${screenIndex === 0 ? 'opacity-100' : 'opacity-0'}`}
        inert={!hasLaunched || screenIndex !== 0}
        aria-hidden={!hasLaunched || screenIndex !== 0}
      >
    <div data-station={station} className={`radio-scene ${isDarkMode ? 'night' : ''}`}>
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
            <canvas key={station} ref={canvasRef} width="300" height="96" aria-hidden />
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
              <b aria-live="polite">FM {stations[station].frequency}</b>
            </div>
            <Tuner station={station} cn={cn} onTune={tune} />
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
                      <button type="button" onClick={() => setSelectedArtist(artists[currentTrack.artist])}>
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
                    <span>{formatTime(status === 'ended' ? Math.round(currentTime) : currentTime)}</span>
                    <input type="range" className="radio-slider" aria-label={cn ? '播放进度' : 'Seek'}
                      disabled={!currentDuration || status === 'failed'}
                      min="0" max={currentDuration} step="0.1" value={Math.min(currentTime, currentDuration)}
                      style={sliderStyle(currentDuration ? currentTime / currentDuration : 0)}
                      onChange={event => player.seek(event.target.valueAsNumber)} />
                    <span>{currentDuration ? formatTime(Math.round(currentDuration)) : '–:––'}</span>
                  </div>
                </div>
                <div className="library-switch">
                  <button aria-pressed={view === 'queue'} onClick={() => setView('queue')}>
                    {cn ? '播放列表' : 'Playlist'} <span>{tracks.length}</span>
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
                  <article key={trackKey(currentTrack)} className="radio-queue song-notes custom-scrollbar">
                    <h2>{currentTrack.album}</h2>
                    <p>{cn ? currentTrack.storyCn : currentTrack.story}</p>
                    {record && 'credit' in record && <p>{record.credit}</p>}
                    <button type="button" onClick={() => setSelectedArtist(artists[currentTrack.artist])}>
                      {cn ? '认识' : 'About'} {currentTrack.artist} <ArrowUpRight size={14} />
                    </button>
                    <OfficialListeningLink track={currentTrack} lang={lang} onOpen={player.pause} />
                  </article>
                ) : (
                  <div ref={queueRef} key={view + station} className="radio-queue custom-scrollbar">
                    {view === 'favorites' && !favorites.length && (
                      <p className="empty-queue">{cn ? '点按歌曲旁的爱心，将歌曲收藏到这里。' : 'Tap the heart beside a song to save it here.'}</p>
                    )}
                    {library.map(({ track, index: i, station: source }) => {
                      if (view === 'queue' && station !== source) return null;
                      const active = source === station && i === currentTrackIndex;
                      const saved = favorites.includes(trackKey(track));
                      if (view === 'favorites' && !saved) return null;
                      return (
                        <div key={trackKey(track)} className={`queue-item ${active ? 'selected' : ''}`}>
                          <button aria-current={active} onClick={() => selectTrack(i, source)}>
                            {active && isPlaying ? (
                              <span className="eq-meter" aria-hidden><i /><i /><i /><i /></span>
                            ) : <span>{String(i + 1).padStart(2, '0')}</span>}
                            <span className="queue-title"><strong>{track.title}</strong><small>{track.artist}{view === 'favorites' && ` · FM ${stations[source].frequency}`}</small></span>
                          </button>
                          <FavoriteButton active={saved} lang={lang} onToggle={() => toggle(trackKey(track))} title={track.title} />
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        <button type="button" onClick={() => goToStackScreen(lastRecord.current[station] ?? currentTrack.archiveTitle)} className="archive-entry">
          <span className="archive-sleeves" aria-hidden="true">
            {[tracks[0], tracks[Math.min(7, tracks.length - 1)], tracks[1]].map(track => (
              <img key={trackKey(track)} src={track.cover} alt="" referrerPolicy="no-referrer" />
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
          <div key={station} ref={gallery.ref} className="record-scroll no-scrollbar"
            role="group" aria-label={cn ? '浏览唱片' : 'Browse records'}>
            {sleeves.map((track, slot) => (
              <MusicGalleryItem key={slot} track={track} cn={cn} playing={isPlaying && slot === currentTrackIndex + 1}
                active={slot === gallery.centered}
                onClick={() => slot === currentTrackIndex + 1
                  ? openRecord()
                  : selectTrack((slot + tracks.length - 1) % tracks.length)} />
            ))}
          </div>
        </motion.div>
    </div> {/* --- End of Main Content Layout --- */}

      {selectedArtist && (
        <ArtistPanel tracks={tracks} artist={selectedArtist} cn={cn} status={status} index={currentTrackIndex} elapsed={currentTime}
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
          <StackScreen station={station} onPosition={title => { lastRecord.current[station] = title; }}
            playingAlbum={isPlaying ? currentTrack.archiveTitle : undefined}
            onArtist={name => {
              goToHomeScreen();
              setSelectedArtist(artists[name]);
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

