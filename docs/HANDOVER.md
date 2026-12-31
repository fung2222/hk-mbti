# 港式 MBTI — 交接總文件（單一入口）

> 更新：2026-12-31 · 版本 **2.1.0** · branch `main`
> 任何 AI／開發者接手，先讀本文，再按需要讀 `AGENTS.md` 同 `docs/DESKTOP-HANDOFF.md`。
> 現況同未完成事項以本文為準；歷史細節用 `git log` 查，唔再另存一批過時報告。

---

## 1. 現況

港式 MBTI 係廣東話 16 型人格測試 PWA，網站同 Google Play TWA 已正式推出。手機版（`<768`）係穩定底線，唔准郁；最近一輪只優化桌面／平板排版、文件同維護工具。

| 項目 | 值 |
|---|---|
| Live | <https://fung2222.github.io/hk-mbti/> |
| Repo | <https://github.com/fung2222/hk-mbti>（`main`） |
| 版本 | `VERSION`／`manifest.json` = 2.1.0；`sw.js` CACHE = `hk-mbti-v2.1.0` |
| Play 套件 | `com.fung2222.hkmbti` |
| 商店標題 | 港式 MBTI · 廣東話 16型人格測試（2026-12-22 repo 記錄已送審；唔好改成淨「16型人格測試」） |
| 聯絡／登入 | fung22222@gmail.com |
| 技術 | 單一 `index.html` SPA＋`record.html`／`stats.html`／`privacy.html`；GitHub Pages＋Service Worker |
| 最近 UI 出貨 | 桌面結果頁三欄＋分享流程（本輪；commit 以 `git log` 為準） |

### 最近驗收（2026-12-31）

- 本輪 11 組出貨閘全綠；30 個 jsdom UI 測試檔；分享流程 13／13；結果頁真 Chrome 聚焦檢查 18 項通過。
- 1024／1280／1440／1920 三欄、768 平板分行、日夜對比、下載、系統 PNG 分享、下載＋copy fallback、取消同錯誤回饋均實試；零 console error、零 404。
- 最新 commit 同 live md5 以出貨閘實際輸出為準，唔再喺文件預寫會過時嘅 hash。
- 手機 42 張像素圖尺寸完全一致；2 張分別有 2／13 個抗鋸齒 pixel 差異，逐點核實 RGB 只爭 1–2 級，冇位置或排版改變。

---

## 2. 產品同內容

- **三個版本**：生活版 60 題（主推、完整結果）／進階版 30 題（初步探索）／BB 版 10 題（娛樂體驗，唔強調準確度）。版本卡詳情喺桌面長開。
- **題庫**：109 題（E/I 19、S/N 20、T/F 19、J/P 31、T/A 20）；10／30／60 題分層抽樣，計分同題數有正式守門。
- **身份情境**：測試前 wizard 共 5 步，可揀學生／在職／兩者／略過。`Q_CONTEXT` 只換題目文字，分數向量、舊進度格式同結果結構不變。
- **結果**：分享卡（720×1280 PNG）、性格分析、個人報告、港人情境、朋友配對、深入分析 16 型 × 9 章（第 1 章免費）。
- **其他內容**：16 型百科、136 組配對、相處／拍拖攻略、計分方法同限制、私隱聲明。
- **粵語朗讀**：現行 `tools/voice-manifest.json` count = **793**，實際 MP3 亦係 793（`audio/q` 343、`audio/o` 446、`audio/l` 4），rate +15%。
- **私隱**：答案同紀錄只存本機；GoatCounter 只作匿名頁面瀏覽統計。唔好自行加 GA、帳號或後端。

---

## 3. 桌面／平板 UI（2026-12-31）

詳細做法見 `docs/DESKTOP-HANDOFF.md`，重點如下：

- 主頁維持 16 型橫向滑輪做視覺主角；新版減少卡框，改用細分隔線、淺藍綠分段、統一標題同較清楚嘅字級層級。
- 測試版本、港式日常情景、香港分佈同探索更多重新拉齊間距；日頭同黑夜模式都有對應補色。
- 答題同測前資料頁收返合適閱讀寬度；大桌面 `--dt-read` 最闊 840px，題目 26px、選項 18px。
- ≥1024 結果頁改成「分享卡預覽｜型號＋分享動作｜分析入口」三欄；分享動作直排為系統分享、下載、網址，成功／取消／fallback／錯誤都有即場回饋。手機三掣橫排同 720×1280 分享卡不變。
- 平板維持獨立排版，唔係放大的手機；結果頁／類型頁保留原有兩欄設計，頁尾評分連結同免責聲明已拆返獨立行，唔再同型號摘要重疊。
- 桌面內頁覆寫要用 `html.dt #app > section#test` 呢類完整 selector。舊 `html.dt #app > section:not(#home)` specificity 較高，單寫 `html.dt #test` 會輸。
- 手機 `<768` 冇改；桌面規則必須包 media query 並以 `html.dt` 開頭。

---

## 4. 商店同付款

- Play Billing 商品：`hkmbti_full_analysis_unlocked`，HK$18 一次性解鎖深入分析第 2–9 章。
- 2026-11-22 真機驗收 4/4：彈 Play 付款、買完即時解鎖、重裝恢復、退款後降回免費。呢輪 UI／清理冇再改 Billing。
- `restorePlayPurchases()` 查詢成功而 Play 表示冇擁有，先可以 `_setTierFree()`；查詢失敗（例如離線）要保持現狀，唔可以誤降級。
- 稅務 W-8BEN、15% 服務費層級、付款設定檔同銀行帳戶，按上一份已驗收記錄均已完成。
- Repo 記錄顯示商店標題、簡短說明同完整說明於 2026-12-22 更新；`store-listing/short-desc.txt` 記錄已發佈。最新 Console 狀態仍以 Roy 實際畫面為準。
- 現行商店素材：8 張 1170×2300 截圖（`01-hero.png` 至 `08-hub.png`，2026-12-31 由 live 站 390×767 @3x 重拍；已上載 Play、送審中）＋`feature-graphic-v2.png`。

---

## 5. 未完成（等 Roy 開口）

| # | 項目 | 狀態／備註 |
|---|---|---|
| 1 | Apple／iOS 上架 | **2026-12-31 Roy：暫緩，等佢有相／素材先再開**；完全未開始；repo 冇另行準備文件，唔好假裝已有 |
| 2 | 心理測量驗證 | **2026-12-31 Roy：暫緩，等人多啲先講（而家做唔到）**；認知訪談、item analysis、test-retest、因素結構屬長期工作；未有數據前唔可以聲稱「準確診斷／香港常模」 |
| 3 | 場景深化嘅收費定位 | 基本場景文章永久免費；深化版做唔做、點收費要 Roy 拍板，見 `docs/FREE-VS-PAID.md` |
| 4 | 商店截圖再更新 | 2026-12-31 已換 8 張 1170×2300 新截圖並送審（審核中）；將來手機 UI 再大改先重拍 |
| 5 | Data safety 覆核 | 將來加新 SDK、追蹤或 Billing 改動要再核；而家冇新增收集 |
| 6 | Service Worker 極端更新時序 | 一般更新同自癒已有守門；極端時序未有實例，唔急 |

**唔好做**：未經 Roy 同意，唔好 tag／backup／改商店正式資料／出新 AAB／改封測設定／改版本號。

---

## 6. 鐵律

1. **手機版 `<768` 任何排版都唔准郁。** 桌面規則一定要 `@media (min-width:…)`＋selector 以 `html.dt` 開頭；唯一例外係 `#dtNav,#dtHeroCta,#dtTypeRows,#dtFoot{display:none}`。
2. **黑夜變體**寫 `html.dt.dk`（dark-layer 入面可用 `html.dk.dt`）；淺底新規則要有對應 dark 覆蓋。
3. **`.hidden` 鐵律**：`#home` 同各 section 靠 `.hidden` 收埋；唔准無條件覆寫 `display`，真係要寫就加 `:not(.hidden)`。
4. **禁字**：emoji 同 `↔` 之類符號會被 preflight 拒絕；箭嘴用 `→`。
5. **版本一致**：`VERSION`／`manifest.json`／`sw.js` CACHE／`index.html` chrome 文字，以及 `privacy.html` 版本標示要齊。
6. **出貨只准** `sh tools/ship.sh "msg"`；唔准自己 `git push`。
7. **改過桌面層**要另外跑 `mobile_zero_impact.py`；Windows 42 張入面少量 1–8 pixel 浮動屬已知雜訊。
8. **jsdom** 用 `export NODE_PATH="$PWD/tools/ui/node_modules"`。
9. **外部 AI 報告**只係線索：逐項實測、分可採納／要 Roy 拍板／唔跟；唔可以憑評分或推測改架構。
10. **每次出貨後**更新本文或相關現行文件，唔好再開一次性 session 報告。

---

## 7. 本機驗證

Windows（Git Bash）：

```bash
cd <repo>
export NODE_PATH="$PWD/tools/ui/node_modules"
export CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"
export PWPY=python

python3 tools/preflight.py
node tools/question_audit.js
node tools/voice_test.js
SHIP_DRY=1 sh tools/ship.sh x       # 11 組閘乾跑
sh tools/ship.sh "msg"             # 正式出貨：commit＋push＋live md5 比對
python tools/mobile_zero_impact.py # 改桌面層必跑
```

其他環境按實際路徑設定 `CHROME` 同 `PWPY`。快速視覺審計：

```bash
python3 -m http.server 8765
python3 tools/audit_shots.py       # 首頁多個寬度
python3 tools/audit_inner.py       # 內頁
```

`tools/audit_shots.py` 輸出嘅 `shots/` 已 gitignore；驗證後唔好將截圖當項目檔提交。

---

## 8. 已知陷阱

- **CSS specificity**：`html.dt #app > section:not(#home)` 會贏 `html.dt #test`；內頁覆寫要帶返 `#app > section#…`。
- **版本卡 1024**：2 欄 × 2 行，等高斷言要逐行比，唔可以要求四張跨行等高。
- **答題節奏**：`selectOpt()` 有 280ms advancing 保護；自動化答題要等至少 400ms。
- **分享卡下載**：撳「儲存圖片」前要 `scrollIntoView`，否則細螢幕自動化可能撳唔到。
- **Service Worker**：HTML／JS／CSS network-first＋`cache:"reload"`；activate 只清 `hk-mbti-` 前綴舊 cache。換版要同步 CACHE 名。
- **語音**：改題目或情境文字後要補音檔，再跑 `question_audit.js` 同 `voice_test.js`。
- **衛星頁頂 bar**：popover 要 `flex:1 1 auto` 先推得右；record 768–1279 要收埋分隔線／清除掣，否則屈折。

---

## 9. 文件同工具地圖

**現行文件（只有呢啲係交接依據）**

- `AGENTS.md`：30 秒規則、出貨閘、禁字。
- `docs/HANDOVER.md`：本文，現況同未完成事項唯一來源。
- `docs/DESKTOP-HANDOFF.md`：桌面／平板／衛星頁做法同坑。
- `docs/FREE-VS-PAID.md`：免費／付費界線、配對同 Billing 規則。
- `store-listing/README.md`：Play Console 現行文案同素材索引。

**核心工具**

- `tools/ship.sh`：唯一出貨入口。
- `tools/ui/*_test.js`＋`tools/ui/run.sh`：正式 jsdom 回歸測試；`share_flow_test.js` 覆蓋系統 PNG 分享、下載＋copy fallback、取消、錯誤、live region 同防重複互動。
- `tools/ui/button_audit.js`：保留嘅手動診斷；2026-12-31 實跑四頁 280 個按鈕無錯。
- `tools/question_audit.js`、`voice_test.js`：題庫同語音守門。
- `tools/desktop_render_test.py`：真 Chrome 幾何。
- `tools/mobile_zero_impact.py`：手機像素零影響。
- `tools/audit_shots.py`、`audit_inner.py`：真瀏覽器視覺審計。

---

## 10. 2026-12-31 清理記錄

共刪 16 個已核實冗餘檔案：

- 工具 3 個：`build_desktop_demo.py`（輸出嘅 demo 早已廢棄）、`question_audit_detail.js`（寫死舊題號嘅一次性審計）、`ui/start_flow_probe.js`（停喺舊 4 步 wizard，唔再能完成正式開始流程）。
- 舊測試 4 個：`tests/` 全數失效；分別依賴已移除 DOM／舊函數寫法、舊分享卡座標，或強制 `user-scalable=no`（同現行可縮放設計相反）。有效覆蓋已喺 `tools/ui/`。
- 歷史文件 6 份：舊 launch 清單、v2.1.0 分流交接、AI 審核 prompt／log、freeze log、舊 premium 計劃。仍有效內容已并入本文或 `FREE-VS-PAID.md`。
- 商店舊計劃 3 份：`PHASE-LOG.md`、`privacy-url-strategy.md`、`aso-plan.md`；全部停喺已完成嘅封測／私隱 URL／ASO 階段。

保留全部 runtime 檔、題庫、16 型資料、793 段音頻、PWA 資產、圖示、商店必要資料、正式出貨閘同有效測試。

---

## 11. 下一位最快上手路線

1. 讀本文現況 → `git log --oneline -10` → 確認版本同 live 狀態。
2. 跑 `SHIP_DRY=1 sh tools/ship.sh x`，確認本機 11 閘全綠。
3. 改桌面前讀 `DESKTOP-HANDOFF.md`；改後跑閘＋`mobile_zero_impact`。
4. 改題目／情境後補語音，跑 `question_audit`＋`voice_test`。
5. 改付款前先讀本文第 4 節同 `FREE-VS-PAID.md`，特別留意還原購買同離線降級陷阱。
6. 出貨後簡短報告：改咗咩、commit、live 有冇同步、仲要 Roy 確認咩。
