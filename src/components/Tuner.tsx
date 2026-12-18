import { useRef, useState, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { stationIds, stations, type StationId } from '../data/stations';

// Each preset sits in the middle of one equal-width interval.
const halfStep = (stations[stationIds[1]].frequency - stations[stationIds[0]].frequency) / 2;
const min = stations[stationIds[0]].frequency - halfStep;
const max = stations[stationIds.at(-1)!].frequency + halfStep;
const percent = (mhz: number) => (mhz - min) * 100 / (max - min);

type Props = { station: StationId; cn: boolean; onTune: (station: StationId) => void };

export function Tuner({ station, cn, onTune }: Props) {
  const [drag, setDrag] = useState<number | null>(null);
  const start = useRef(0);
  const current = stations[station];
  const frequency = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return Math.min(max, Math.max(min, min + (max - min) * (e.clientX - rect.left) / rect.width));
  };
  const step = (dir: number) => {
    const n = stationIds.length;
    onTune(stationIds[(stationIds.indexOf(station) + dir + n) % n]);
  };
  return (
    <div className="tuner" role="group" aria-label={cn ? '调频换台' : 'FM tuner'}>
      <button aria-label={cn ? '上一个频道' : 'Previous station'} onClick={() => step(-1)}><ChevronLeft size={17} /></button>
      <div className="fm-band">
        <div className="presets">
          {stationIds.map(id => (
            <button key={id} aria-pressed={station === id} onClick={() => onTune(id)}>
              <b>{stations[id].frequency}</b> {cn ? stations[id].cn : stations[id].name}
            </button>
          ))}
        </div>
        <div className="fm-scale" role="slider" tabIndex={0} aria-label={cn ? '调频' : 'Frequency'}
          aria-valuemin={min} aria-valuemax={max} aria-valuenow={Number((drag ?? current.frequency).toFixed(1))}
          aria-valuetext={drag === null ? `${current.frequency} MHz · ${cn ? current.cn : current.name}` : `${drag.toFixed(1)} MHz`}
          onKeyDown={e => {
            if (['ArrowRight', 'ArrowUp'].includes(e.key)) step(1);
            else if (['ArrowLeft', 'ArrowDown'].includes(e.key)) step(-1);
            else if (e.key === 'Home') onTune(stationIds[0]);
            else if (e.key === 'End') onTune(stationIds[stationIds.length - 1]);
            else return;
            e.preventDefault();
          }}
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            start.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
            setDrag(frequency(e));
          }}
          onPointerMove={e => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) setDrag(frequency(e));
          }}
          onPointerCancel={() => setDrag(null)}
          onLostPointerCapture={() => setDrag(null)}
          onPointerUp={e => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            setDrag(null);
            const mhz = frequency(e);
            const swipe = e.clientX - start.current;
            const nearest = stationIds.reduce((a,b) =>
              Math.abs(stations[a].frequency - mhz) < Math.abs(stations[b].frequency - mhz) ? a : b);
            if (nearest === station && Math.abs(swipe) > 32) {
              const next = stationIds[stationIds.indexOf(station) + Math.sign(swipe)];
              if (next) onTune(next);
            } else onTune(nearest);
          }}>
          <i style={{ left: percent(drag ?? current.frequency) + '%', transition: drag === null ? undefined : 'none' }} />
        </div>
      </div>
      <button aria-label={cn ? '下一个频道' : 'Next station'} onClick={() => step(1)}><ChevronRight size={17} /></button>
    </div>
  );
}
