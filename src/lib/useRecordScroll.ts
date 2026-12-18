import { useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { snapRecord } from './recordSnap';

// Slots 0 and count + 1 are copies of the last and first records for wrapping.
export function useRecordScroll(index: number, count: number, station: string, enabled: boolean, onSelect: (index: number) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const [centered, setCentered] = useState(index + 1);
  const select = useEffectEvent(onSelect);

  useLayoutEffect(() => {
    const rail = ref.current;
    if (!rail || !enabled) return;
    const slots = Array.from(rail.querySelectorAll('button'));
    let timer: number;
    let touching = false;
    let horizontal: boolean;
    let pitch: number;
    let origin: number;
    const scroll = () => horizontal ? rail.scrollLeft : rail.scrollTop;
    const align = (slot: number) => {
      const pos = origin + slot * pitch;
      rail.scrollTo({ left: horizontal ? pos : 0, top: horizontal ? 0 : pos, behavior: 'instant' });
    };
    const reset = () => {
      window.clearTimeout(timer);
      horizontal = slots[0].offsetLeft !== slots[1].offsetLeft;
      const rect = slots[0].getBoundingClientRect();
      pitch = horizontal ? rect.width : rect.height;
      origin = horizontal
        ? slots[0].offsetLeft + (pitch - rail.clientWidth) / 2
        : slots[0].offsetTop + (pitch - rail.clientHeight) / 2;
      setCentered(index + 1);
      align(index + 1);
    };

    const nearest = () => {
      const position = (scroll() - origin) / pitch;
      const target = horizontal ? Math.round(position) : snapRecord(position, index + 1);
      return Math.max(0, Math.min(count + 1, target));
    };
    const settle = () => {
      window.clearTimeout(timer);
      if (touching || !pitch || horizontal !== (slots[0].offsetLeft !== slots[1].offsetLeft)) return;
      const slot = nearest();
      const remainder = origin + slot * pitch - scroll();
      if (Math.abs(remainder) > 1) {
        // Align immediately. Ease only the visible correction, so there is no
        // second scroll animation that can override the user's next gesture.
        align(slot);
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const translate = horizontal ? 'translateX' : 'translateY';
          for (const el of slots) {
            el.animate([{ transform: `${translate}(${remainder}px)` }, { transform: 'none' }], { duration: 155, easing: 'ease-out' });
          }
        }
      }
      const next = (slot + count - 1) % count;
      if (next !== index) select(next);
      else if (slot !== index + 1) reset();
    };
    const onScroll = () => {
      if (!pitch) return;
      setCentered(nearest());
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, horizontal ? 100 : 70);
    };
    const touch = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      if (!touching) onScroll();
    };
    const onEnd = () => {
      // Native horizontal snapping has finished. Vertical wheels can emit
      // multiple scrollend events per gesture, so keep their brief debounce.
      if (horizontal) settle();
    };
    reset();
    const observer = new ResizeObserver(reset);
    observer.observe(rail);
    rail.addEventListener('scroll', onScroll, { passive: true });
    rail.addEventListener('scrollend', onEnd);
    rail.addEventListener('touchstart', touch, { passive: true });
    rail.addEventListener('touchend', touch, { passive: true });
    rail.addEventListener('touchcancel', touch, { passive: true });
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      rail.removeEventListener('scroll', onScroll);
      rail.removeEventListener('scrollend', onEnd);
      rail.removeEventListener('touchstart', touch);
      rail.removeEventListener('touchend', touch);
      rail.removeEventListener('touchcancel', touch);
    };
  }, [enabled, index, count, station]);

  return { ref, centered };
}
