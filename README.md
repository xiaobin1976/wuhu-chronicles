# 《神州陆沉：烽火录》 (`wuhu-chronicles`)

> **在线试玩（GitHub Pages）**：https://xiaobin1976.github.io/wuhu-chronicles/  
> **离线单文件下载（Releases）**：https://github.com/xiaobin1976/wuhu-chronicles/releases/latest  
> **作者主页与开发随笔**：https://www.xiaobinai.com/works/wuhu-chronicles/

以两晋南北朝“五胡乱华”（永嘉五年至冉魏廉台决战，公元 311—352 年）为历史背景的 **3D 高低差立体沙盘 × 古卷黑白朱砂水墨横版决斗** 策略战棋游戏（v12.0）。

我是一名 1976 年生人，少年时从红白机一路玩到世嘉 MD《忍者武雷传说》与早期 PC 战棋。这款作品一方面致敬当年那种走位、地形与生死抉择的战棋味道，另一方面结合多轮实机调优与水墨美学改造，演化到目前的 v12.0 完整版本。

## 实机画面预览

| 主封面与水墨选单 | 九州山河舆图（36 卷 · 5 大篇章） |
|---|---|
| ![标题主屏](docs/screenshots/01-title.png) | ![九州舆图](docs/screenshots/02-world-map.png) |

| 3D 高低差立体沙盘对战 | 古卷黑白朱砂水墨横版交锋 |
|---|---|
| ![3D立体沙盘](docs/screenshots/03-battle-3d.png) | ![水墨横版死斗](docs/screenshots/04-ink-duel.png) |

## 核心玩法与工程特性（v12.0）

- **36 卷五大历史篇章（含 14 座机关奇关）**：从序章洛阳演武、祖逖渡江、刘琨晋阳雪夜，到二十九年后成年冉闵与李农廉台血战，严格遵循历史时间线与人物生死/离队状态机（`syncRosterForChapter`），离队老将装备自动传承归库。
- **Three.js 3D 高低差沙盘与立体战术机制**：11 类地形（黄土、密林、寒水、渡桥、营寨、城垣高地、烽火台、焦土、猛火油坛、奇门雷坛、军粮辎重），支持 Q/E 90° 视角旋转、ZOC 阻挡、前后夹击、友军合围、盾阵相护、亲卫护驾结界与 5 种真群攻几何阵型。
- **十二大主题 × 四层视差古卷水墨战斗剧场**：结合《浪客行》枯笔水墨人物原画与四边 BFS 泛洪抠图管线（`inkAssetCache.js`），按战场地形与篇章切换 12 套预烘焙远中近四层视差古战场，并配有全屏【天命无双】超绝特写与 Sub-Bass 程序化古乐/音效。
- **六阶职业变身树 × 百兵神机阁（100 件神兵宝甲）**：8 名历史名将各有 5 式三阶成长武学与 6 阶外观/属性转职；100 种手绘图标装备按刀剑、枪槊、戟斧锤、弓弩、短刃、法器、甲马兵书分类，换武器同步改变攻速倍率、3D 模型与专属【器魂绝技】。
- **完整设计复盘沉淀**：仓库 [`knowledge_base/`](knowledge_base/) 保留了策划案、五胡乱华历史考据、渲染管线文档以及“70 次无限劈雷 `hitstop` 死循环”与高刷屏变速 Bug 的根因复盘。

## 快速运行方式

### 方式 A：直接在线试玩（推荐）
打开 GitHub Pages 即可免安装直接游玩：  
https://xiaobin1976.github.io/wuhu-chronicles/

### 方式 B：离线单文件便携版（双击即玩）
下载仓库 [`dist/wuhu_chronicles_standalone.html`](dist/wuhu_chronicles_standalone.html) 或前往 [Releases](https://github.com/xiaobin1976/wuhu-chronicles/releases/latest) 获取单文件 HTML，用任意现代浏览器（Chrome / Edge / Firefox / Safari）直接打开即可。

### 方式 C：本地源码运行与重新打包
由于浏览器安全策略限制 `file://` 直接对本地图片执行 `canvas.getImageData` 泛洪抠图，修改 `src/` 或 `assets/` 后请通过本地静态服务器运行：

```bash
python -m http.server 8080
# 浏览器打开 http://localhost:8080/index.html
```

修改后可执行脚本重新打包单文件离线版（需 `Pillow`）：

```bash
python scripts/build_standalone.py
```

## 目录结构

```text
wuhu-chronicles/
├── index.html                                  # 模块化 Web 入口（GitHub Pages 根页面）
├── LICENSE                                     # MIT 开源协议
├── dist/wuhu_chronicles_standalone.html        # 单文件便携离线版（约 1.09 MB）
├── src/
│   ├── styles/main.css                         # 黑金金石 UI 主题样式
│   ├── data/                                   # 100件神兵、6阶转职树、8名将与36关战役数据
│   ├── audio/soundEngine.js                    # Web Audio 五声古乐循环与冷兵器音效合成
│   ├── graphics/                               # 水墨抠图缓存、Three.js 3D 沙盘、四层视差横版剧场
│   └── core/battleController.js                # 战棋寻路/ZOC、伤害推演、战术AI与军帐主控
├── assets/                                     # 主视觉、人物写实肖像与黑白水墨侧面全身原画
├── scripts/build_standalone.py                 # 单文件编译压缩打包脚本
├── docs/screenshots/                           # 实机画面截图
└── knowledge_base/                             # GDD、历史考据、技术架构与 Bug 复盘日志
```

## 开源协议

本项目源码与工程文档采用 [MIT License](LICENSE) 开源，欢迎下载试玩与二次开发。
