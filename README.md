# Chill FM

[Showcase 展示主页](https://everglowwwww.github.io/AI-FM/showcase/) · [进入电台](https://everglowwwww.github.io/AI-FM/) · [展示页说明](docs/PORTFOLIO.md)

Chill FM 是一台四频道复古网络电台。转动调频指针选一首歌，翻开唱片读手记，再从音乐人档案里找下一首。站内收录 43 首作品、47 张唱片和 26 份音乐人档案，每首可试听约 30 秒。

**项目来源**　本项目 Fork 自 [ryanyeong / MyChill](https://github.com/ryanyeong/MyChill)。我在原作的代码和视觉设计上，重新设计了选歌、试听和阅读唱片的流程。

[![Chill FM 概念封面，红色收音机与 Nujabes 的《Modal Soul》](showcase/media/01-radio.webp)](https://everglowwwww.github.io/AI-FM/showcase/)

[FM 88.5 Jazz Hip-Hop](https://everglowwwww.github.io/AI-FM/) · [FM 92.7 City Pop](https://everglowwwww.github.io/AI-FM/?station=city) · [FM 96.9 古典乐](https://everglowwwww.github.io/AI-FM/?station=classical) · [FM 101.1 华语 R&B](https://everglowwwww.github.io/AI-FM/?station=rnb)

## 从 MyChill 到这一版

**沿用原作**　红色收音机开场、点阵时钟、封面滚动、音乐人资料和 3D 唱片堆都来自 [MyChill 的原版实现](https://github.com/ryanyeong/MyChill/tree/0d9c2ea8fb426d6afc494cf9932b8e68f7623f18)。FM 88.5 也保留了原作者挑选的 11 首 Jazz Hip-Hop 曲目和顺序。

**我的设计与开发**　我想让听众听到喜欢的片段时，能顺着这首歌继续探索。比如，试听《Feather》时点开 Nujabes 的档案，翻到《Luv(sic) Hexalogy》，再从内页点《Luv(sic) pt2》回到电台试听、收藏。

- **选台**　我策划了 City Pop、古典乐和华语 R&B 三个新频道，重新排布播放台，加入可拖动的 [FM 刻度](src/components/Tuner.tsx)。切回某个频道时，仍能找到上次选中的歌和唱片。
- **试听与收藏**　我将 YouTube 播放换成 [iTunes 音频试听](src/lib/useRadioPlayer.ts)，为部分曲目补上网易云音乐入口，四台共用一份本机收藏。我也移除了 AI 问答和后端服务，让整个项目可以在 GitHub Pages 上运行。
- **翻唱片**　我重做了[音乐人档案](src/components/ArtistPanel.tsx)和[唱片内页](3d-album-stack/src/App.tsx)，补充了选曲手记。为解决封面已经滚到下一张、选中项仍停在上一张的问题，我调整了[滚动停止时的选中逻辑](src/lib/recordSnap.ts)。
- **展示与实录**　我为这一版制作了[独立展示主页](https://everglowwwww.github.io/AI-FM/showcase/)、20 秒宣传片和 43 秒操作实录。上方首图是根据产品视觉用 AI 辅助生成的概念图。实际界面可查看[电台截图](showcase/media/02-feather.webp)和[唱片内页截图](showcase/media/06-liner-notes.webp)。

歌曲、录音、专辑原封面和音乐人照片均为第三方作品。感谢 ryanyeong 提供项目基础，也感谢参与这些音乐作品的创作者。

[对照原版与本版代码](https://github.com/everglowwwww/AI-FM/compare/0d9c2ea8fb426d6afc494cf9932b8e68f7623f18...2564ccdb031a639c5e020c51124d1796f5d2b43b) · [试听来源与版本核对](docs/AUDIO_SOURCE_AUDIT.md) · [展示素材说明](docs/PORTFOLIO.md)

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
