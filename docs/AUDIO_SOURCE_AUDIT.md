# 国内音源核对

## 2026-12-18 当前纯音频演示版

- 保留 11 首歌名、艺人和曲序。站内仅播放 iTunes 美区目录返回的官方试听音频。每首的 previewUrl 和商店链接见 src/data/musicLibrary.ts。外部链接可能变更。Mass Appeal 的目录版本标为 cleaned。
- 在本机浏览器逐首点播，11 首均有播放事件和进度推进，媒体时长约 30 秒，包括 Respiration。试听结束后停止。已检查暂停、拖动进度、调节音量、跨页继续播放、桌面和手机布局。未逐首听完或验证中国大陆直连网络。
- 试听用于介绍当前歌曲和音乐人，保留商店入口和来源说明，不下载、缓存或代理音频。参见 [Apple 目录与试听说明](https://performance-partners.apple.com/search-api)。已移除视频播放器，未采用隐藏视频播放音频的方式，参见 [YouTube 开发者政策](https://developers.google.com/youtube/terms/developer-policies)。
- 网易云保留为站外入口，版本与可播性仍有下文记录的限制。

## 2026-12-18 历史视频方案（已移除）

保留原 11 首歌的名称、艺人和顺序。YouTube 改用可见控件。下列 4 首更换了同名来源，视频版、专辑版及剪辑时长可能不同。

| 曲目 | 旧视频 ID | 当前来源 |
| --- | --- | --- |
| Luv(sic) pt4 | iKPITQ5Y1-M | [Nujabes](https://www.youtube.com/watch?v=zq-lIBwhWLk) |
| Luv(sic) Grand Finale | 7NYhGM4qoPc | [Nujabes](https://www.youtube.com/watch?v=5LpDNMbG1Jg) |
| Electric Relaxation | WHRnvjCkTsw | [Midnight Marauders](https://www.youtube.com/watch?v=B2kWufDC3Bc) |
| Mass Appeal | y9lNbNGbo24 | [Hard To Earn](https://www.youtube.com/watch?v=mEgTtsHUnrQ) |

- 本机浏览器逐首核对了 YouTube 标题、播放事件与进度。当前 11 首均至少观察到一次进度推进。Mass Appeal 重测发生缓冲超时，已验证可手动选择 Apple 试听。
- 前 10 首的 Apple Music 中国区页面与官方嵌入控件均匹配歌曲和艺人，未登录逐首点击后，30 秒试听进度开始推进。具体 ID 见 src/data/musicLibrary.ts。Respiration 的两个候选页面返回 404，保留 YouTube 与网易云入口。
- 模拟阻止 YouTube 脚本时，Feather 自动显示备用试听入口，手动点击后计时推进。此测试未证明大陆网络可用性。未录音、未将所有歌曲完整播到结束。
- 平台说明见 [Apple Music 官方播放器](https://artists.apple.com/support/1117-apple-music-marketing-tools) 与 [YouTube 嵌入要求](https://developers.google.com/youtube/terms/required-minimum-functionality)。

## 2026-12-16 网易云目录记录（历史基线）

用户已确认“尽量保留原曲，接受部分歌曲跳转官方平台播放”。本轮保留全部 11 首，为每首加入对应的网易云歌曲页面入口：首页和 3D 页小播放器随选曲更新链接。国内平台的实际播放及登录/会员条件仍未验证；没有新增站内国内音频流。

## 逐曲目录候选

通过网易云的公开目录查询取得歌曲名称、艺人、专辑与时长；没有获取音频。原始核对记录在 [JSON 文件](research/2026-12-16-netease-catalog.json)。

以下 11 项都只是歌曲/艺人候选，不代表已确认同一录音、站外完整播放或使用范围。当前数据中的时长也不能直接视为最终录音依据。

| 现有歌曲 | 目录候选 ID | 候选时长 | 当前时长 | 当前结论 |
| --- | --- | --- | --- | --- |
| Nujabes — Feather | 22821099 | 2:55 | 2:58 | 目录匹配；播放待验证 |
| Nujabes — Luv(sic) | 39324826 | 4:49 | 4:46 | 目录匹配；播放待验证 |
| Nujabes — Luv(sic) pt2 | 39324827 | 4:35 | 4:31 | 目录匹配；播放待验证 |
| Nujabes — Luv(sic) pt3 | 39324828 | 6:14 | 5:37 | 时长不同，需核对录音版本 |
| Nujabes — Luv(sic) pt4 | 39324829 | 5:12 | 5:12 | 目录匹配；播放待验证 |
| Nujabes — Luv(sic) pt5 | 39324830 | 5:49 | 5:50 | 目录匹配；播放待验证 |
| Nujabes — Luv(sic) Grand Finale | 39324831 | 5:16 | 4:42 | 时长不同，需核对录音版本 |
| A Tribe Called Quest — Electric Relaxation | 16330812 | 4:03 | 3:46 | 时长不同，需核对录音版本 |
| Digable Planets — Rebirth of Slick | 17433970 | 4:21 | 4:21 | 目录匹配；播放待验证 |
| Gang Starr — Mass Appeal | 18055577 | 3:41 | 3:41 | 目录匹配；播放待验证 |
| Black Star — Respiration | 16823552 | 6:05 | 6:06 | 目录匹配；播放待验证 |

## 已确认的接入限制

- 网易云官方页面验证被当前浏览工具的站点安全策略阻止。目录查询成功不代表已完成播放器或国内网络验证。
- QQ 音乐官方 OpenAPI 文档要求商务接入及应用审核，并说明暂不支持个人开发者申请接入。该接口目前不是可以直接启用的个人接入选项。
- QQ 官方文档要求服务端保护 `app_key`，且不允许合作方服务端缓存其播放链接和播放文件。
- 本轮插件目录未提供可用的网易云/QQ 音乐接入工具。

QQ 文档来源：[OpenAPI 方案概述](https://y.qq.com/music_developer/#/docs/openapi#/overview)，2026-12-16 查阅。
