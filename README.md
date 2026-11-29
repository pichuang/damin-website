# 大銘汽車修護廠

嘉義市大銘汽車修護廠的一頁式網站，使用 Astro 與 TypeScript strict。

## 本機開發

建議使用最新版 Node.js 24 LTS。最低需求為 Node.js 22.23.4、npm 9.6.5。

```sh
npm ci
npm run dev
```

開啟 <http://localhost:4321/>。

## 建置與預覽

```sh
npm run build
npx astro check
npm run preview
```

靜態輸出在 `dist/`，預覽同樣從根路徑 `/` 開啟。

## 修改店家資料與設定 GA4

店名、地址、電話、地圖與 Facebook 連結、營業時間、服務、特色及評論都在 [`src/data/shop.ts`](src/data/shop.ts)。要啟用 GA4，從 GA4 網頁資料串流複製測量 ID（格式為 `G-…`），填入同一檔案的 `gaId` 再重新建置部署；保留 `''` 則不會載入或執行任何 GA4 程式碼。

| 事件名稱 | 觸發方式 | `link_location` |
| --- | --- | --- |
| `click_call` | 點擊電話連結 | `hero`、`hours`、`sticky_bar` |
| `click_map` | 點擊地圖導航 | `hero`、`hours`、`sticky_bar` |
| `click_facebook` | 點擊 Facebook 連結 | `hours`、`footer` |

要將事件設為「重要事件（Key events）」，在 GA4 開啟 **管理 → 資料顯示 → 事件**，在「近期事件」找到上述名稱並點選星號。若尚未收到事件，可選擇「建立事件」，輸入相同名稱並開啟「標示為重要事件」。詳細步驟請參考 [GA4 官方說明](https://support.google.com/analytics/answer/13128484)。

## 更換首頁主圖

目前主圖為自製 SVG，不需載入外部資源。要換成店家實拍，把照片（建議寬度至少 1280 像素）放到 `src/assets/shop-photo.jpg`，在 `src/pages/index.astro` 前置區塊匯入，再將照片與替代文字傳給 `Hero`：

```astro
---
import shopPhoto from '../assets/shop-photo.jpg';
// 保留其他既有匯入。
---

<Hero photo={{ src: shopPhoto, alt: '大銘汽車修護廠門口與維修工位' }} />
```

依實際照片內容撰寫 `alt`。`HeroMedia.astro` 會使用 `astro:assets` 的 `<Picture>` 在建置時產生不同尺寸的 AVIF、WebP 及 JPEG 備用圖，並優先載入主圖。

## 部署

在 GitHub 儲存庫的 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**。完成下列自訂網域設定後，推送到 `main` 時，`.github/workflows/deploy.yml` 會建置並部署到 <https://da-min.tw/>。

### 自訂網域設定

1. 在 Cloudflare DNS 新增 CNAME 記錄：名稱 `@`，目標 `pichuang.github.io`。Cloudflare 會透過 CNAME Flattening 處理根網域的 CNAME。
2. 在 GitHub 儲存庫的 **Settings → Pages → Custom domain** 填入 `da-min.tw` 並儲存。
3. 等待 DNS 生效與憑證簽發後，勾選 **Enforce HTTPS**。
