# 港式 MBTI · Google Play 現行文案同素材

> 更新：2026-12-31。
> Repo 記錄：2026-12-22 標題、簡短說明同完整說明已送審；`short-desc.txt` 記錄簡短說明已發佈。最新 Play Console 狀態以 Roy 實際畫面為準。
> 語言：zh-HK。對外貼文以純文字檔為準，唔好直接貼 Markdown。

## 現行對外資料

| 欄位 | 使用檔案 | 注意 |
|---|---|---|
| 應用名稱 | `app-name.txt` | 用最尾 2026-12-22 版本：`港式 MBTI · 廣東話 16型人格測試`；上面候選只係歷史 |
| 簡短說明 | `short-desc.txt` | 用最尾 2026-12-22 版本；80 字內 |
| 完整說明 | `full-desc-play.txt` | **唯一直接複製來源**；2026-12-22 純文字版，冇 Markdown、冇 emoji |
| 新版本資訊 | `whats-new.txt` | 現時係歷史草稿；下次送審前按實際改動重寫，唔好照貼 |
| Content rating | `content-rating.md` | 問卷答案參考 |
| Data safety | `data-safety.md` | 加 SDK、追蹤或付款流程改動後要覆核 |
| Release 記錄 | `changelog.md` | 內部版本歷史，唔等於 Play 發佈證明 |
| ASO 關鍵詞 | `keywords.txt` | 自用參考；Play 冇呢個欄位，唔好貼 |

`full-desc.md` 係 Markdown source 稿，**唔好直接貼上 Play**；如內容同 `full-desc-play.txt` 有差異，以後者為準。

## 視覺素材

| 檔案 | 規格 |
|---|---|
| `feature-graphic-v2.png` | 1024×500 PNG |
| `screenshots/01-hero.png` 至 `07-version.png` | 共 7 張，全部 1170×2300 PNG |
| `_make-feature-v2.py` | 主題圖生成來源；需要改圖時先改呢個，唔好另找舊素材 |

截圖次序（2026-12-31 上載 Play，等審核中）：

1. `01-hero.png`：主頁
2. `02-version.png`：版本選擇
3. `03-nickname.png`：揀稱呼（第 2 步）
4. `04-quiz.png`：答題 35/60
5. `05-result.png`：結果頁（ENFJ、生活版 60 題、5 分鐘）
6. `06-records.png`：紀錄（3 次、3/16）
7. `07-type-enfj.png`：ENFJ 性格頁
8. `08-hub.png`：性格百科

全部由 live 站（Playwright Chromium，390×767 @3x，1170×2300）2026-12-31 一套拍；唔好混用舊圖。桌面 UI 改動唔影響呢批手機素材；將來手機 UI 大改先重拍。

## 站內對應

| 站內 | Play Console |
|---|---|
| `index.html` `#privacy` section | App 內私隱內容 |
| `privacy.html` | Privacy policy URL：`https://fung2222.github.io/hk-mbti/privacy.html` |

## 更新前 checklist

1. 先睇 `docs/HANDOVER.md` 未完成事項；未經 Roy 同意唔好改商店正式資料或出新 AAB。
2. 核對實際 Live 功能，先更新對外文案；唔好寫未推出嘅承諾。
3. 貼 `full-desc-play.txt` 純文字，唔好貼 `full-desc.md`。
4. 標題／簡短說明只用各檔最尾嘅最新記錄，唔好用上方候選。
5. 新版本資訊按當次改動重寫，500 字內、冇 Markdown、冇 emoji。
6. 有新增收集、SDK、追蹤或 Billing 改動，先覆核 Data safety。
7. 手機 UI 有大改，先更新七張截圖；保持同一次真機拍攝嘅風格。
8. 送審後由 Roy 記錄實際狀態；送審、發佈同審核中係三個唔同狀態，唔好混寫。
