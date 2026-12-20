/// <reference types="vite/client" />
import { memo, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  ArrowLeft,
  Play,
  X,
  Github,
  Menu,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import { presets, type StationId } from '../src/data/frequencies';
import { RECORDS } from '../src/data/records';
import logo from './radio.svg';
import hero from './media/01-radio.webp';
import jazz from './media/luv0.webp';
import city from './media/station1.webp';
import classical from './media/station2.webp';
import rnb from './media/station3.webp';
import radioStill from './media/02-feather.webp';
import cityStill from './media/04-city-pop.webp';
import notesStill from './media/06-liner-notes.webp';
import artistStill from './media/artist.webp';
import archiveStill from './media/archive.webp';
import saveStill from './media/save.webp';
import film from './media/film.mp4';
import demo from './media/demo.mp4';
import captions from './media/demo.zh.vtt?url';
import './style.css';

const github = 'https://github.com/everglowwwww/AI-FM';
const channel = (id: StationId) => '../?station=' + id;
const records = [
  {
    id: 'jazz',
    art: jazz,
    album: RECORDS['Luv(sic) Hexalogy'],
    note: '把第一章和终章连起来听，像翻开一叠隔了许多年才收齐的信。落款一直是 Nujabes 和 Shing02，读信的人却已经长大。',
  },
  {
    id: 'city',
    art: city,
    album: RECORDS['Sync Of Summer'],
    note: '山下达郎把为冰红茶广告写的夏日小曲放到了这张 EP 的第一面。同一张唱片上，还能找到《LOVE’S ON FIRE》和重新制作母带的《DONUT SONG》。',
  },
  {
    id: 'classical',
    art: classical,
    album: RECORDS['The Jazz Album'],
    note: '《第二圆舞曲》里，萨克斯管先唱出一支老情歌。等弦乐接过同一支曲子，舞池仿佛忽然大了一圈。',
  },
  {
    id: 'rnb',
    art: rnb,
    album: RECORDS["I'm O.K."],
    note: '《普通朋友》里，一把木吉他把拍子拨得很稳，陶喆偏偏在句尾绕远路。那些迟迟没有落下来的音，泄露了歌里没能说出口的心事。',
  },
] as const;
const gallery = [
  [radioStill, '电台首页'],
  [archiveStill, '3D 唱片馆'],
  [notesStill, '唱片手记'],
  [artistStill, '音乐人档案'],
  [saveStill, '收藏歌曲'],
];
const navigation = [
  ['stations', '电台频道'],
  ['records', '唱片馆'],
  ['artists', '音乐人档案'],
  ['demo', '操作实录'],
];
const last = records.length - 1;
const wrap = (i: number) => (i + records.length) % records.length;
const tint = (id: StationId) => ({ '--light': presets[id].led }) as CSSProperties;

function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="mast wrap"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <a className="brand" href="#top" onClick={() => setOpen(false)}>
        <img src={logo} alt="" />
        Chill FM
      </a>
      <nav aria-label="页面导航" id="nav" className={open ? 'open' : ''}>
        {navigation.map(([id, title]) => (
          <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
            {title}
          </a>
        ))}
      </nav>
      <a className="git" href={github} target="_blank" rel="noopener">
        <Github size={17} />
        GitHub <ArrowUpRight size={15} />
      </a>
      <button
        ref={menu}
        className="menu"
        aria-label={open ? '收起导航' : '展开导航'}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

// Each bit lights one LED. The same grid stays sharp at any viewport width.
const lamps: Record<string, number[]> = {
  C: [126, 255, 387, 771, 768, 768, 768, 768, 768, 768, 771, 387, 255, 126],
  H: [771, 771, 771, 771, 771, 771, 1023, 1023, 771, 771, 771, 771, 771, 771],
  I: [1023, 1023, 48, 48, 48, 48, 48, 48, 48, 48, 48, 48, 1023, 1023],
  L: [768, 768, 768, 768, 768, 768, 768, 768, 768, 768, 768, 768, 1023, 1023],
  F: [1023, 1023, 768, 768, 768, 768, 1020, 1020, 768, 768, 768, 768, 768, 768],
  M: [771, 771, 903, 975, 975, 891, 891, 819, 819, 771, 771, 771, 771, 771],
};
const Wordmark = memo(function Wordmark() {
  return (
    <h1 aria-label="Chill FM">
      <svg viewBox="0 0 95 14" aria-hidden="true">
        {[...'CHILLFM'].map((char, i) => (
          <g key={i} transform={'translate(' + (i * 13 + (i > 4 ? 7 : 0)) + ' 0)'}>
            {lamps[char].map((row, y) =>
              Array.from({ length: 10 }, (_, x) =>
                row & (512 >> x) ? <circle key={x} cx={x + 0.5} cy={y + 0.5} r=".415" /> : null,
              ),
            )}
          </g>
        ))}
      </svg>
    </h1>
  );
});

function TuningRail({ index, tune }: { index: number; tune: (i: number) => void }) {
  const [drag, setDrag] = useState<number>();
  const pos = drag ?? (index + 0.5) / records.length;
  return (
    <div className="tuning wrap">
      <button className="round" aria-label="上一个频道" onClick={() => tune(wrap(index - 1))}>
        <ChevronLeft />
      </button>
      <div className="band">
        <div className="scale">
          <i
            className="needle"
            style={{ left: pos * 100 + '%', transition: drag === undefined ? undefined : 'none' }}
          />
          <input
            type="range"
            min="0"
            max="1"
            step="any"
            aria-label="调频指针"
            aria-valuetext={presets[records[index].id].frequency + ' MHz'}
            value={pos}
            onChange={(e) => {
              const val = Number(e.target.value);
              setDrag(val);
              tune(Math.min(last, Math.floor(val * records.length)));
            }}
            onPointerUp={() => setDrag(undefined)}
            onPointerCancel={() => setDrag(undefined)}
            onBlur={() => setDrag(undefined)}
            onKeyDown={(e) => {
              const steps: Record<string, number> = {
                ArrowLeft: index - 1,
                ArrowDown: index - 1,
                ArrowRight: index + 1,
                ArrowUp: index + 1,
                Home: 0,
                End: last,
              };
              if (Object.hasOwn(steps, e.key)) {
                e.preventDefault();
                setDrag(undefined);
                tune(Math.min(last, Math.max(0, steps[e.key])));
              }
            }}
          />
        </div>
        <div className="frequencies">
          {records.map(({ id }, i) => (
            <button
              key={id}
              aria-pressed={index === i}
              onClick={() => {
                setDrag(undefined);
                tune(i);
              }}
            >
              <b>{presets[id].frequency}</b>
              <span>{presets[id].cn}</span>
            </button>
          ))}
        </div>
      </div>
      <button className="round" aria-label="下一个频道" onClick={() => tune(wrap(index + 1))}>
        <ChevronRight />
      </button>
    </div>
  );
}

function Hero({ play, index, tune }: { play: () => void; index: number; tune: (i: number) => void }) {
  const { id, art, album } = records[index];
  const station = presets[id];
  return (
    <div id="top" className="hero" style={tint(id)}>
      <Header />
      <section className="first wrap" id="stations" aria-label="电台频道">
        <div className="copy">
          <div className="on-air mono" aria-live="polite">
            <i className="meter" aria-hidden="true">
              {[6, 14, 22, 11, 18, 26, 15, 8, 14, 6].map((h, i) => (
                <i key={i} style={{ height: h, animationDelay: -0.13 * i + 's' }} />
              ))}
            </i>
            FM {station.frequency}
            <span>/</span>
            {station.name}
          </div>
          <Wordmark />
          <p>调到喜欢的频率，翻一张黑胶唱片。</p>
          <div className="actions">
            <a className="primary" href={channel(id)}>
              进入电台 <ArrowUpRight size={20} />
            </a>
            <button className="watch" onClick={play}>
              <i>
                <Play size={14} fill="currentColor" />
              </i>
              观看短片 <small>00:20</small>
            </button>
          </div>
        </div>
        <a className="scene" href={channel(id)} aria-label={'进入 ' + station.cn + ' 频道'}>
          <img className="scene-photo" src={hero} fetchPriority="high" alt="红色复古收音机与黑胶唱片" />
          {index !== 0 && (
            <div className="new-sleeve" key={id}>
              <img src={art} alt={album.hl} />
            </div>
          )}
        </a>
      </section>
      <TuningRail index={index} tune={tune} />
    </div>
  );
}
type Media = { src: string; title: string; video?: boolean };

function Viewer({ item, close }: { item: Media; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    const player = modal.querySelector('video');
    const pause = () => {
      if (document.hidden) player?.pause();
    };
    document.addEventListener('visibilitychange', pause);
    return () => {
      document.removeEventListener('visibilitychange', pause);
      player?.pause();
      modal.close();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={item.title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="viewer">
        <div>
          <strong>{item.title}</strong>
          <button onClick={close} aria-label="关闭">
            <X />
          </button>
        </div>
        {item.video ? (
          <video key={item.src} src={item.src} controls autoPlay playsInline>
            {item.src === demo && (
              <track src={captions} default kind="subtitles" label="简体中文" srcLang="zh" />
            )}
          </video>
        ) : (
          <img src={item.src} alt={item.title} />
        )}
      </div>
    </dialog>
  );
}

function Collection() {
  const [index, select] = useState(0);
  const { id, album, note } = records[index];
  const start = useRef<number | undefined>(undefined);
  const step = (dir: number) => select(wrap(index + dir));
  return (
    <section className="library" id="records" style={tint(id)}>
      <div className="split wrap">
        <div
          className="stack"
          role="group"
          aria-label="精选唱片"
          onKeyDown={(e) => {
            if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) {
              e.preventDefault();
              step(['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1);
            }
          }}
          onTouchStart={(e) => {
            start.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (start.current ?? 0);
            if (Math.abs(dx) > 42) step(dx < 0 ? 1 : -1);
          }}
        >
          {records.map(({ art, album }, i) => {
            const d = wrap(i - index);
            return (
              <button
                key={art}
                className={'lp pos-' + d}
                tabIndex={d === 0 ? 0 : -1}
                aria-pressed={!d}
                aria-label={d === 0 ? '下一张唱片' : '选择 ' + album.hl}
                onClick={() => (d === 0 ? step(1) : select(i))}
              >
                <span className="vinyl" />
                <img src={art} alt={album.hl} loading="lazy" />
              </button>
            );
          })}
        </div>
        <div className="details">
          <div className="kicker mono">
            3D 唱片馆 <span>/</span> Record Archive
          </div>
          <div className="entry" aria-live="polite" key={id}>
            <h2>{album.hl}</h2>
            <div className="credit">
              {album.artist}　·　{album.year}
            </div>
            <p>{note}</p>
          </div>
          <div className="arrows">
            <button className="round" aria-label="上一张" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            <span className="mono">
              0{index + 1} <em>/ 0{records.length}</em>
            </span>
            <button className="round" aria-label="下一张" onClick={() => step(1)}>
              <ArrowRight />
            </button>
            <a className="inline" href={channel(id)}>
              进入 FM {presets[id].frequency} <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  const [index, tune] = useState(0);
  const [item, open] = useState<Media | null>(null);
  const [shot, setShot] = useState(0);
  const [src, title] = gallery[shot];
  const playFilm = () => open({ src: film, title: 'Chill FM · 宣传短片', video: true });
  const playDemo = () => open({ src: demo, title: 'Chill FM · 操作实录', video: true });
  return (
    <>
      <Hero play={playFilm} index={index} tune={tune} />
      <main>
        <section className="split wrap film">
          <div className="details">
            <div className="kicker mono">
              电台短片 <span>/</span> On Air
            </div>
            <h2>
              从一首 <i>Feather</i> 开始
            </h2>
            <p>把指针拨到 88.5，听 Nujabes 的钢琴声落在鼓点上。再往右一点，山下达郎的夏天就到了。</p>
            <div className="numbers">
              {[
                ['04', '音乐频道'],
                ['43', '精选曲目'],
                ['47', '唱片手记'],
              ].map(([num, term]) => (
                <div key={num}>
                  <b>{num}</b>
                  {term}
                </div>
              ))}
            </div>
          </div>
          <button className="still video" onClick={playFilm} aria-label="播放 20 秒宣传片">
            <img loading="lazy" src={radioStill} alt="电台首页" />
            <span>
              <Play fill="currentColor" />
            </span>
            <small>00:20</small>
          </button>
        </section>
        <Collection />
        <section id="artists" className="split wrap artists">
          <div className="details">
            <div className="kicker mono">
              音乐人档案 <span>/</span> Artist Stories
            </div>
            <h2>山下达郎的夏天</h2>
            <p>
              《Sync Of
              Summer》里，主唱退后了一拍，和声像海风一样吹进来。点开他的名字，还能在档案里找到冬天的《Christmas
              Eve》。
            </p>
            <a className="inline" href={channel('city')}>
              进入 City Pop 频道 <ArrowUpRight size={18} />
            </a>
          </div>
          <button
            className="still"
            onClick={() => open({ title: '山下達郎 · 音乐人档案', src: cityStill })}
            aria-label="放大音乐人档案"
          >
            <img loading="lazy" src={cityStill} alt="山下达郎的专辑与音乐人档案" />
            <Maximize2 />
          </button>
        </section>
        <section className="tour" id="demo">
          <div className="wrap">
            <div className="kicker mono">
              操作实录 <span>/</span> Walkthrough
            </div>
            <h2>从调频到收藏</h2>
            <button className="watch" onClick={playDemo}>
              <i>
                <Play size={13} fill="currentColor" />
              </i>
              观看操作实录 <small>00:43</small>
            </button>
            <div className="tabs">
              {gallery.map(([, name], i) => (
                <button key={name} aria-pressed={i === shot} onClick={() => setShot(i)}>
                  {name}
                </button>
              ))}
            </div>
            <button className="still" aria-label={'放大' + title} onClick={() => open({ title, src })}>
              <img src={src} loading="lazy" alt={title} />
              <Maximize2 />
            </button>
          </div>
        </section>
        <section className="closing wrap">
          <h2>今天，想听哪个频道？</h2>
          <a className="primary" href={channel(records[index].id)}>
            进入电台 <ArrowUpRight size={20} />
          </a>
        </section>
      </main>
      <footer className="wrap">
        <a className="brand" href="#top">
          <img src={logo} alt="" />
          Chill FM
        </a>
        <small>音乐试听由 iTunes 提供，每段约 30 秒</small>
        <a href={github} target="_blank" rel="noopener">
          GitHub <ArrowUpRight size={16} />
        </a>
        <a href="#top" aria-label="回到顶部">
          <ArrowUp size={20} />
        </a>
      </footer>
      {item && <Viewer item={item} close={() => open(null)} />}
    </>
  );
}

createRoot(document.getElementById('root')!).render(<Showcase />);
