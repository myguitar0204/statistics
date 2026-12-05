# 論文統計實戰互動學習網（SPSS / AMOS 導向 · APA 第七版）

專為零基礎量化研究碩博士生打造的互動式統計實戰與論文寫作平台。

## 啟動方式

```bash
npm install
npm run dev
```

開啟瀏覽器前往 `http://localhost:5173` 即可使用。

## 專案架構

- `src/data/chapters/ch01.js` ～ `ch16.js`：模組化 16 章教材內容（Phase 1 已完整建置 Ch01～Ch03 共 12 小節五大標準模組，Ch04～Ch16 已建立擴充框架）。
- `src/components/InteractiveWidgets.jsx`：基於 Recharts 的 6 座統計互動實驗室（樣本數與 p 值模擬、常態偏態與遺漏碼災難模擬、反向題對稱計分器、極端組 27% 決斷值 CR 圖表、Spearman-Brown 信度曲線、CR & AVE 即時計算器、信效度標靶圖）。
- `src/components/DecisionTreeTool.jsx`：「我該用哪種統計方法？」自變數 × 依變數互動決策樹。
- `src/components/DatasetDownloadCenter.jsx`：2 份支援 SPSS / AMOS 實作演練的 UTF-8 BOM `.csv` 模擬問卷資料集與線上編碼簿預覽。
- `src/components/SectionViewer.jsx` & `src/components/Sidebar.jsx`：五大教學模組閱讀器、三線表紅框重點連動、APA 第七版一鍵複製範本、情境小測驗及 `localStorage` 學習進度追蹤。
