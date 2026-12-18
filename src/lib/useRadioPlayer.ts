import { useEffect, useRef, useState } from 'react';
import type { Track } from '../types/music';

export type PlaybackStatus = 'loading' | 'playing' | 'paused' | 'ended' | 'failed';

export function useRadioPlayer(selectedTrack: Track) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<PlaybackStatus>('paused');
  const [currentTime, setCurrentTime] = useState(0);
  const [currentDuration, setCurrentDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  const fading = useRef<(() => void) | null>(null);
  const release = (node: HTMLAudioElement | null) => {
    if (!node) return;
    node.pause();
    node.removeAttribute('src');
    node.load();
  };
  const clear = () => {
    fading.current?.();
    const previous = audio.current;
    audio.current = null;
    release(previous);
    setStatus('paused');
    setCurrentTime(0);
    setCurrentDuration(0);
  };

  useEffect(() => () => {
    fading.current?.();
    const previous = audio.current;
    audio.current = null;
    release(previous);
  }, []);

  // Start in the click handler, including the first tap on mobile. Page navigation
  // never changes the audio node. A stale track cannot update the new track's UI.
  const play = (track: Track, tuning = false) => {
    fading.current?.();
    let node = audio.current;
    if (!node || node.src !== track.previewUrl || node.error || status === 'failed') {
      const previous = node;
      const clip = new Audio();
      audio.current = node = clip;
      // Start the new clip during the gesture, with a short handover between stations.
      if (tuning && previous && !previous.paused && previous.readyState >= 2) {
        const start = performance.now();
        const oldVolume = previous.volume;
        const finish = () => {
          window.clearInterval(timer);
          release(previous);
          clip.volume = volume;
          fading.current = null;
        };
        const timer = window.setInterval(() => {
          const mix = Math.min(1, (performance.now() - start) / 230);
          previous.volume = oldVolume * (1 - mix);
          clip.volume = volume * mix;
          if (mix === 1) finish();
        }, 16);
        fading.current = finish;
      } else release(previous);
      setCurrentTime(0);
      setCurrentDuration(0);
      clip.volume = fading.current ? 0 : volume;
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

  const pause = () => {
    fading.current?.();
    audio.current?.pause();
  };
  const seek = (seconds: number) => {
    if (!audio.current || !currentDuration) return;
    const time = Math.max(0, Math.min(seconds, currentDuration));
    audio.current.currentTime = time;
    setCurrentTime(time);
  };
  const adjustVolume = (value: number) => {
    fading.current?.();
    setVolume(value);
    if (audio.current) audio.current.volume = value;
  };

  return { status, currentTime, currentDuration, volume, play, clear, pause, seek, adjustVolume };
}
