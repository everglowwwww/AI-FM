import { useEffect, useRef, useState } from 'react';
import type { Track } from '../types/music';

export type PlaybackStatus = 'loading' | 'playing' | 'paused' | 'ended' | 'failed';

export function useRadioPlayer(selectedTrack: Track) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<PlaybackStatus>('paused');
  const [currentTime, setCurrentTime] = useState(0);
  const [currentDuration, setCurrentDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => () => {
    const previous = audio.current;
    audio.current = null;
    previous?.pause();
  }, []);

  // Start in the click handler, including the first tap on mobile. Page navigation
  // never changes the audio node. A stale track cannot update the new track's UI.
  const play = (track: Track) => {
    let node = audio.current;
    if (!node || node.src !== track.previewUrl || node.error || status === 'failed') {
      const previous = node;
      const clip = new Audio();
      audio.current = node = clip;
      previous?.pause();
      previous?.removeAttribute('src');
      previous?.load();
      setCurrentTime(0);
      setCurrentDuration(0);
      clip.volume = volume;
      const listen = (type: string, handler: () => void) => {
        clip.addEventListener(type, () => {
          if (audio.current === clip) handler();
        });
      };
      listen('durationchange', () => {
        if (Number.isFinite(clip.duration)) setCurrentDuration(clip.duration);
      });
      listen('timeupdate', () => setCurrentTime(clip.currentTime));
      listen('playing', () => { if (!clip.paused) setStatus('playing'); });
      listen('waiting', () => { if (!clip.paused) setStatus('loading'); });
      listen('pause', () => {
        if (!clip.ended && !clip.error && clip.paused) setStatus('paused');
      });
      // These are individual song previews. Leave the selected song and its store link in view.
      listen('ended', () => setStatus('ended'));
      listen('error', () => setStatus('failed'));
      clip.src = track.previewUrl;
    }
    // Clicking the current cover again won't dispatch a second playing event.
    if (!node.paused && !node.ended) return;
    if (node.ended) node.currentTime = 0;
    setStatus('loading');
    node.play().catch((error: DOMException) => {
      if (audio.current !== node || error.name === 'AbortError') return;
      setStatus(error.name === 'NotAllowedError' ? 'paused' : 'failed');
    });
  };

  useEffect(() => {
    if (status !== 'loading') return;
    const node = audio.current;
    const timer = window.setTimeout(() => {
      if (!node || node !== audio.current) return;
      audio.current = null;
      node.pause();
      setStatus('failed');
    }, 15000);
    return () => window.clearTimeout(timer);
  }, [status, selectedTrack]);

  const pause = () => audio.current?.pause();
  const seek = (seconds: number) => {
    if (!audio.current || !currentDuration) return;
    const time = Math.max(0, Math.min(seconds, currentDuration));
    audio.current.currentTime = time;
    setCurrentTime(time);
  };
  const adjustVolume = (value: number) => {
    setVolume(value);
    if (audio.current) audio.current.volume = value;
  };

  return { status, currentTime, currentDuration, volume, play, pause, seek, adjustVolume };
}
