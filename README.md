# 2027 NXT Fresh 人才培育計畫｜海外班課程（馬來西亞吉隆坡）

本專案為 **2027 NXT Fresh 海外班（馬來西亞吉隆坡）** 招募一頁式互動網頁完整部署包，已預先配置好 GitHub Pages 相對路徑結構，解壓縮後直接上傳至 GitHub Repository 根目錄即可上線。

## 專案目錄結構

```text
├── index.html                   # 主網頁結構（已整合 2025 五位學長姐真實見證）
├── README.md                    # GitHub Pages 部署說明
└── assets/
    ├── css/
    │   └── style.css            # 瑞士極簡商務風格與響應式動效樣式表
    ├── js/
    │   └── app.js               # 互動邏輯（學員見證展開、17 張燈箱、9 天行程、徵選四合一工具箱）
    └── images/                  # 26 張本地預置佔位圖檔（解壓即用，可直接替換為實拍照片）
        ├── hero-kl-towers.png
        ├── feature-01-workshop.png ~ feature-03-impact.png
        ├── retro-01.png ~ retro-17.png
        └── avatar-wu.png, avatar-lin.png, avatar-zheng.png, avatar-shen.png, avatar-cai.png
```

## 替換實拍照片指南

只需將真實照片依相同檔名覆蓋 `assets/images/` 內對應檔案（建議維持 `.png` 副檔名，或同步修改 `assets/js/app.js` 路徑）即可無縫更新：
- **學長姐大頭照**：`avatar-wu.png`（吳玟璇）、`avatar-lin.png`（林柏丞）、`avatar-zheng.png`（鄭雅竹）、`avatar-shen.png`（沈于暄）、`avatar-cai.png`（蔡佩璇）。
- **歷屆回顧燈箱**：`retro-01.png` 至 `retro-17.png`。
