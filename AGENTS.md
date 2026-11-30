# AGENTS.md — 大銘汽車修護廠網站維護指南

給接手維護的 AI agent（Claude Code、Copilot、Codex 等）與人類維護者。先讀完這份再動手。

## 1. 這是什麼

- 嘉義市「大銘汽車修護廠」的一頁式宣傳網站，正式網址 **https://da-min.tw**。
- 主要訪客：嘉義縣市與雲嘉南 30–60 歲車主，**絕大多數用手機**。
- 網站目標：讓訪客一眼看懂服務項目，並能一鍵「撥打電話」「Google 地圖導航」。
- 技術：Astro 7（靜態輸出、TypeScript strict）、無前端框架、幾乎零 JS。部署在 GitHub Pages。

## 2. 店家事實（唯一可信來源）

所有店家資料集中在 **`src/data/shop.ts`**。頁面、JSON-LD、`/llms.txt`、FAQ、徵才都從這裡讀取，**不要在元件裡寫死店家資訊**。

已確認的事實（來源：店家 Google 商家檔案後台、Facebook 粉專、使用者口頭確認）：

| 項目 | 內容 |
|---|---|
| 店名 | 大銘汽車修護廠（與 Google 商家檔案一致，`shop.name`）；簡稱「大銘汽車」（`alternateName`） |
| 地址 | 600 嘉義市西區紅瓦里世賢路三段246號（Plus Code FC6M+6G） |
| 電話 | 05-236-1983（`tel:+88652361983`） |
| 營業時間 | 週一至週六 08:30–18:00，週日公休；**週六隔週休**，休假日每月公告在 Facebook |
| 創立 | 1989 年 6 月 |
| 設備 | CARSTAR 電腦診斷儀、德國 HOFMANN 3D 四輪定位 |
| 服務 | 電機（發電機、啟動馬達、感知器、中控鎖）、引擎（抖動熄火、漏油處理、引擎大修整理、異音檢修）、冷氣（不冷、冷媒、**管路清洗**、壓縮機、漏氟檢測）、底盤（懸吊、三角架、避震器、轉向）、機油保養、煞車油與變速箱油保養、**米其林輪胎服務中心**（輪胎更換、3D 四輪定位） |
| 新增服務（2026-11-30 使用者確認） | 油電車電池維修、胎壓偵測器 TPMS、變速箱維修（閥體、油底殼，不只換油）、熟悉 BMW、賓士等歐系車 |
| 評價 | Google 4.6 星／84 則（會變動，更新前先查 Google 地圖） |
| Facebook | https://www.facebook.com/damincar |
| 徵才 | 半技師月薪 39,000 起、技師月薪 45,000 起；08:30–18:00（午休一小時）、隔週休；聯絡黃老闆 05-2361983 |

### 絕對不可以

- **不可出現 Mobil 1、美孚、Mobil 字樣**。大銘已不是美孚代理商（2026-11-29 通知）。修改後務必跑 `grep -riE 'mobil|美孚' src public dist`，結果必須為空。
  - 注意：店門口實體招牌仍有 Mobil 1 字樣。現用照片 `src/assets/storefront-signs.webp` 已裁掉；換新照片時要避開。
- 不可編造事實：價格、保固年限、證照、獎項、車種專長等，店家沒確認就不要寫。
- 店名是「大**銘**」，不是「大明」或「大民」（經濟部另有一家「大明汽車修護廠」，無關）。
- 不要加彈窗、浮動遮罩或任何遮擋畫面的元素（使用者明確要求）。

## 3. 專案結構

```
src/data/shop.ts            店家資料（唯一來源）＋ gaId、jobs、faq、serviceArea、services、gallery（照片檔名、替代文字、圖說、服務 slug）
src/layouts/Base.astro      <head>、GA4、JSON-LD（首頁、職缺頁、服務頁）
src/pages/index.astro       首頁組裝
src/pages/404.astro         404（舊 WordPress 網址會被 Google 爬到）
src/pages/jobs/[slug].astro 各職缺獨立頁（JobPosting 需要獨立網址），資料來自 shop.ts 的 jobs
src/pages/services/[slug].astro 服務頁（Service、BreadcrumbList、FAQPage），依 services 產生路徑、依 gallery 的服務 slug 篩選照片
src/pages/llms.txt.ts       由 shop.ts 產生 /llms.txt（給 AI 搜尋讀）
src/components/             Hero、HeroMedia（插畫視差＋待機動畫）、Services、Gallery、Icon、WhyUs、Reviews、Faq、HoursLocation、Footer、StickyActions（手機底部行動列）、JobDetails、頁首徵才公告列
src/assets/storefront-signs.webp 首屏店面照片（已裁掉 Mobil 1 招牌；astro:assets 產生 AVIF/WebP）
src/assets/work/            已遮蔽個資的施工照片，由 gallery 指定首頁和各服務頁顯示的照片
public/CNAME                da-min.tw
public/robots.txt           允許搜尋引擎與 AI bot，指向 sitemap
.github/workflows/deploy.yml push 到 main 自動部署 GitHub Pages
```

## 4. 常見維護任務

| 需求 | 改哪裡 |
|---|---|
| 改電話／地址／營業時間／服務／FAQ／徵才 | 只改 `src/data/shop.ts`，其他地方會自動跟著變 |
| 改服務頁文案／新增服務 | 改 `src/data/shop.ts` 的 `services`，標題、描述、症狀與 FAQ 都從這裡讀取。新增服務請給不重複的 `slug`，並確認圖示與 FAQ（不得與首頁或其他服務頁重複）。配照片時更新 `gallery` 的服務 `slug` |
| 職缺補滿要下架 | `shop.ts` 的 `jobs` 清空（頁首公告列、徵才區塊、/jobs/ 頁、JobPosting 會一起消失）；未下架但超過 `validThrough`（目前 2027-02-28）要延長 |
| 換 GA4 ID | `shop.ts` 的 `gaId`（目前 `G-PBQPHSYQGW`；空字串＝完全不載入 GA） |
| 換首屏照片 | 放到 `src/assets/`，在 Hero 元件引用；保留 `fetchpriority="high"`、寬高；用 `object-position` 調整取景 |
| 改配色、字級 | `src/styles/global.css` 的 CSS 變數 |
| 新增區塊 | 新增 `src/components/*.astro` 並在 `index.astro` 引入；資料仍放 `shop.ts` |

## 5. 品質規範（每次修改都要遵守）

- **手機優先**：375px 與 360px 寬度都要檢查。首屏要看得到店名、招牌照片、兩顆 CTA；CTA 單行、觸控目標 ≥ 48px。
- **底部行動列**（撥打電話／導航）不可被遮住，頁尾要留出空間（含 `env(safe-area-inset-bottom)`）。
- **效能**：維持零或極少 JS；不嵌 Google 地圖 iframe（用連結）；不用外部字型；圖片走 `astro:assets`。Lighthouse 手機版四項目標 ≥ 95、CLS ≈ 0。
- **無障礙**：文字對比 WCAG AA。`prefers-reduced-motion: reduce`（iOS「減少動態效果」、Android「移除動畫」）時：插畫只保留幅度 3px、24 秒一圈的極慢漂移，並停用感應器視差（使用者 2026-11-29 決定的折衷做法）。
- **深淺色**：依嘉義太陽高度 `h` 混合四組色票：`day`（`h ≥ 6°`）、`twilight-light`（`0° ≤ h < 6°`）、`twilight-dark`（`−6° ≤ h < 0°`）、`night`（`h < −6°`）。只在同為淺色或同為深色的色票間混色。頁尾可選「依時間」、「淺色」或「深色」，偏好儲存在 `localStorage` 的 `theme`。停用 JavaScript 時跟隨系統配色；減少動態效果時停用配色轉場。新增或修改色票後，執行 `npm run check:contrast`。
- **追蹤**：所有撥號／導航／Facebook 連結都要有 `data-track`（call／map／facebook）與位置屬性，GA4 事件名 `click_call`、`click_map`、`click_facebook`。
- **結構化資料**：JSON-LD 必須是合法 JSON；FAQPage 內容要和頁面上可見 FAQ 完全一致。
- 遵循 Chrome Modern Web Guidance（已安裝為 Claude Code／Copilot CLI plugin：`modern-web-guidance@googlechrome`）。

## 6. 驗證清單（commit 前）

```bash
npm ci
npm run build
npx astro check                         # 0 errors
grep -riE 'mobil|美孚' src public dist   # 必須無輸出
grep -r 'damin-website' dist             # 必須無輸出（舊子路徑）
grep -c 'G-PBQPHSYQGW' dist/index.html   # GA 有載入
npm run preview                          # 用瀏覽器切 375×812 實際看過
```

## 7. Git 與部署

- 在功能分支開發（目前 `feat/onepage`），commit message 用**繁體中文**：第一行摘要（可加 `feat:`／`fix:`／`docs:` 前綴），空一行後條列「改了什麼、為什麼」。
- **commit message 不可有任何 `Co-authored-by`、`Copilot-Session` 或 AI 署名**。
- commit 需要 1Password 簽章核准；簽章失敗**不可關閉簽章**，請使用者核准後再 commit。
- 上線：把分支推到 `main`（`git push origin feat/onepage:main`），GitHub Actions 自動 build＋部署，約 1 分鐘。**推送前要有使用者明確同意。**
- 驗證上線：`curl -sI https://da-min.tw`、手機實際打開。

## 8. 外部系統（網站以外，需使用者權限）

| 系統 | 狀態 | 備註 |
|---|---|---|
| GitHub Pages | repo `pichuang/damin-website`，source＝GitHub Actions，custom domain `da-min.tw`，Enforce HTTPS 開啟 | 憑證 Let's Encrypt，GitHub 自動續約 |
| Cloudflare DNS | `da-min.tw`、`www` 都是 CNAME → `pichuang.github.io`，**DNS only（灰雲）**；MX `0 .`、SPF `v=spf1 -all`（網域不收發信） | 不要開 proxy；改 DNS 前先備份 |
| Google Search Console | 網域資源 `sc-domain:da-min.tw`（TXT 驗證），已提交 `https://da-min.tw/sitemap-index.xml` | 新頁面可用「網址審查 → 要求建立索引」 |
| GA4 | 資源 da-min.tw（ID 492293649）、評估 ID `G-PBQPHSYQGW`；台灣時區、新台幣；事件資料保留 14 個月；加強型評估開啟；自訂維度「點擊位置」(`link_location`)；已連結 Search Console `sc-domain:da-min.tw` | `click_call`、`click_map` 需在 GA4 收到資料後（約 24 小時）到「管理 → 事件」標為重要事件；可在「即時」報表確認 |
| Google 商家檔案 | 已驗證；網站欄位 `https://da-min.tw/`；類別、說明、服務已整理（不含 Mobil 1） | 營業時間變動、休假日要用「特殊營業時間」同步 |
| Bing Places | 2026-11-30 從 Google 商家檔案匯入，已自動驗證，擱置發佈（ETA 7–12 天）；每週自動與 Google 同步 | 資料以 Google 商家檔案為準，改 Google 即可；同一 Google 帳號另匯入了一筆非大銘的商家 |
| Apple 商務（地圖） | 2026-11-30 建立機構帳號，地點「大銘汽車修護廠」第 1–3 步已填（地址、Auto Repair Shop、網站、自有品牌）；第 4 步驗證未送審，使用者預計隔天以「網域驗證＋營業執照」完成 | 網域驗證需在 Cloudflare DNS 加 Apple 提供的 TXT 記錄；審核通過後補營業時間、照片、簡介（見 workspace 的 地圖上架資料.md） |
| Facebook 粉專 | https://www.facebook.com/damincar | 每月休假日公告來源 |
| 舊網站 | 原 WordPress（Bluehost）已停用 | 不要恢復舊 DNS |

網站資料若變動（電話、時間、服務），**Google 商家檔案、Facebook、網站三處要一致**（NAP 一致性影響本地搜尋排名）。

## 9. 待辦／未確認

- 每月休假日：目前只寫「週六不定期休假」，尚未在 Google 商家檔案設定各月特殊營業時間。
- 「維修期間可借用機車」只出自一則評論，網站有標註請來電確認，待店家確認。
- 實拍照片：店家已提供 44 張 LINE 施工照片（原檔在 repo 外 `../photos/`，不進 repo）；修圖後的精選照片放 `src/assets/work/`（車牌、人臉、里程已模糊，EXIF/GPS 已移除）。仍缺團隊與店面照片。
- 視差效果（手機晃動）只在模擬器驗證過，需實機（iPhone／Android）確認。

## 10. 進行中（分支 `feat/photos-seo`，2026-11-30）

- 已完成：PR 檢查 workflow `.github/workflows/check.yml`（build、astro check、禁字、舊子路徑）、apple-touch-icon 與 `site.webmanifest`。
- M3 已完成：首頁施工實錄（無燈箱）、SVG 服務圖示與 8 項服務資料。
- M4 已完成：8 個服務頁、首頁內部連結、服務頁結構化資料與 `/llms.txt` 服務連結。
- 待店家確認：8 個服務頁的文案初稿，包含輪胎頁的 TPMS 設定與更換、引擎頁的 BMW 與賓士等歐系車說明。
- 尚未 push、尚未上線。
