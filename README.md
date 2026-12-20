# Chill FM

[Showcase 展示主页](https://everglowwwww.github.io/AI-FM/showcase/) · [进入电台](https://everglowwwww.github.io/AI-FM/) · [展示页说明](docs/PORTFOLIO.md)

[FM 88.5 Jazz Hip-Hop](https://everglowwwww.github.io/AI-FM/) · [FM 92.7 City Pop](https://everglowwwww.github.io/AI-FM/?station=city) · [FM 96.9 古典乐](https://everglowwwww.github.io/AI-FM/?station=classical) · [FM 101.1 华语 R&B](https://everglowwwww.github.io/AI-FM/?station=rnb)

Chill FM 是一台四频道复古网络电台。你可以从一首歌出发，翻开它所在的唱片，读一段音乐人的故事，再带着另一首歌回到电台。这里收录了 43 首作品、47 张唱片和 26 份音乐人档案。每首作品可试听约 30 秒。

## 项目来源与个人贡献

我从 [ryanyeong 的 MyChill](https://github.com/ryanyeong/MyChill) Fork 了这个项目，在原有代码和视觉设计上做了二次设计与开发。感谢原作者 ryanyeong。点击红色收音机开机、看点阵时钟、滚动封面和翻阅 3D 唱片堆，这些体验在[原版代码](https://github.com/ryanyeong/MyChill/tree/0d9c2ea8fb426d6afc494cf9932b8e68f7623f18)中就已存在。我也保留了原有的 11 首 Jazz Hip-Hop 选曲和曲序。

我想让听众能顺着一首喜欢的歌，找到下一张想听的唱片。以 Nujabes 为例，试听《Feather》时可以点开音乐人档案，找到《Luv(sic) Hexalogy》，从内页选《Luv(sic) pt2》回到电台试听，再把它加入收藏。

| 部分 | 原作基础 | 我在这一版的设计与实现 |
| --- | --- | --- |
| 电台与选曲 | 复古机身、点阵屏、爵士嘻哈歌单 | 重新排布开场与播放台，加入 [FM 调频刻度](src/components/Tuner.tsx)，策划 City Pop、古典乐和华语 R&B 三个新频道。换台后各自保留选曲和唱片位置。 |
| 试听与收藏 | YouTube 播放、AI 问答 | 改用 [iTunes 音频试听](src/lib/useRadioPlayer.ts)，为部分歌曲匹配网易云入口，加入跨频道本机收藏。移除 AI 问答及服务端依赖，浏览器可直接运行。 |
| 唱片与档案 | 音乐人资料、3D 堆叠与展开动效 | 重新设计[唱片内页](3d-album-stack/src/App.tsx)和[音乐人档案](src/components/ArtistPanel.tsx)，补充选曲手记。滚动停稳时选中居中的唱片，阅读时保留当前试听进度。 |
| 作品展示 | 本版新增 | 制作[独立展示主页](showcase/)、宣传片和带中文字幕的操作实录。访客可先试调频道，再进入对应电台。 |

[查看从原版到展示主页首版的代码差异](https://github.com/everglowwwww/AI-FM/compare/0d9c2ea8fb426d6afc494cf9932b8e68f7623f18...2564ccdb031a639c5e020c51124d1796f5d2b43b) · [展示素材与实录说明](docs/PORTFOLIO.md)

歌曲、录音、唱片封面和音乐人图片由各自的创作者提供或发布，不计入我的原创作品。试听版本与平台链接的核对过程见[音源记录](docs/AUDIO_SOURCE_AUDIT.md)。

## 本地运行

```bash
npm install
npm run build
npm run dev
```

电台在 http://localhost:3000/ ，展示主页在 http://localhost:3000/showcase/ 。首次运行和修改 3D workspace 后先构建，生成主应用使用的专辑页。

## 调频

- 点击屏幕上的频率、左右箭头或拖动指针切换频道。键盘聚焦刻度后可用方向键、Home 和 End 换台。播放中换台会开始另一台的试听，暂停时换台保持静音。每次换台从目标曲目的开头试听。
- 默认 FM 88.5 保留原有 11 首歌、5 组音乐人和 15 张唱片。FM 92.7 收录 12 首歌、8 组音乐人和 12 张唱片，以山下达郎的《Sync Of Summer》开场。
- FM 96.9 收录 8 首古典作品选段，前四首为《第二圆舞曲》、柴可夫斯基第一钢琴协奏曲第一乐章、《我的祖国》之《伏尔塔瓦河》、拉赫玛尼诺夫第二钢琴协奏曲第一乐章。古典唱片以选曲或专辑简称展示，年份为平台曲目日期的年份，演出阵容见内页。
- FM 101.1 收录陶喆、周杰伦、王力宏、方大同和林俊杰的 12 首华语 R&B。
- 当前页面内分别记住各台上次选择的歌曲和浏览的唱片。四个频道共用收藏，点选其他台的收藏会自动换台。地址栏可复制当前频道链接。

## 收听与收藏

- 首次打开默认深色。点击电台屏幕左下角或唱片馆右上角的日月图标切换主题。开场、电台、音乐人档案和唱片馆共用选择，浏览器允许本地存储时会记住偏好。
- 点击收音机试听所在频道的第一首歌。四个频道均使用 iTunes 官方音频片段，实测每首约 30 秒。结束后可重播或手动切歌。桌面端上下滚动右侧封面，手机端左右滑动顶部封面即可切歌。
- 点击当前封面，40 首作品可直达对应的唱片预览，其余 3 首会打开音乐故事。点击音乐人姓名打开 26 份音乐人档案之一，可直接试听收录曲目或跳到相关唱片。关联作品也包括合作音乐人的唱片，署名以唱片为准。
- 点击电台底部的「进入 3D 唱片馆」浏览唱片。滚轮、上下拖动或方向键可循环翻阅当前频道的唱片。点击旁边的封套会选中它，点击中央封面或按 Enter 阅读，按 Esc 返回原位。当前试听在切页时继续至片段结束，暂停状态也会保留。点击左上角「返回电台」控制播放或收藏。试听失败可再次点播放重试。站内不需要连接 YouTube。
- 机身下方保留 iTunes 来源及商店链接。已匹配的网易云音乐歌曲链接位于「音乐故事」。打开外链会暂停试听。完整版、录音版本、地区与账号限制取决于平台。尚未在中国大陆无代理网络逐首验证。
- 从电台底部进入时可回到上次浏览的唱片，切歌后优先定位到对应唱片。唱片内页以封面和手记开篇，可用顶部按钮或键盘左右键循环翻阅，带箭头的音乐人名字可打开档案。在有对应曲目的唱片内页中，点「回电台试听」下的曲名即可返回电台播放。
- 歌曲音频均由平台提供。本站不下载、缓存或代理音频。
- 爱心保存到此浏览器的 localStorage。收藏筛选不改变原队列顺序。禁用持久化时收藏仅在当前页面生效。

## 检查与发布

```bash
npm run lint
npm run lint:stack
npm run build
git diff --check
```

构建产物包含电台、展示主页和 3D 唱片馆，均使用相对路径。发布时将 `dist/` 内容与空的 `.nojekyll` 文件放入 `gh-pages` 分支根目录。GitHub Pages 从该分支根目录读取，`main` 的源代码变更不会自动发布。

- [演示范围](docs/PRODUCT_BRIEF.md)
- [音源核对和实测](docs/AUDIO_SOURCE_AUDIT.md)
- [项目架构](docs/ARCHITECTURE.md)
- [协作说明](AGENTS.md)
