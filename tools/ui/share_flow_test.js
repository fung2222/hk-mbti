/* 桌面結果頁分享流程：回饋、系統分享、下載 fallback、取消與錯誤 */
const fs = require("fs"), path = require("path");
const {JSDOM, VirtualConsole} = require("jsdom");
const REPO = path.resolve(__dirname, "../..");
let ok = 0, total = 0;
function chk(name, condition, extra) {
  total++; if (condition) ok++;
  console.log((condition ? "✓ " : "✗ ") + name + (condition ? "" : "   <- " + (extra || "")));
}
let html = fs.readFileSync(path.join(REPO, "index.html"), "utf8");
html = html.replace(/<script src="(https?:)?\/\/[^"]*"><\/script>/g, "")
  .replace(/<script src="([^"]+\.js)"><\/script>/g, (m, f) =>
    fs.existsSync(path.join(REPO, f)) ? "<script>\n" + fs.readFileSync(path.join(REPO, f), "utf8") + "\n</script>" : "");
const vc = new VirtualConsole(); vc.on("jsdomError", () => {});
const dom = new JSDOM(html, {runScripts: "dangerously", pretendToBeVisual: true, virtualConsole: vc, url: "https://example.com/"});
const w = dom.window, d = w.document;
d.documentElement.classList.add("dt");
w.lastResult = "INTJ-A";
const img = d.getElementById("shareCardImg");
img.src = "data:image/png;base64,aGVsbG8=";
img.dataset.downloadName = "港式MBTI-INTJ-A.png";
const downloads = [];
w.HTMLAnchorElement.prototype.click = function() { downloads.push({name: this.download, href: this.href}); };
w.fetch = async () => ({blob: async () => new w.Blob(["png"], {type: "image/png"})});
function setNavigator(name, value) { Object.defineProperty(w.navigator, name, {configurable: true, value}); }

(async () => {
  const status = d.getElementById("shareStatus");
  chk("分享回饋有 polite live region", status.getAttribute("role") === "status" && status.getAttribute("aria-live") === "polite");
  chk("三個分享動作有明確 group label", !!d.querySelector('#result [role="group"][aria-label="分享你嘅結果"]'));
  chk("網址分享掣有獨立 id 供桌面排序", !!d.getElementById("shareLinkBtn"));

  w.setShareStatus("測試回饋", "success");
  const immediate = status.innerText, classes = d.documentElement.className;
  await new Promise(r => setTimeout(r, 3100));
  chk("桌面回饋 3 秒後仍保留", status.innerText === "測試回饋" && status.dataset.tone === "success", classes + " / 即時=" + immediate + " / 後=" + status.innerText);

  let shared = null;
  setNavigator("canShare", () => true);
  setNavigator("share", async payload => { shared = payload; });
  await w.shareResult();
  chk("系統分享收到真 PNG file", !!shared && Array.isArray(shared.files) && shared.files.length === 1 && shared.files[0].type === "image/png");
  chk("系統分享後有清楚回饋", /系統分享/.test(status.innerText), status.innerText);
  const shareBtn = d.getElementById("shareResultBtn");
  chk("完成後分享掣恢復可用", !shareBtn.disabled && !shareBtn.hasAttribute("aria-busy"));

  setNavigator("canShare", undefined);
  setNavigator("share", undefined);
  let copied = "";
  setNavigator("clipboard", {writeText: async text => { copied = text; }});
  const before = downloads.length;
  await w.shareResult();
  chk("無系統分享時保留圖片下載 fallback", downloads.length === before + 1 && downloads[downloads.length - 1].name === "港式MBTI-INTJ-A.png");
  chk("fallback 同時複製結果文案", /INTJ-A/.test(copied));
  chk("fallback 回饋話用戶知已完成兩個動作", /已儲存圖片並 copy 文案/.test(status.innerText), status.innerText);

  setNavigator("canShare", () => true);
  setNavigator("share", async () => { throw {name: "AbortError"}; });
  await w.shareResult();
  chk("取消系統分享有中性回饋", /已取消分享/.test(status.innerText) && status.dataset.tone === "info", status.innerText);
  chk("取消後分享掣仍可再撳", !shareBtn.disabled && !shareBtn.hasAttribute("aria-busy"));

  img.removeAttribute("src");
  w.generateCardImage = async () => null;
  await w.downloadCard();
  chk("圖片生成失敗有即場錯誤回饋", status.dataset.tone === "error" && /生成失敗/.test(status.innerText), status.innerText);

  console.log("\n===== " + (ok === total ? "全部通過" : "有失敗") + "（" + ok + "/" + total + "） =====");
  w.close();
  process.exit(ok === total ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
