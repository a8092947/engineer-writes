---
title: 拼手機 Lighthouse 100：LCP、CLS 與 Speed Index 怎麼互相拉扯
summary: 讀經站衝手機效能滿分時，哪些優化有效、哪些有害，以及最後怎麼取捨。
date: 2026-07-27
tags:
  - 效能
  - lighthouse
  - web-vitals
project: bible-good-reading
draft: false
---

## 背景

做 [聖經好閱讀版](/projects/bible-good-reading/) 時，我一度想把手機 PageSpeed／Lighthouse 拼到 100。前置知識其實不多：知道 LCP、CLS、Speed Index 各量什麼就夠。難的是——這三個指標常常**互相打架**；電腦寬頻看不太出來，手機模擬慢速網路會放大每一個取捨。

站是 Cloudflare Pages 靜態產出 + 手寫閱讀器。問題多半出在首屏：介紹、載入中、再換成經文。人眼可能只覺得「閃一下」，實驗室指標卻會扣分。

## 重點

### 有效、值得留的

1. **建置時壓縮，原始碼保持可讀**——minify 再上傳即可。
2. **少做強制重排**——捲動時不要每幀量測章節高度；少對每個章節呼叫 `getComputedStyle`。
3. **避開平台偷偷塞進來的腳本**——關於頁不放明文 `mailto:`，減少 Cloudflare email 混淆腳本。
4. **首屏 HTML 裡就有少量經文**——JS 做 hydrate，再 append 補齊虛擬窗；比「先空白再等 fetch」穩得多。

### 試過、後來證明有害或划不來

| 做法 | 結果 |
| --- | --- |
| 整份 CSS inline 進 HTML | HTML 膨脹，LCP 變差 |
| 關鍵 CSS + 完整 CSS 非阻塞 | 兩段樣式接力 → CLS 風險 |
| 主區 `min-height: 100svh`、先鎖高度再解鎖 | CLS 罰的是「已可見元素被推走」，不是「容器先留白」 |
| 離屏量高度再插入 | 強制重排／TBT 變差 |
| 留大塊介紹直到經文到齊再整塊換 | LCP 看似有救，CLS 爆 |
| 一進頁就清成「載入中」再等 fetch | CLS≈0，但 LCP 變差 |
| 首頁一次 SSR 太多章（例如 9 章） | LCP／CLS 好，Speed Index 變差 |

### 三個指標在講不同故事

- **CLS**：已畫出來的東西有沒有被擠走。介紹 → 經文整塊替換最容易中獎。
- **LCP**：最大那塊內容何時穩定出現。介紹被提早清掉，LCP 就只能等經文。
- **Speed Index**：視窗多久看起來「填滿」。首屏 HTML 太大，下載與排版變重，SI 會倒退。

<p class="pull">首屏只嵌 1～2 章經文 + hydrate；其餘用 SPA 虛擬窗補。SEO 長介紹不必長駐讀經區。</p>

產品側也踩過坑：把 sticky 章標題做成「點了開目錄」，手機超容易誤觸。一級動作要用明顯按鈕，不要綁在大面積標題上。

## 注意事項（可選）

- 實驗室分數會抖動（尤其 TBT）；同一改動連跑兩次可能差幾分。
- 「看起來很高效能」的技巧對圖片站／行銷頁或許合理，對長文閱讀站未必。
- 自動化 a11y 100 分，救不了誤觸與焦點錯亂。

## 結語

拼到手機 Performance 100 很好玩，但最有用的不是某一招神技，而是承認取捨：用一點首屏 HTML 換穩定 LCP／CLS，再用「不要嵌太多章」保住 Speed Index。

相關作品：[/projects/bible-good-reading/](/projects/bible-good-reading/) · 線上試用 [bible.succ.work](https://bible.succ.work)
