# Wuu's World — Personal Website (`TigerWuu`)

個人作品集與興趣網站，收錄機器人與控制專案、大學活動相簿、桌球賽事／球拍紀錄與精選學習資源。

> 版本更新紀錄請參考 [CHANGELOG.md](./CHANGELOG.md)（目前版本：**`v2.0`**；舊版靜態網站標籤：**`v1.0`**）。

---

## 一、技術棧（Tech Stack）

- **前端框架**：React 18 + Vite 5
- **路由管理**：React Router 6（`HashRouter`，完整相容 GitHub Pages 並支援舊 `.html` 網址自動轉址）
- **介面與排版**：Bootstrap 5.3 + Modern CSS3（CSS Variables、Grid / Flexbox、毛玻璃效果、`clamp()` 流體字級）
- **互動動畫**：Framer Motion
- **圖示與字體**：Font Awesome 6 Free（本地 CSS Webfont）+ Google Fonts（`Bebas Neue`、`Kdam Thmor Pro`、`Smooch`、`Inter`）
- **部署方式**：GitHub Actions（`.github/workflows/deploy.yml`）→ GitHub Pages

---

## 二、專案結構（三層分離，維護超簡單）

```text
├── .github/workflows/deploy.yml   # GitHub Pages 自動編譯與部署設定
├── public/                        # 純靜態檔案（會原封不動複製到 dist/）
│   ├── images/                    # 圖片與 GIF
│   ├── videos/                    # 影片
│   ├── profiles/                  # CV 與 Resume PDF
│   └── projects/                  # 專案 PDF 與獨立小遊戲 tic-tac-toe/
├── src/
│   ├── data/                      # 【第 1 層：資料】所有文字、圖片路徑、連結都在這裡
│   │   ├── profile.js             # 個人資料、學歷、技能標籤、社群連結
│   │   ├── projects.js            # 8 個階段、22 個專案
│   │   ├── activities.js          # 7 個活動相簿與影片清單
│   │   ├── tableTennis.js         # 桌球器材時期、賽事紀錄與精選影片
│   │   └── academic.js            # 學術與學習資源連結
│   ├── pages/                     # 【第 2 層：版面結構】決定文字擺在哪裡與頁面互動
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── ActivitiesPage.jsx
│   │   ├── HobbiesPage.jsx
│   │   ├── HobbiesTTPage.jsx
│   │   ├── HobbiesAcaPage.jsx
│   │   └── ContactPage.jsx
│   ├── components/                # 共用 UI 元件（Navbar、Masthead、Footer、Search、Lightbox 等）
│   ├── styles/global.css          # 【第 3 層：樣式】顏色、字體、欄寬比例、RWD 斷點
│   ├── App.jsx                    # 路由與全域版面
│   └── main.jsx                   # React 進入點
├── tooling/
│   ├── verify-assets.mjs          # 大小寫敏感資源檢查腳本
│   └── postbuild.mjs              # 產生 dist/.nojekyll 與舊網址轉址 HTML
├── CHANGELOG.md                   # 版本更新紀錄
├── index.html                     # Vite SPA 入口
├── vite.config.js                 # Vite 設定（base: './'）
└── package.json
```

---

## 三、本機預覽與指令說明

> **注意**：改用 React + Vite 後，瀏覽器無法直接讀取根目錄的 `.jsx` 檔案，因此**請改用 `npm run dev` 取代 VS Code 的 Go Live 插件**（功能完全一樣，存檔畫面就會即時更新）。
> 若在 Windows PowerShell 遇到 `.ps1` 執行權限限制，請改用 **`npm.cmd`**。

```powershell
# 1. 安裝套件（首次使用或拉下新套件時）
npm.cmd install

# 2. 啟動本機開發預覽伺服器（React 版 Go Live，存檔即熱更新）
npm.cmd run dev

# 3. 檢查所有圖片/影片/PDF 路徑是否存在且大小寫完全正確
npm.cmd run verify

# 4. 打包正式版靜態網站至 dist/
npm.cmd run build

# 5. 在本機預覽 dist/ 正式打包結果
npm.cmd run preview
```

---

## 四、如何新增或修改內容？

所有內容都整理在 `src/data/`，不需要再複製貼上一整段 HTML `<div>`：

- **新增桌球賽事或器材**：編輯 `src/data/tableTennis.js`（照片放在 `public/images/hobbies/TT/`）。最上方的總場次、總勝敗、生涯勝率 % 與篩選年份按鈕都會**自動更新**。
- **新增專案**：編輯 `src/data/projects.js`，在對應階段的 `projects` 陣列加上一筆資料。
- **新增活動相簿**：將照片／影片放入 `public/images/activities/<資料夾>/`，並在 `src/data/activities.js` 新增項目。
- **更新 CV / Resume PDF**：將新版 PDF 放入 `public/profiles/`，並更新 `src/data/profile.js` 內的 `documents` 路徑。
- **新增學術資源**：編輯 `src/data/academic.js`。

> **想調整頁面版型或確認欄位顯示位置**：直接到對應的 `src/pages/*.jsx` 搜尋欄位名稱（例如 `ev.title`），或在網頁按 **右鍵 → 檢查 (Inspect)** 查看 class 名稱後到 `src/styles/global.css` 調整樣式。

---

## 五、合併回 `main` 與 GitHub Pages 自動部署設定

由於 GitHub Pages 只能直接顯示純 HTML/CSS/JS，無法直接解讀 React 的 `.jsx` 原始碼，因此需要透過 **GitHub Actions** 在每次 `git push` 到 `main` 時自動於雲端執行 `npm run build` 並發布 `dist/` 結果。

### 1. 合併並推送至 GitHub（含版本標籤）

```powershell
git checkout main
git merge feat/modernize-website
git push origin main
git push origin --tags
```

### 2. 在 GitHub 啟用 Actions 部署（只需設定一次）

1. 打開 GitHub Repo 頁面，進入 **Settings → Pages**。
2. 在 **Build and deployment → Source** 下拉選單中，將原本的 `Deploy from a branch` 改選為 **`GitHub Actions`**。
3. 之後只要 `push` 到 `main`（或至 **Actions** 分頁手動觸發 `Deploy to GitHub Pages`），GitHub 就會自動完成 **資產檢查 → 編譯 → 部署**。

舊版書籤連結（如 `/about.html`、`/projects.html`、`/activities.html`、`/hobbies.html`、`/hobbies_TT.html`、`/hobbies_Aca.html`、`/contact.html`）仍會自動導向對應的新版 SPA 路由；獨立小遊戲仍保留於 `projects/tic-tac-toe/dst/index.html`。

---

## 六、版本標籤（Git Tags）

本 repo 使用 Git Tag 保留重要版本快照：

- **`v1.0`**：舊版 HTML + Bootstrap 4 靜態網站（`aa396b4`）
- **`v2.0`**：新版 Vite + React 現代化 SPA 網站

```powershell
# 查看所有版本標籤
git tag -n

# 暫時切回舊版 v1.0 檢視
git checkout v1.0

# 切回 main（或新版分支）
git checkout main

# 若想從舊版 v1.0 另外拉一條分支修改
git checkout -b legacy-v1 v1.0
```
