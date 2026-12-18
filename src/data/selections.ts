import type { ArtistProfile, Track } from '../types/music';
import { RECORDS, type RecordTitle } from './records.ts';

function selection(album: RecordTitle, track: Omit<Track, 'artist' | 'album' | 'archiveTitle' | 'cover'>): Track {
  const { artist, cover } = RECORDS[album];
  return { ...track, album, archiveTitle: album, artist, cover };
}

export const CLASSICAL_TRACKS: Track[] = [
  selection("The Jazz Album", {
    title: "第二圆舞曲", duration: 221,
    storyCn: "跟着低音数一、二、三，听旋律怎样越过每小节的第一拍。",
    story: "Count in threes with the bass and hear the tune glide past each downbeat.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/67/ad/8d/67ad8db4-fb7d-df1d-3e6c-99abbcda41c4/mzaf_15108040179477087099.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/jazz-suite-no-2-vi-waltz-ii/1452515651?i=1452516048&uo=4&app=itunes",
  }),
  selection("第一钢琴协奏曲", {
    title: "第一钢琴协奏曲 · I", duration: 1268,
    storyCn: "降 B 小调，第一乐章。听钢琴从成片的和弦里跳出来，怎样把节奏交回乐队。",
    story: "B-flat minor, first movement. Follow the piano out of its great blocks of chords and into a rhythmic exchange with the orchestra.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3a/3d/be/3a3dbe4d-07b8-606f-808c-22085ea463ba/mzaf_11682495833691761065.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/piano-concerto-no-1-in-b-flat-minor-op-23-i-allegro/1452174632?i=1452174639&uo=4&app=itunes",
  }),
  selection("我的祖国", {
    title: "伏尔塔瓦河", duration: 710,
    storyCn: "交响诗套曲《我的祖国》第二首。留意主旋律下方一直流动的小音符。",
    story: "The second tone poem in Má vlast. Listen for the ripples that keep moving beneath the broad melody.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/1d/ae/ad/1daead3b-6ded-58f0-32bb-34a92016c041/mzaf_13639413456766328612.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/m%C3%A1-vlast-jb-1-112-no-2-vltava-die-moldau/1088373274?i=1088373278&uo=4&app=itunes",
  }),
  selection("第二钢琴协奏曲", {
    title: "第二钢琴协奏曲 · I", duration: 706,
    storyCn: "C 小调，第一乐章，中板。试着单独追踪钢琴左手，听低音如何给长旋律指路。",
    story: "C minor, first movement, Moderato. Follow the pianist’s left hand as the bass steers the long melody.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/78/9c/ea/789ceaa1-d4cd-c8db-f1f0-c73e96e5413c/mzaf_18397607723171514587.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/piano-concerto-no-2-in-c-minor-op-18-i-moderato/1440723250?i=1440723560&uo=4&app=itunes",
  }),
  selection("夜曲集", {
    title: "降 E 大调夜曲", duration: 270,
    storyCn: "作品 9 第 2 首。留意每一次重复时，旋律末尾悄悄多出的音符。",
    story: "Op. 9 No. 2. Catch the extra notes tucked into each return of the tune.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/14/c3/0b/14c30ba4-f94e-08d8-d691-f7f045a06064/mzaf_4258878573682678465.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/nocturnes-op-9-no-2-in-e-flat-major/594180316?i=594180660&uo=4&app=itunes",
  }),
  selection("第九交响曲", {
    title: "自新大陆 · II", duration: 747,
    storyCn: "E 小调第九交响曲第二乐章。听英国管朴素的歌声怎样从铜管和弦里浮现。",
    story: "Symphony No. 9, second movement. Hear the plain song of the English horn emerge from the brass chords.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4d/fb/59/4dfb5992-ab40-07c4-e57a-b821fd10cacc/mzaf_13139420652495185315.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/symphony-no-9-in-e-minor-op-95-b-178-from-the-new-world-ii-largo/1440758789?i=1440759432&uo=4&app=itunes",
  }),
  selection("贝加莫组曲", {
    title: "月光", duration: 351,
    storyCn: "《贝加莫组曲》第三首。听高音旋律和下方琶音各自的速度。",
    story: "Third movement of Suite bergamasque. Compare the pace of the upper line with the arpeggios below.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/bd/57/c5/bd57c570-742a-077a-ab24-5319dbac0d41/mzaf_16105412103497514077.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/suite-bergamasque-iii-clair-de-lune/1452854696?i=1452857478&uo=4&app=itunes",
  }),
  selection("第十四钢琴奏鸣曲", {
    title: "月光奏鸣曲 · I", duration: 398,
    storyCn: "升 C 小调，第十四钢琴奏鸣曲第一乐章。跟着三连音听那条几乎静止的高音线。",
    story: "Sonata No. 14 in C-sharp minor, first movement. Follow the triplets under the almost motionless top line.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/f1/42/8f/f1428f96-ae2f-3e58-251f-80729ae21318/mzaf_14779175464585170203.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/us/album/piano-sonata-no-14-in-c-sharp-minor-op-27-no-2-moonlight/1452317189?i=1452317201&uo=4&app=itunes",
  }),
];

export const CLASSICAL_ARTISTS: Record<string, ArtistProfile> = {
  "肖斯塔科维奇": {
    name: "肖斯塔科维奇", alias: "Dmitri Shostakovich", records: ["The Jazz Album"],
    bioCn: "肖斯塔科维奇写过交响曲、室内乐，也为电影配乐。他笔下的舞曲常有两副表情，脚步轻快，旋律却带点忧伤。",
    bio: "The Soviet composer wrote for the screen as well as the concert hall. His dances often carry a wistful tune over brisk steps.",
  },
  "柴可夫斯基": {
    name: "柴可夫斯基", alias: "Pyotr Ilyich Tchaikovsky", records: ["第一钢琴协奏曲"],
    bioCn: "这位俄罗斯作曲家把芭蕾舞台上的动作感也带进了协奏曲。听钢琴与弦乐轮流领舞，就知道他的旋律为什么总有方向。",
    bio: "The Russian composer brought a dancer’s sense of movement to the concerto. Piano and strings take turns leading the dance.",
  },
  "斯美塔那": {
    name: "斯美塔那", alias: "Bedřich Smetana", records: ["我的祖国"],
    bioCn: "这位捷克作曲家用六首交响诗写成《我的祖国》。循着音乐，听众能从城堡走到河谷，再走进森林。",
    bio: "The Czech composer drew a musical map of his homeland in six symphonic poems, travelling from a castle to a river and into the woods.",
  },
  "拉赫玛尼诺夫": {
    name: "拉赫玛尼诺夫", alias: "Sergei Rachmaninoff", records: ["第二钢琴协奏曲"],
    bioCn: "身兼钢琴家和作曲家，拉赫玛尼诺夫常把钟声写进钢琴的低音区，又在高处留出一条很长的歌唱线。",
    bio: "A concert pianist as well as a composer, Rachmaninoff often sets a long singing line above bell-like bass notes.",
  },
  "肖邦": {
    name: "肖邦", alias: "Frédéric Chopin", records: ["夜曲集"],
    bioCn: "肖邦把大部分创作留给了钢琴。他的夜曲借来歌剧的呼吸方式，旋律可以在伴奏上自由伸缩。",
    bio: "Chopin devoted most of his music to the piano. His nocturnes borrow a singer’s breath, letting the tune stretch over its accompaniment.",
  },
  "德沃夏克": {
    name: "德沃夏克", alias: "Antonín Dvořák", records: ["第九交响曲"],
    bioCn: "捷克作曲家德沃夏克在美国期间写下《自新大陆》。他的交响曲里常能听到民间舞蹈的节奏和歌谣般的旋律。",
    bio: "The Czech composer wrote his Ninth Symphony during his years in America. Dance rhythms and songlike melodies run through his orchestral writing.",
  },
  "德彪西": {
    name: "德彪西", alias: "Claude Debussy", records: ["贝加莫组曲"],
    bioCn: "法国作曲家德彪西善于用钢琴写光影。踏板留下的余响和新落下的音符在他笔下同样重要。",
    bio: "For the French composer, resonance was as much a part of the piano as the struck note. Listen to the changing colours between chords.",
  },
  "贝多芬": {
    name: "贝多芬", alias: "Ludwig van Beethoven", records: ["第十四钢琴奏鸣曲"],
    bioCn: "贝多芬在三十二首钢琴奏鸣曲里不断改变乐章的布局。《月光》从近乎静止的慢板出发，把风暴留给终曲。",
    bio: "Across 32 piano sonatas Beethoven continually rethought the order of events. The Moonlight starts almost motionless and saves its storm for the finale.",
  },
};

export const RNB_TRACKS: Track[] = [
  selection("I'm O.K.", {
    title: "普通朋友", duration: 255,
    storyCn: "先跟木吉他点头，再听陶喆在句尾多停留了多久。",
    story: "Tap along with the guitar, then listen to how long Tao lingers on the last syllable.",
    neteaseSongId: 150623,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4c/02/8e/4c028e61-72a8-2711-f0e2-9ebe4ae72f62/mzaf_13507378831979637287.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E6%99%AE%E9%80%9A%E6%9C%8B%E5%8F%8B/905206471?i=905206479&uo=4&app=itunes",
  }),
  selection("Jay", {
    title: "可爱女人", duration: 239,
    storyCn: "从主歌听到副歌，留意同一段节拍上汉字的疏密变化。",
    story: "Listen for the changing density of the words over a steady beat.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/42/97/aa/4297aae0-c997-12df-7d10-a14685cffcc6/mzaf_7566330534609965171.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E5%8F%AF%E6%84%9B%E5%A5%B3%E4%BA%BA/535790918?i=535791109&uo=4&app=itunes",
  }),
  selection("盖世英雄", {
    title: "花田错", duration: 228,
    storyCn: "跟住句尾的长音，听戏曲唱腔与 R&B 转音相遇的地方。",
    story: "Stay with the long vowels where operatic phrasing meets an R&B run.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1d/2b/d3/1d2bd340-2e7f-7eac-28d6-ef3badf5ea7f/mzaf_16313711200530441356.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E8%8A%B1%E7%94%B0%E9%8C%AF/1134353291?i=1134353770&uo=4&app=itunes",
  }),
  selection("爱爱爱", {
    title: "爱爱爱", duration: 213,
    storyCn: "只听短音之间的空隙，身体也会跟着打拍。",
    story: "Listen to the gaps between the short notes and feel where the bounce comes from.",
    neteaseSongId: 82453,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b8/bd/7e/b8bd7ee8-0e9d-566f-4cca-8bfe6e18fa75/mzaf_1453766286012772639.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E6%84%9B%E6%84%9B%E6%84%9B/220365864?i=220365871&uo=4&app=itunes",
  }),
  selection("David Tao", {
    title: "流沙", duration: 243,
    storyCn: "试着分辨主唱后面有几条人声在回答他。",
    story: "Try counting the voices answering the lead.",
    neteaseSongId: 150667,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5a/b2/b6/5ab2b625-9fd0-d42a-21b7-a98521b0be7a/mzaf_7229703037116237999.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E6%B5%81%E6%B2%99/1416149926?i=1416149940&uo=4&app=itunes",
  }),
  selection("范特西", {
    title: "爱在西元前", duration: 234,
    storyCn: "听主歌的密集咬字怎样让位给副歌的长音。",
    story: "Hear the dense verse give way to long, open notes.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/57/b1/0457b1cf-eddf-e2af-a4a0-53544f0f1118/mzaf_17009623038916082523.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E6%84%9B%E5%9C%A8%E8%A5%BF%E5%85%83%E5%89%8D/535739206?i=535739349&uo=4&app=itunes",
  }),
  selection("唯一", {
    title: "唯一", duration: 263,
    storyCn: "从钢琴的落点听起，留意人声升高时气息的变化。",
    story: "Start with the piano and follow the breath as the vocal climbs.",
    neteaseSongId: 27483167,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/a4/ad/22a4ada5-28c2-b268-68e6-37749c342824/mzaf_9945423435927691624.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E5%94%AF%E4%B8%80/312506816?i=312506885&uo=4&app=itunes",
  }),
  selection("第二天堂", {
    title: "江南", duration: 268,
    storyCn: "试着用手指敲出叠字的节奏，再和鼓点对照。",
    story: "Tap the repeated syllables against the drum pattern.",
    neteaseSongId: 108914,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0d/0a/1f/0d0a1f64-1faa-01a3-6b82-3f71c7f1ad53/mzaf_6171234305789252058.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E6%B1%9F%E5%8D%97/1071753622?i=1071753628&uo=4&app=itunes",
  }),
  selection("黑色柳丁", {
    title: "Melody", duration: 269,
    storyCn: "同一个名字一次次出现，听每一次起音的轻重。",
    story: "Notice how the attack changes each time the name returns.",
    neteaseSongId: 150563,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/10/c9/e1/10c9e1e8-3b60-24ab-b66d-0304e547c979/mzaf_6531172121075294780.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/melody/914664926?i=914664940&uo=4&app=itunes",
  }),
  selection("八度空间", {
    title: "半岛铁盒", duration: 317,
    storyCn: "跟着主唱从说话般的节奏走进反复盘旋的副歌。",
    story: "Follow the conversational verse into the circling hook.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5d/49/2d/5d492d71-e1df-f87c-a217-1f5a46793c50/mzaf_15710362005868192426.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E5%8D%8A%E5%B3%B6%E9%90%B5%E7%9B%92/536161722?i=536162079&uo=4&app=itunes",
  }),
  selection("心中的日月", {
    title: "爱错", duration: 239,
    storyCn: "听副歌里逐渐叠起的人声，找到主唱身后的第二条线。",
    story: "Pick out the second vocal line in the rising chorus.",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ce/56/e0/ce56e06c-498b-b424-a7b6-079ebd0154c6/mzaf_9100749884298557907.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E6%84%9B%E9%8C%AF/1134344345?i=1134344911&uo=4&app=itunes",
  }),
  selection("橙月", {
    title: "三人游", duration: 237,
    storyCn: "别急着等下一句，听停顿里伴奏还在做什么。",
    story: "Stay with the accompaniment in the pauses between lines.",
    neteaseSongId: 82190,
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/aa/d1/14aad152-95ef-1471-6e48-a7caf5821b86/mzaf_15862597828067538398.plus.aac.p.m4a",
    storeUrl: "https://music.apple.com/tw/album/%E4%B8%89%E4%BA%BA%E9%81%8A/313404785?i=313404860&uo=4&app=itunes",
  }),
];

export const RNB_ARTISTS: Record<string, ArtistProfile> = {
  "陶喆": {
    name: "陶喆", alias: "David Tao", records: ["I'm O.K.", "David Tao", "黑色柳丁"],
    bioCn: "陶喆把录音室也当成一件乐器。木吉他、节奏蓝调的唱法和层层叠录的人声，构成了他早期唱片里亲密的空间。",
    bio: "Tao treats the studio as an instrument. Acoustic guitar, R&B phrasing and stacked voices give his early records an intimate scale.",
  },
  "周杰伦": {
    name: "周杰伦", alias: "Jay Chou", records: ["Jay", "范特西", "八度空间"],
    bioCn: "周杰伦常把环境声、对白和旋律写进同一首歌。这里选了前三张专辑各一首，听他的中文咬字如何穿过节拍。",
    bio: "Chou mixes location sounds and dialogue into his songs. One cut from each of his first three albums traces the way his Mandarin moves against a beat.",
  },
  "王力宏": {
    name: "王力宏", alias: "Leehom Wang", records: ["盖世英雄", "唯一", "心中的日月"],
    bioCn: "王力宏在钢琴情歌和节奏蓝调之间穿梭，也把戏曲的唱腔带进流行音乐。这里从《唯一》一路听到《花田错》。",
    bio: "Wang moves between piano ballads and R&B, drawing the inflections of Chinese opera into pop. Follow that path from 唯一 to 花田错.",
  },
  "方大同": {
    name: "方大同", alias: "Khalil Fong", records: ["爱爱爱", "橙月"],
    bioCn: "方大同是创作歌手，也是制作人。他把灵魂乐的切分藏进轻声唱出的中文短句里，吉他和人声常常像在接话。",
    bio: "The singer and producer tucked soul syncopation into softly sung Mandarin phrases, trading short replies with his guitar.",
  },
  "林俊杰": {
    name: "林俊杰", alias: "JJ Lin", records: ["第二天堂"],
    bioCn: "新加坡创作歌手林俊杰擅长在清晰的旋律里安排细密的转音。听《江南》时，可以留意他怎样把连续的短字唱成一条长线。",
    bio: "The Singaporean songwriter places intricate runs inside clear pop melodies. In 江南 he links clusters of short syllables into one long arc.",
  },
};
