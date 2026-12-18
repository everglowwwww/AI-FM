import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TRACKS } from '../data/musicLibrary';
import { RECORDS } from '../data/records';

type IntroOverlayProps = {
  hasLaunched: boolean;
  lang: 'EN' | 'CN';
  dark: boolean;
  onLaunch: () => void;
};

export function IntroOverlay({ hasLaunched, lang, dark, onLaunch }: IntroOverlayProps) {
  const cn = lang === 'CN';
  const reduced = useReducedMotion();
  return (
    <AnimatePresence>
      {!hasLaunched && (
        <motion.main className={`intro radio-scene ${dark ? 'night' : ''}`}
          exit={{ opacity: 0, scale: reduced ? 1 : 1.07, pointerEvents: 'none' }}
          transition={{ duration: reduced ? 0 : .36 }}>
          <div className="intro-content">
            <h1>CHILL FM</h1>
            <p className="intro-sub">Jazz Hip-Hop Radio</p>
            <button type="button" className="start-radio" onClick={onLaunch}
              aria-label={cn ? '进入 Chill FM · 试听 Feather' : 'Enter Chill FM · Preview Feather'}>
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
              <span className="start-label">{cn ? '点击收音机，试听 Feather' : 'Tap the radio to preview Feather'}</span>
            </button>
            <p className="intro-count">{TRACKS.length} TRACKS <span>·</span> {Object.keys(RECORDS).length} RECORDS</p>
          </div>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
