import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { library, stations, type StationId } from '../data/stations';
import { RECORDS } from '../data/records';

type IntroOverlayProps = {
  station: StationId;
  hasLaunched: boolean;
  lang: 'EN' | 'CN';
  dark: boolean;
  onLaunch: () => void;
};

export function IntroOverlay({ station, hasLaunched, lang, dark, onLaunch }: IntroOverlayProps) {
  const cn = lang === 'CN';
  const first = station === 'jazz' ? 'Feather' : stations[station].tracks[0].title;
  const reduced = useReducedMotion();
  return (
    <AnimatePresence>
      {!hasLaunched && (
        <motion.main data-station={station} className={`intro radio-scene ${dark ? 'night' : ''}`}
          exit={{ opacity: 0, scale: reduced ? 1 : 1.07, pointerEvents: 'none' }}
          transition={{ duration: reduced ? 0 : .36 }}>
          <div className="intro-content">
            <h1>CHILL FM</h1>
            <p className="intro-sub">FM {stations[station].frequency} · {cn ? stations[station].cn : stations[station].name}</p>
            <button type="button" className="start-radio" onClick={onLaunch}
              aria-label={(cn ? '进入 Chill FM · 试听 ' : 'Enter Chill FM · Preview ') + first}>
              <span className="radio-space" aria-hidden>
                <span className="radio-body">
                  <span className="antenna" />
                  <span className="radio-face">
                    <span className="radio-glass">
                      <span className="station">
                        <i />{['FM', '88', '92', '96', '100', '104', '108'].map(tick => <span key={tick}>{tick}</span>)}
                      </span>
                      <span className="ticks" />
                    </span>
                    <span className="speaker" />
                    <span className="knob small" /><span className="knob" />
                  </span>
                </span>
              </span>
              <span className="start-label">{(cn ? '点击收音机，试听 ' : 'Tap the radio to preview ') + first}</span>
            </button>
            <p className="intro-count">{library.length} TRACKS <span>·</span> {Object.keys(RECORDS).length} RECORDS</p>
          </div>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
