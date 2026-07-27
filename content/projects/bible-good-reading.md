---
title: 聖經好閱讀版
brand: 聖經好閱讀版
summary: 繁體中文線上讀經：安靜、無廣告，支援搜尋、分享、無障礙與經文朗讀。
date: 2026-07-27
type: 個人作品 · 閱讀工具
tech:
  - 靜態 HTML
  - Cloudflare Pages
  - Azure TTS
url: https://bible.succ.work
tags:
  - 讀經
  - 無障礙
  - 靜態站
draft: false
---

## 為什麼值得寫下來

聖經好閱讀版是我做的繁體中文線上讀經工具。定位很單純：讓人專心讀經——不需註冊、沒有廣告，介面盡量安靜。

查經或小組分享時，點某一節就能複製連結，打開就是同一節；也支援鍵盤操作、讀屏標籤，以及（可選的）經文朗讀。若你也在做閱讀型、低干擾的 web 產品，這是一個可對照的完整站點案例。

## 架構一句話

建置腳本從經文資料產出靜態頁（首頁、書卷目錄、章節頁）與 JSON；閱讀器用手寫前端做虛擬章節窗、搜尋、足跡與書籤。部署在 Cloudflare Pages；朗讀走 Azure TTS，經文索引在伺服器端查詢，不把全文丟給第三方。

## 做法與取捨

- **靜態為主、SPA 為輔**：章節與目錄可被索引；互動（連續捲動、搜尋、工具抽屜）仍在瀏覽器完成。
- **首屏只嵌少量經文**：冷啟動用 HTML 內嵌 1～2 章換穩定 LCP／CLS，其餘章節再由虛擬窗補上，避免首包過大拖慢 Speed Index。
- **目錄做成一級入口**：頂欄「目錄」直達書卷索引，而不是只藏在工具裡。
- **無障礙當核心功能**：skip link、語意標籤、焦點管理；避免把大面積章標題做成可點按鈕，以免手機誤觸。

效能路上也踩過坑（整份 CSS inline、svh 鎖高、介紹與經文整塊對換等）。較完整的技術取捨另見文章：[拼手機 Lighthouse 100](/posts/bible-lighthouse-100/)。

## 關鍵體悟

<p class="pull">讀經站的價值在「打開就能安靜地讀」；效能與無障礙都是為這件事服務，不是為了分數本身。</p>

<div class="metric-grid">
  <div class="metric">
    <span class="metric__k">內容</span>
    <span class="metric__v">三萬多節可索引 URL，靜態章節頁</span>
  </div>
  <div class="metric">
    <span class="metric__k">體驗</span>
    <span class="metric__v">搜尋、足跡、書籤、單節分享連結</span>
  </div>
  <div class="metric">
    <span class="metric__k">可及性</span>
    <span class="metric__v">鍵盤／讀屏友善，朗讀可選用</span>
  </div>
</div>

## 給讀者的清單（可選）

1. 做閱讀產品時，先保證「主內容很快穩定出現」，再談花俏優化。
2. SEO 目錄頁與 in-app 目錄是兩件事：爬蟲要 URL，使用者要一級入口。
3. 實驗室滿分可以追，但誤觸與焦點錯亂，自動化分數救不了。

<div class="outro">

## 結語

若你在找安靜的繁中線上聖經，或想對照一個靜態站 + 薄 SPA 的讀經實作，歡迎試用。

作品：<a href="https://bible.succ.work">https://bible.succ.work</a>  
意見回饋：feedback@bible.succ.work

</div>
