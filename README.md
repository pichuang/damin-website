# 大銘汽車修護廠

嘉義市大銘汽車修護廠的一頁式網站，使用 Astro 與 TypeScript strict。

## 本機開發

建議使用最新版 Node.js 24 LTS。最低需求為 Node.js 22.23.4、npm 9.6.5。

```sh
npm ci
npm run dev
```

開啟 <http://localhost:4321/damin-website/>。

## 建置與預覽

```sh
npm run build
npx astro check
npm run preview
```

靜態輸出在 `dist/`，預覽網址同樣包含 `/damin-website/`。

## 修改店家資料與 GA ID

店名、地址、電話、地圖連結、營業時間、服務、特色及評論都在 [`src/data/shop.ts`](src/data/shop.ts)；修改該檔後重新建置即可。GA4 的測量 ID 也放在同一檔案的 `gaId` 欄位；M3 接入追蹤前保持空字串，填入 ID 本身不會啟用追蹤。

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

在 GitHub 儲存庫的 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**。之後推送到 `main` 時，`.github/workflows/deploy.yml` 會建置並部署到 <https://pichuang.github.io/damin-website/>。
