# 港式 MBTI · 廣東話性格測試

港式情境 × 廣東話 16 型人格測試 PWA（60 題），連 16 型性格百科、相處／拍拖分析、語音朗讀、離線可用。

- **Live**：<https://fung2222.github.io/hk-mbti/>
- **版本**：`VERSION`（現時 2.1.0）｜**Play**：`com.fung2222.hkmbti`（TWA，見 `store-listing/`）
- **技術**：單一 `index.html` SPA + `data.js`／`social.js`／`voice-data.js`；GitHub Pages；Service Worker 離線＋即時更新

## 品牌

- 名稱：**港式 MBTI**（header／manifest `short_name`）／「港式 MBTI · 廣東話 16 型人格測試」（manifest `name`、Play 標題）
- 圖示：`icon-192.png`、`icon-512.png`、`icon-maskable-192.png`、`icon-maskable.png`、`favicon.png`、`apple-touch-icon.png`（同一套「港」字深藍底品牌）
- 主題色 `#1E2A3B`

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 主 SPA（測驗、16 型、結果、相處／拍拖、設定）|
| `record.html` `stats.html` `privacy.html` | 獨立頁（紀錄／統計／私隱）|
| `data.js` `social.js` `voice-data.js` `pair-data.js` | 題庫＋型格資料／場景／預錄語音／配對 |
| `sw.js` `manifest.json` `icon-*.png` | PWA |
| `tools/` | 測試（jsdom）＋檢查腳本＋`tools/ship.sh` 出貨閘 |
| `docs/` | 交接、上架清單、AI 審核紀錄 |
| `store-listing/` | Google Play 上架文案／素材 |

## 文件（現行）

1. [`docs/HANDOVER.md`](docs/HANDOVER.md) — **總交接（先讀）**：現況、已完成、未完成、陷阱、驗證
2. [`AGENTS.md`](AGENTS.md) — 30 秒版規則（鐵律、出貨閘、禁字）
3. [`docs/DESKTOP-HANDOFF.md`](docs/DESKTOP-HANDOFF.md) — 桌面層／平板／衛星頁做法同坑
4. [`docs/LAUNCH-FINAL-2026-10-13.md`](docs/LAUNCH-FINAL-2026-10-13.md) — 上架未完成總清單（開放事項唯一來源）
5. [`docs/AI-REVIEW-PROMPT.md`](docs/AI-REVIEW-PROMPT.md)＋[`docs/AI-REVIEWS-LOG.md`](docs/AI-REVIEWS-LOG.md) — 第三方 AI 報告覆核流程／紀錄
6. [`docs/FREE-VS-PAID.md`](docs/FREE-VS-PAID.md)、[`docs/PREMIUM-CONTENT-PLAN.md`](docs/PREMIUM-CONTENT-PLAN.md) — 免費／付費界線、Play Billing 計劃
7. [`docs/AI-HANDOFF-v2.1.0.md`](docs/AI-HANDOFF-v2.1.0.md) — 學生／在職分流規格
8. [`docs/freeze-log.md`](docs/freeze-log.md) — 每次 freeze 一行紀錄

## 即時更新規則（同其他 fung2222.github.io 站一致）

`sw.js`：HTML／JS／CSS 全部 **network-first ＋ `cache:"reload"`**；install 逐個 `fetch({cache:"reload"})+put`（唔用 `c.add()`）；`skipWaiting()`＋`clients.claim()`；activate 只清 `hk-mbti-` 前綴舊 cache。改完 push，正常刷新一次就見新版。
**出貨只准 `sh tools/ship.sh "msg"`**（11 套閘全綠才 push；live md5 自動核對）。

## 本機測試

```bash
export NODE_PATH=$PWD/tools/ui/node_modules
python3 tools/preflight.py                # 版本一致／禁字／PWA 標準／onclick 有定義
sh tools/ship.sh "msg"                    # 全套 11 閘（快閘 + 慢閘），唔用 SHIP_DRY 會 commit + push
node tools/ui/run.sh                      # jsdom UI 全套（29 檔）
```
