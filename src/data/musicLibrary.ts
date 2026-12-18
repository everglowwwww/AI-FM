import { RECORDS } from './records.ts';
import type { ArtistProfile, Track } from '../types/music';

export const ARTISTS: Record<string, ArtistProfile> = {
  "Nujabes": {
    name: "Nujabes",
    bio: "Jun Seba, better known as Nujabes, was a Japanese record producer, DJ, composer and arranger. He was the founder of the independent label Hydeout Productions and released two studio albums, Metaphorical Music and Modal Soul. His music is known for a blend of hip hop and jazz samples, often described as 'lo-fi hip hop' or 'chillhop'.",
    bioCn: "日本制作人濑叶淳以 Nujabes 为名创作，创立了 Hydeout Productions 厂牌。他将爵士旋律与嘻哈鼓点织在一起，留下《Metaphorical Music》和《Modal Soul》两张录音室专辑。",
    records: ["Modal Soul", "Metaphorical Music", "Luv(sic) Hexalogy", "Samurai Champloo OST"]
  },
  "A Tribe Called Quest": {
    name: "A Tribe Called Quest",
    bio: "An American hip hop group formed in St. Albans, Queens, New York, in 1985. The group was composed of Q-Tip, Phife Dawg, Ali Shaheed Muhammad, and Jarobi White. They are regarded as pioneers of alternative hip hop music, having helped to pave the way for numerous jazz rap artists.",
    bioCn: "这支来自纽约皇后区圣奥尔本斯的组合，是爵士说唱的先行者之一。他们让即兴对话般的说唱和富有弹性的采样彼此呼应。",
    records: ["Midnight Marauders"]
  },
  "Digable Planets": {
    name: "Digable Planets",
    bio: "The Brooklyn trio Digable Planets paired jazz samples with abstract rhymes on their debut, Reachin' (A New Refutation of Time and Space). Listen for the way the three voices trade lines over the bass.",
    bioCn: "这支三人组合在纽约布鲁克林成团。首张专辑《Reachin’》把爵士采样、抽象的说唱和富有律动的节拍串联起来。",
    records: ["Reachin'"]
  },
  "Gang Starr": {
    name: "Gang Starr",
    bio: "Gang Starr, formed by DJ Premier and Guru, helped define East Coast hip hop with dusty jazz loops, sharp drums, and understated lyricism. Their catalog remains a cornerstone for boom-bap and jazz-rap listeners.",
    bioCn: "制作人 DJ Premier 与说唱歌手 Guru 组成了 Gang Starr。粗粝的爵士采样、锋利的鼓点和冷静的叙述构成了他们标志性的声音。",
    records: ["Jazzmatazz Vol.1"]
  },
  "Black Star": {
    name: "Black Star",
    bio: "Black Star is the duo of Mos Def and Talib Kweli. Their 1998 debut fused conscious lyricism with warm jazz and soul sampling, becoming one of the most respected records in underground hip hop.",
    bioCn: "Mos Def 与 Talib Kweli 组成了 Black Star。两人在 1998 年发行的首张专辑中，将对城市生活的观察写进温暖的爵士采样里。",
    records: ["Resurrection"]
  }
};

export const TRACKS: Track[] = [
  {
    title: "Feather (feat. Cise Starr & Akin)",
    artist: "Nujabes",
    duration: 178,
    story: "A signature jazz-hop piece from Nujabes, Feather drifts on piano chords and featherlight drums while the verses stay reflective and grounded. It captures the exact late-night calm this project is aiming for.",
    storyCn: "先听钢琴，再留意鼓点落下的地方。Nujabes 在两者之间留了一点空隙，让两段说唱轻轻浮在节拍上。深夜从这首歌开始，刚刚好。",
    album: "Modal Soul",
    archiveTitle: "Modal Soul",
    cover: RECORDS["Modal Soul"].cover,
    neteaseSongId: 22821099,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d2/2b/bc/d22bbc43-e22a-3f66-6949-bbbc67d22e7b/mzaf_4638368670072829189.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/feather-feat-cise-star-akin-yai/1078914477?i=1078914485&uo=4&app=itunes"
  },
  {
    title: "Luv(sic) (feat. Shing02)",
    artist: "Nujabes",
    duration: 286,
    story: "The first Luv(sic) sets the whole hexalogy in motion: Shing02 treats music itself like a love letter, while Nujabes builds a warm loop that feels handwritten rather than produced.",
    storyCn: "Shing02 把音乐当作收信人，写下这封情书。Nujabes 用一段温暖的循环给它铺底，六部曲从这里开始。",
    album: "Luv(sic) Hexalogy",
    archiveTitle: "Luv(sic) Hexalogy",
    cover: RECORDS["Luv(sic) Hexalogy"].cover,
    neteaseSongId: 39324826,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f8/8c/a0/f88ca0df-9afc-f920-be6b-303bff11e16b/mzaf_5581799938195968112.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/luv-sic/1361503700?i=1361503702&uo=4&app=itunes"
  },
  {
    title: "Luv(sic) pt2 (feat. Shing02)",
    artist: "Nujabes",
    duration: 271,
    story: "Part 2 deepens the series with one of Nujabes' most tender grooves. It feels like a memory replayed on vinyl: hopeful, reflective, and quietly resilient.",
    storyCn: "旋律一遍遍回到原点，人声却在往前走。第二章听起来像翻到一张熟悉的旧照片，温柔里带着一点惆怅。",
    album: "Luv(sic) Hexalogy",
    archiveTitle: "Luv(sic) Hexalogy",
    cover: RECORDS["Luv(sic) Hexalogy"].cover,
    neteaseSongId: 39324827,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/46/11/58/461158e3-9eab-b387-7e18-4ce169e44de0/mzaf_496594176256537285.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/luv-sic-pt-2/1361503700?i=1361503704&uo=4&app=itunes"
  },
  {
    title: "Luv(sic) pt3 (feat. Shing02)",
    artist: "Nujabes",
    duration: 337,
    story: "Part of the iconic six-part collaboration with Shing02, this track blends melancholic strings and boom-bap drums into one of the most emotional classics in jazz-inflected hip hop.",
    storyCn: "弦乐缓缓拉长，底下的鼓点却短而有力。听 Shing02 怎样把一句话跨过小节，落到下一次重拍上。",
    album: "Modal Soul",
    archiveTitle: "Modal Soul",
    cover: RECORDS["Modal Soul"].cover,
    neteaseSongId: 39324828,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b2/8c/eb/b28ceb79-3577-bf0b-ff7b-f6a1336e29cf/mzaf_16455029955323036412.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/luv-sic-pt-3-feat-shing02/1078914477?i=1078914488&uo=4&app=itunes"
  },
  {
    title: "Luv(sic) pt4 (feat. Shing02)",
    artist: "Nujabes",
    duration: 312,
    story: "Part 4 sounds like returning to a familiar room after seasons have passed. The writing looks at time, distance, and reconnection while the beat keeps everything softly airborne.",
    storyCn: "第四章写时间、距离和重逢。隔了几个季节再推开熟悉的房门，那种轻微的陌生感，就藏在旋律的转折里。",
    album: "Luv(sic) Hexalogy",
    archiveTitle: "Luv(sic) Hexalogy",
    cover: RECORDS["Luv(sic) Hexalogy"].cover,
    neteaseSongId: 39324829,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/04/5b/e1/045be1be-53eb-0cd0-1619-23eeed88f9d8/mzaf_4634823151651482398.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/luv-sic-pt-4-feat-shing02/1361503700?i=1361503707&uo=4&app=itunes"
  },
  {
    title: "Luv(sic) pt5 (feat. Shing02)",
    artist: "Nujabes",
    duration: 350,
    story: "Part 5 is the elegy in the cycle: heavier, more spacious, and shaped by loss. It carries the feeling of grief moving through melody without losing tenderness.",
    storyCn: "第五章是一首挽歌。鼓与旋律之间留出了更多空白，连人声停下后的几拍，也成了想念的一部分。",
    album: "Luv(sic) Hexalogy",
    archiveTitle: "Luv(sic) Hexalogy",
    cover: RECORDS["Luv(sic) Hexalogy"].cover,
    neteaseSongId: 39324830,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1e/62/d8/1e62d890-853a-df1c-d21e-daba5501a846/mzaf_1214650526299027542.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/luv-sic-pt-5-feat-shing02/1361503700?i=1361503710&uo=4&app=itunes"
  },
  {
    title: "Luv(sic) Grand Finale (feat. Shing02)",
    artist: "Nujabes",
    duration: 282,
    story: "The Grand Finale closes the hexalogy like a last page left open. It gathers the series' ideas of love, memory, and music into a final, graceful farewell.",
    storyCn: "六封写给音乐的信，到这里迎来尾声。听完这一段，再回到第一首，试试能否听出同一种温柔。",
    album: "Luv(sic) Hexalogy",
    archiveTitle: "Luv(sic) Hexalogy",
    cover: RECORDS["Luv(sic) Hexalogy"].cover,
    neteaseSongId: 39324831,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3b/20/b7/3b20b796-ff5e-4367-d97d-1365f4a86cae/mzaf_5761714733987400278.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/luv-sic-grand-finale-feat-shing02/1361503700?i=1361503706&uo=4&app=itunes"
  },
  {
    title: "Electric Relaxation",
    artist: "A Tribe Called Quest",
    duration: 226,
    story: "Built around a buttery Ronnie Foster sample, Electric Relaxation is peak Tribe: conversational flows, clean pocket drums, and an effortless blend of cool and technical precision.",
    storyCn: "Ronnie Foster 的采样托住整首歌。两个人的说唱像在街角闲聊，听似随意的停顿，每次都刚好让出一拍。",
    album: "The Anthology",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f8/28/e9/f828e985-7724-112e-1658-80f9dea61952/dj.zpkqadnl.jpg/600x600bb.jpg",
    neteaseSongId: 16330812,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/92/53/71/92537170-2e14-a05f-c143-0fb674333ba1/mzaf_6489107375298974893.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/electric-relaxation/266768420?i=266768672&uo=4&app=itunes"
  },
  {
    title: "Rebirth of Slick (Cool Like Dat)",
    artist: "Digable Planets",
    duration: 261,
    story: "This Grammy-winning single turned upright bass, laid-back swing, and abstract lyricism into an anthem. It is one of the clearest templates for jazz hip hop's cool, left-field identity.",
    storyCn: "跟着低音提琴走几步，再听三个人轮流接过话头。爵士的摇摆藏在每句说唱的停顿里，松弛得像一场即兴演出。",
    album: "Reachin'",
    archiveTitle: "Reachin'",
    cover: RECORDS["Reachin'"].cover,
    neteaseSongId: 17433970,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1d/70/8e/1d708e45-d1f3-e6e7-121c-97cd18bdee18/mzaf_14632389000309978879.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/rebirth-of-slick-cool-like-dat/725211790?i=725211798&uo=4&app=itunes"
  },
  {
    title: "Mass Appeal",
    artist: "Gang Starr",
    duration: 221,
    story: "Premier's vibraphone loop and Guru's detached delivery turned Mass Appeal into a boom-bap staple. It critiques trend-chasing while sounding timeless on every system.",
    storyCn: "清亮的颤音琴绕着鼓点打转，Guru 用平静的语气谈论追逐潮流的代价。留意那段循环怎样衬出他低沉的嗓音。",
    album: "Mass Appeal: The Best of Gang Starr",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/87/9d/a0/879da0f2-a8a8-7fb7-6d6e-bb07fd4f9138/13UABIM53984.rgb.jpg/600x600bb.jpg",
    neteaseSongId: 18055577,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5a/c6/41/5ac64179-0c71-c07f-833a-34edcdae14db/mzaf_913104939012741066.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/mass-appeal/720099358?i=720099920&uo=4&app=itunes"
  },
  {
    title: "Respiration (feat. Common)",
    artist: "Black Star",
    duration: 366,
    story: "Respiration paints city life with cinematic detail over moody jazz production. Mos Def, Talib Kweli, and Common each bring a different perspective, giving the track a layered, nocturnal energy.",
    storyCn: "Mos Def、Talib Kweli 和 Common 依次接过麦克风。相同的夜色，三种观察城市的角度，像镜头沿街缓缓移动。",
    album: "Mos Def & Talib Kweli Are Black Star",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/7d/9d/b4/7d9db404-4032-4ed2-f5d8-8055bc637806/00008811289720.rgb.jpg/600x600bb.jpg",
    neteaseSongId: 16823552,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c1/d9/de/c1d9defa-00df-eb3f-700b-16d81084abc8/mzaf_1295375097579430593.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/respiration-feat-common/1440799801?i=1440800956&uo=4&app=itunes"
  },
];
