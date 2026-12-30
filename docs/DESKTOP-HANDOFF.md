# 桌面／平板版 — 現行交接

> 更新：2026-12-31 · 桌面層 v3.2（結果頁＋分享流程） · 最近 UI commit 以 `git log` 為準
> 目的：接手嘅人睇完就明白現況、鐵律、CSS 結構同點驗證。舊版本史用 `git log` 查。

Live：<https://fung2222.github.io/hk-mbti/>

---

## 1. 設計方向

- **App 感，唔係文件感**：少卡框、細分隔線、大字、留空、統一標題層級。
- **首頁主角係 16 型色牌**：保留橫向滑輪，唔好改做插畫或普通卡片牆。
- **分段用淺藍綠**：日頭以 `#f3f6f4` 做底，配合 `--dt-section-bg`／`--dt-section-bg-strong`；黑夜有獨立深色 token。
- **互動細而快**：hover 只移動 2px、transition 180ms；`focus-visible` 用 3px 藍色 outline。
- **唔准加 emoji**，唔准改 app 名做淨「16型人格測試」，唔好返白卡堆疊＋金標嘅功課紙風。

---

## 2. 手機安全鐵律

1. `<768` 手機排版唔准郁。`desktop-layer` 每條規則都要包 `@media (min-width:…)`，selector 以 `html.dt` 開頭。
2. 唯一例外：`#dtNav,#dtHeroCta,#dtTypeRows,#dtFoot{display:none}`，因為呢四個新增元素手機本來就要收埋。
3. `#home` 同所有 section 靠 `.hidden` 切換。唔准無條件覆寫 `display`；真係要寫，必須加 `:not(.hidden)`。
4. 永久禁止無條件 zoom／`.dm` 補償，同 `calc(50% - 50vw)` 全闊色帶。
5. 桌面 `#app` 本身全闊；每段內容用 `width:var(--dt-w);margin:0 auto` 置中，色帶自然貼邊。
6. 淺底新規則要喺 `dark-layer` 補對應黑夜顏色；media query 入面用 `html.dt.dk`，dark-layer 現行補色用 `html.dk.dt`。
7. 改完必須跑正式出貨閘、真瀏覽器截圖，同 `mobile_zero_impact.py`。

---

## 3. 檔案位置

| 位置 | 內容 |
|---|---|
| `index.html` → `<style id="desktop-layer">` | 桌面／平板排版；主頁精修段之後嘅 `2026-12-31 結果頁` 段係最新結果頁覆寫 |
| `index.html` → `<style id="dark-layer">` | 黑夜覆蓋；最尾 `2026-12-30 桌面 UI 精修` 只補色 |
| `index.html` → `<style id="desktop-mode-fix">` | `.dm` 專用，唔好改 |
| `index.html` → `<nav id="dtNav">` | 桌面導覽，6 個入口帶 `data-nav` |
| `index.html` → `#dtHeroCta` | Hero 兩粒 CTA |
| `index.html` → `#dtTypeRows` | 16 型四個組別標籤 |
| `index.html` → `<footer id="dtFoot">` | 桌面頁尾，喺 `#app` 後面 |
| `record.html`／`stats.html`／`privacy.html` 最尾無 id `<style>` | 衛星頁桌面頂 bar 同內容寬度 |

改 selector 時用上面嘅 id／註解搜尋，唔好依賴舊文件行號。

---

## 4. 斷點同寬度

| 闊度（且有 `html.dt`） | 版式 |
|---|---|
| `<768` 或冇 `.dt` | 手機原版，桌面層唔生效 |
| 768–1023 | 平板獨立單欄；`--dt-w:min(920px,100% − 40px)`、`--dt-read:760px`；版本卡 2×2、情景 2 欄、探索更多 3+2 |
| ≥1024 | 桌面完整版；`--dt-w:min(1120px,100% − 64px)`、`--dt-read:800px`；hero 左右分欄、導覽單行 |
| ≥1280 | `--dt-w:min(1200px,100% − 80px)`、`--dt-read:820px`；版本卡一行 4 張、16 型顯示組別標籤 |
| ≥1440 | `--dt-w:min(1360px,100% − 96px)`、`--dt-read:840px`；hero 字 164px、轉盤卡 208px |
| ≥1680 | `--dt-w:min(1440px,100% − 112px)`；轉盤卡 220px |

### Specificity 血例

舊規則：

```css
html.dt #app > section:not(#home){max-width:var(--dt-w)}
html.dt #test{max-width:var(--dt-read)}
```

`:not(#home)` 會計入 specificity，所以第二條會輸。最新精修改用完整直系 selector：

```css
html.dt #app > section#profile,
html.dt #app > section#test,
html.dt #app > section#about,
html.dt #app > section#method,
html.dt #app > section#privacy,
html.dt #app > section#upgrade,
html.dt #app > section#dims{max-width:var(--dt-read)}
```

大桌面答題頁最終實測寬度係 **840px**。之後改內頁寬度要保留 `#app > section#…`，唔好只寫 `#test`。

---

## 5. 主頁結構（由上至下）

1. **導覽 `#dtNav`**：sticky 64px、毛玻璃；品牌＋6 入口＋等級／主題＋金色 CTA。現頁高亮用 CSS `:has()`，冇另加 JS。
2. **Hero**：左文案／右 16 型橫向滑輪。32 張卡（前 16 唯一＋後 16 複本）做無縫循環；9/16 直角卡，168–220px 分級；自動轉、可手動滑、箭咀 hover／focus 先現身。
3. **測試版本 `#homeBelow`**：新版用上方細線分段，標題 28px；卡框減重、無陰影，生活版只留金色邊。桌面 `.ver-more` 詳情長開，`#versionList` stretch 等高。
4. **港式日常情景**：全闊淺藍綠色帶；四格唔再各自做白卡，改用上下細線同留空。
5. **香港分佈**：維持單欄 Top 3，避免舊三欄字重疊；新版去卡框，數字同標題層級更清楚。
6. **探索更多**：桌面 5 欄、平板 3+2；每項用分隔線，連結有 44px 最小高度。桌面唔摺疊，手機風琴 JS 保留。
7. **頁尾 `#dtFoot`**：版本＋計分方法／私隱／統計／紀錄；body 用 flex column 令頁尾貼底。

---

## 6. 答題、測前同其他內頁

- `#profile .wiz-step` 最闊 560px 置中；標題 26px、主要 CTA 52px 高。
- `#test` 用 `--dt-read`；`#qCard` 32px padding、細邊、無陰影；題目 26px／1.55 行高，選項 18px、12px 圓角。
- `#qProgress` 16px，progress bar 8px；上一步掣最少 44px 高。
- 結果頁功能列表用細線分段，hover 只加淡色，唔再逐項加卡。
- ≥1024 結果頁係「分享卡預覽｜型號＋分享動作｜分析入口」三欄；型號 32px，分析入口標題 26px，預覽 sticky。
- 桌面分享動作直排：「分享圖片」主 CTA →「儲存圖片」次 CTA →「分享網址」低強調；手機維持原本三掣橫排同次序。
- 系統支援時用真 PNG `File` 叫起 `navigator.share`；唔支援就自動下載＋copy 文案。取消、成功、fallback、生成失敗都有 `#shareStatus` 回饋，桌面保留至下一個動作，手機 3 秒清空；`aria-live="polite"`、`aria-busy` 同防重複分享唔好刪。
- 分享卡 canvas 仍係 720×1280，呢輪冇改內容或座標。
- 平板結果頁（分享卡＋分析入口）同類型頁（資料卡＋性格刻度）保留兩欄。
- 結果頁 `.text-center` 會同時中分型號摘要同兩個頁尾 `<p>`；桌面／平板必須用 `p.text-center` 同 `p.text-center + p.text-center` 分開 `note`／`legal` grid area，否則會同格重疊。
- 類型頁基本資料同強弱項保留細邊；桌面 ≥1280 攻略文兩欄。

---

## 7. 黑夜模式

最新桌面補色集中喺 `dark-layer` 最尾：

- `--dt-section-bg:#1B2930`
- `--dt-section-bg-strong:#22353C`
- `--dt-line:rgba(221,237,240,.16)`
- `--dt-muted:#B5C0C4`

主頁分隔區保持透明；版本卡用 `var(--dk-card)`；題目卡、頁頭、tab、hover 同焦點都有獨立深色處理。新淺色背景／邊框／muted text 一定要加對應 dark 規則，`dark_mode_test` 會捉漏。

---

## 8. 衛星頁頂 bar

`record.html`／`stats.html`／`privacy.html` 同主站 `#dtNav` 對齊：

- 品牌左置，6 個選單貼品牌偏左；當前頁 `aria-current="page"`＋金下線。
- 右端係免費版／完整版、主題掣、金色「立即測試」。主題同 tier 用 `hkmbti_theme`／`hkmbti_tier` 同主站互通。
- `.hero-popover` 必須 `flex:1 1 auto`，先會將 tools＋CTA 推去最右。
- ≥1024：hero `gap:16px`、CTA `padding:10px 18px`＋`align-self:center`、連結 stretch、金線 `bottom:0`。
- 768–1023 用兩行式；record 768–1279 收埋 `.sep` 同清除掣，避免屈折。
- stats／record 內容用 `--dt-w`；privacy 長文保留 `--dt-read`。
- 衛星頁冇主站 `openUpgrade` 流程，撳等級掣係返主站。

---

## 9. DOM 結構假設（測試有守）

- `#home > .home-hero`；hero 有 `.home-hero-copy`（含 `#dtHeroCta`）同 `#homeTypeReelWrap`。
- `#homeTypeReelWrap` 含 `#homeTypeReel`＋`#dtTypeRows`。
- 16 型跑馬燈 32 張卡，次序 NT／NF／SJ／SP；組別用「探索者」，避免同 ISFP「探險家」混淆。
- `#dtNav`、`#dtFoot` 係 body 直系；`#dtFoot` 喺 `#app` 後面。
- 手機 `toggleHomeAcc` 必須保留。

---

## 10. 驗證（改完必做）

```bash
export NODE_PATH="$PWD/tools/ui/node_modules"
export CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"
export PWPY=python

node tools/desktop_layout_test.js
node tools/desktop_gate_test.js
python3 tools/preflight.py
python tools/desktop_render_test.py
node tools/ui/share_flow_test.js
python tools/mobile_zero_impact.py
SHIP_DRY=1 sh tools/ship.sh x
```

真瀏覽器至少睇 1920／1440／1280／1024／768／390，主頁＋百科／類型／測試／結果／衛星頁，日頭同黑夜都要睇：

```bash
python3 -m http.server 8765
python3 tools/audit_shots.py
python3 tools/audit_inner.py
```

正式出貨：

```bash
sh tools/ship.sh "msg"
```

11 組閘全綠先會 commit＋push。手機像素對比基準係「現行 `index.html` 剝走桌面層」，唔係舊版 v2.0.0；Windows 42 張入面少量 1–8 pixel 浮動屬已知雜訊。

結果頁真 Chrome 測試要先設定 `window.lastResult` 同 `window._cardMeta`，並等 `#shareCardImg` 真正 visible；只叫 `renderResult()` 唔會設定分享卡狀態。審計舊紀錄時亦唔好用 `#view=0` 自動開一次、再手動 `viewHistoryResult(0)` 開第二次，否則兩次生成會競爭，截圖可能影到 loading。

---

## 11. 2026-12-31 驗收狀態

- 本輪 11 組出貨閘全綠；30 個 jsdom UI 測試檔；分享流程 13／13；結果頁真 Chrome 聚焦檢查 18 項通過。
- 1024／1280／1440／1920 三欄、768 平板分行、日夜對比、下載、系統 PNG 分享、下載＋copy fallback、取消同錯誤回饋均實試；零 console error、零 404。
- 最新 commit 同 live md5 以出貨閘實際輸出為準，唔再喺文件預寫會過時嘅 hash。
- 手機 42 張像素圖尺寸完全一致；2 張分別有 2／13 個抗鋸齒 pixel 差異，逐點核實 RGB 只爭 1–2 級，冇位置或排版改變。
- 今輪冇改題目、計分、語音、Billing 或手機排版。
