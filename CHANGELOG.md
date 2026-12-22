# Changelog

本專案採用 [Git Tag](https://git-scm.com/book/zh-tw/v2/Git-%E5%9F%BA%E7%A4%8E-%E6%A8%99%E7%B1%A4) 記錄重要版本里程碑。

---

## `v2.0` (2026-12-22) — 現代化 Vite + React SPA 改版

### 架構與技術棧（Architecture & Tech Stack）
- 由舊版多頁靜態 HTML 升級為 **React 18 + Vite 5 + React Router 6 (`HashRouter`)** 單頁應用程式（SPA）。
- 升級至 **Bootstrap 5.3 + Modern CSS3**（CSS Variables、Grid / Flexbox、毛玻璃導覽列、`clamp()` 流體字級），完全移除 **jQuery 3.2** 與 **Popper 1.12**。
- 導入 **Framer Motion**（搭配 `<MotionConfig reducedMotion="user">`）提供滑順頁面轉場、卡片重排與手風琴動畫，並確保首屏立即渲染不白屏。
- 改用本地 **Font Awesome 6 Free CSS Webfont Bundle**，取代原本阻擋渲染的 `all.js`。
- 設定 `vite.config.js` 的 `base: './'`，同時相容 GitHub Pages 根目錄與子路徑部署。
- **資料與畫面分離**：內容全部整理至 `src/data/*.js`（`profile.js`、`projects.js`、`activities.js`、`tableTennis.js`、`academic.js`），未來更新只需編輯資料檔即可。

### 新增功能（Added）
- **全站跨頁即時搜尋（`Ctrl+K` / `Cmd+K`）**：可同時搜尋專案、活動、桌球賽事／器材、學術資源與個人簡介，支援鍵盤操作與直接跳轉高亮。
- **專案頁 (`#/projects`)**：
  - 領域分類篩選膠囊（`All` / `Robotics & Control` / `AI & Vision` / `Simulation & Thermal` / `Web & Software` / `Design & Bio-Mechatronics`）與即時關鍵字篩選。
  - 桌機側邊 `sticky` 時間軸（`IntersectionObserver` Scrollspy），手機自動切換為頂部橫向滑動膠囊列。
  - **延遲載入 GIF 預覽**：6–13 MB 的動態 GIF 僅於滑鼠 hover（手機點擊 `Preview`）時才下載，並附載入指示器。
  - 支援點擊圖片開啟全螢幕燈箱（`LightboxModal`）。
- **活動頁 (`#/activities`)**：
  - **按需載入媒體**：展開特定活動手風琴時才下載該活動照片與影片，大幅縮短初載時間。
  - 支援 **`Carousel` 輪播**（觸控滑動、鍵盤左右鍵）與 **`Grid` 縮圖總覽**雙檢視模式。
  - 標題列清楚顯示活動地點、日期與照片／影片數量 Badge。
- **桌球專頁 (`#/hobbies/table-tennis`)**：
  - **生涯戰績儀表板**：自動加總計算 16 場盃賽、總勝敗（`33W–22L`）、生涯勝率（`60%`）與最佳戰績（`9W1L`）。
  - 支援年份篩選、`With Video` 篩選與手機版檢視模式切換（`Combined` / `Events` / `Gear`）。
  - 內嵌 YouTube 影片升級為點擊才掛載 iframe 的 **`LiteYouTube`** 元件。
- **興趣入口 (`#/hobbies`)**：保留四宮格與中央 `Hobbies` 設計，新增可讀性玻璃遮罩與 `Coming Soon` 互動提示。
- **學術資源頁 (`#/hobbies/academic`)**：重整為 6 大領域分類卡片，支援分類按鈕與關鍵字即時搜尋。
- **聯絡頁 (`#/contact`)**：新增一鍵複製 Email 按鈕、表單即時驗證、`encodeURIComponent` 安全 `mailto:` 編碼與 Toast 提示回饋。
- **自動化部署與驗證工具**：
  - `.github/workflows/deploy.yml`：push 至 `main` 自動執行資產檢查、編譯並部署至 GitHub Pages。
  - `tooling/verify-assets.mjs`：檢查 `src/` 與 `src/data/` 中所有 287 個靜態資源路徑的大小寫敏感一致性（避免在 Linux / GitHub Pages 破圖）。
  - `tooling/postbuild.mjs`：建置後自動產生 `dist/.nojekyll` 與 7 個舊網址即時轉址頁（`about.html`、`projects.html`、`activities.html`、`hobbies.html`、`hobbies_TT.html`、`hobbies_Aca.html`、`contact.html`）。

### 修復問題（Fixed）
- 修復全站 8 頁及 Tic-Tac-Toe 獨立遊戲中 `<meta name="viewport" content="width=devicewidth...">` 拼字錯誤（應為 `device-width`）。
- 修復 `hobbies_TT.html` 在 Linux / GitHub Pages 環境會破圖的檔名大小寫錯誤：`images/hobbies/TT/fu-jen.JPG` → `images/hobbies/TT/fu-jen.jpg`。
- 修復 `activities.html` 大阪（Osaka）與京都（Kyoto）相簿第 20 張誤寫為 `10.jpg` 的問題，正確載入 `20.jpg`。
- 修復舊版 `main.js` 使用 `$(".search *").filter(...)` 逐節點隱藏導致排版崩壞的搜尋 Bug。
- 移除 `projects.html` 舊版 `.spy { height: 90vh }` 內層捲軸陷阱。
- 全面重構手機與平板版響應式排版（修正首頁絕對定位重疊、桌球頁 `col-4`/`col-8` 與固定 `480×360` iframe 溢出、活動頁輪播寬度爆版等問題）。
- 修正 CSS Grid 子元素 `min-width: 0` 與首屏渲染時序，確保所有桌機與 `390×844` 手機寬度零橫向溢出且立即呈現。

### 移除項目（Removed）
- 移除 AWS Elastic Beanstalk 與 PHP 舊部署檔案：`.elasticbeanstalk/`、`index.php`、`composer.json`。
- 移除未連結在主選單的舊草稿頁 `about_resume.html`。
- 移除舊版多頁靜態 HTML 檔與 `styles/`、`scripts/` 目錄（靜態媒體與獨立小遊戲 `projects/tic-tac-toe/` 均透過 `git mv` 完整保留於 `public/`）。

---

## `v1.0` (`aa396b4`) — 舊版靜態個人網站

- 原始多頁靜態網站架構：**HTML5 + CSS3 + Vanilla JavaScript + Bootstrap 4.0 + jQuery 3.2 + Animate.css**。
- 包含主站 8 頁（`index.html`、`about.html`、`projects.html`、`activities.html`、`hobbies.html`、`hobbies_TT.html`、`hobbies_Aca.html`、`contact.html`）與獨立小遊戲 `projects/tic-tac-toe/`。
- 原本同時支援 GitHub Pages 與 AWS Elastic Beanstalk (PHP 8.1)。
