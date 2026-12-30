# 港式 MBTI · 廣東話性格測試

港式情境 × 廣東話 16 型人格測試 PWA（10／30／60 題），連 16 型百科、相處／拍拖分析、語音朗讀、分享卡同離線支援。

- **Live**：<https://fung2222.github.io/hk-mbti/>
- **版本**：2.1.0（以 `VERSION` 為準）
- **Play**：`com.fung2222.hkmbti`（TWA；現行文案同素材見 `store-listing/`）
- **技術**：單一 `index.html` SPA＋原生 JavaScript 資料檔；GitHub Pages；Service Worker

## 品牌

- 名稱：**港式 MBTI**（header／manifest `short_name`）／「港式 MBTI · 廣東話 16 型人格測試」（manifest `name`）
- 圖示：`icon-192.png`、`icon-512.png`、`icon-maskable-192.png`、`icon-maskable.png`、`favicon.png`、`apple-touch-icon.png`
- 主題色：`#1E2A3B`
- 設計：少卡框、細分隔線、大字、留空；手機 `<768` 排版唔准郁；唔准加 emoji

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 主 SPA（測驗、16 型、結果、相處／拍拖、設定） |
| `record.html` `stats.html` `privacy.html` | 紀錄／統計／私隱獨立頁 |
| `data.js` `social.js` `voice-data.js` `pair-data.js` | 題庫＋型格資料／場景／預錄語音／配對 |
| `premium-data.js` `type-arts.js` `type-icons.js` | 深入分析／類型視覺資料 |
| `sw.js` `manifest.json` `offline.html` `icon-*.png` | PWA |
| `audio/` `tools/voice-manifest.json` | 793 段粵語預錄音頻同清單 |
| `tools/` | 出貨閘、正式測試、視覺審計；`tools/ship.sh` 係唯一出貨入口 |
| `docs/` | 現行交接同免費／付費規則 |
| `store-listing/` | Google Play 現行文案、Data safety 同素材 |

## 文件（現行）

1. [`docs/HANDOVER.md`](docs/HANDOVER.md) — **總交接（先讀）**：現況、未完成、陷阱、驗證、清理記錄
2. [`AGENTS.md`](AGENTS.md) — 30 秒規則：手機紅線、出貨閘、禁字
3. [`docs/DESKTOP-HANDOFF.md`](docs/DESKTOP-HANDOFF.md) — 桌面／平板／衛星頁做法
4. [`docs/FREE-VS-PAID.md`](docs/FREE-VS-PAID.md) — 免費／付費界線、配對同 Billing 規則
5. [`store-listing/README.md`](store-listing/README.md) — Play Console 文案同素材索引

歷史報告唔再獨立保留；需要時用 `git log` 查。

## 本機預覽

```bash
npm install
npm run dev
```

`npm run dev` 用 Vite；網站本身仍然係靜態 PWA，唔需要 build 或後端。

## 測試同出貨

```bash
export NODE_PATH="$PWD/tools/ui/node_modules"
export CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"
export PWPY=python

python3 tools/preflight.py
sh tools/ui/run.sh
SHIP_DRY=1 sh tools/ship.sh x       # 11 組閘乾跑
sh tools/ship.sh "msg"             # 全綠先 commit＋push＋核對 live md5
```

Windows Git Bash 用以上 `CHROME`／`PWPY`；其他系統改成實際 Chrome 同 Python 路徑。改過桌面層，另外跑：

```bash
python tools/mobile_zero_impact.py
```

## 即時更新規則

`sw.js`：HTML／JS／CSS 全部 **network-first＋`cache:"reload"`**；install 逐個 `fetch({cache:"reload"})+put`；`skipWaiting()`＋`clients.claim()`；activate 只清 `hk-mbti-` 前綴舊 cache。改完 push，正常刷新一次就見新版。
