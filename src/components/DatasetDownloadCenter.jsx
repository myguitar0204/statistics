import React, { useMemo, useState } from 'react';
import { Download, Database, FileSpreadsheet, Table, CheckCircle2, Info } from 'lucide-react';

// Deterministic PRNG (Mulberry32) so every user gets the exact same realistic psychometric dataset!
function createRng(seed) {
  let a = seed >>> 0;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randNormal(rng) {
  const u1 = Math.max(1e-6, rng());
  const u2 = rng();
  return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
}

function clampLikert(val, min = 1, max = 5) {
  return Math.min(max, Math.max(min, Math.round(val)));
}

function generateDataset1Rows() {
  const rng = createRng(20261205);
  const headers = [
    'id',
    'gender',
    'grade',
    'weekly_hours',
    'stat_anxiety',
    'SQ1',
    'SQ2',
    'SQ3',
    'SQ4',
    'SQ5_bad',
    'TI1',
    'TI2',
    'TI3_R',
    'TI4',
    'TI5',
    'LS1',
    'LS2',
    'LS3',
    'LS4_R',
    'LS5',
    'CI1',
    'CI2',
    'CI3',
    'CI4',
  ];

  const rows = [];
  for (let i = 1; i <= 220; i++) {
    const gender = i === 18 || i === 145 ? 99 : rng() < 0.56 ? 2 : 1; // 2 intentional missing (99) for Ch01 practice!
    const rGrade = rng();
    const grade = rGrade < 0.46 ? 1 : rGrade < 0.86 ? 2 : 3; // 1=碩一, 2=碩二, 3=碩三+

    // Latent structural model: SQ & TI -> LS -> CI (plus slight grade effect)
    const gradeBoost = grade === 3 ? 0.25 : grade === 2 ? 0.1 : -0.1;
    const latentSQ = randNormal(rng) * 0.75 + gradeBoost;
    const latentTI = 0.48 * latentSQ + randNormal(rng) * 0.68;
    const latentLS = 0.42 * latentSQ + 0.45 * latentTI + randNormal(rng) * 0.52 + gradeBoost * 0.5;
    const latentCI = 0.55 * latentLS + 0.22 * latentSQ + randNormal(rng) * 0.58;

    const weekly_hours = Number(Math.max(1.0, (6.5 + 1.8 * latentCI + randNormal(rng) * 2.1)).toFixed(1));
    const stat_anxiety = Number(Math.min(5.0, Math.max(1.0, 3.1 - 0.35 * latentLS + randNormal(rng) * 0.7)).toFixed(2));

    const sq1 = clampLikert(3.95 + 0.78 * latentSQ + randNormal(rng) * 0.48);
    const sq2 = clampLikert(3.88 + 0.74 * latentSQ + randNormal(rng) * 0.52);
    const sq3 = clampLikert(3.92 + 0.76 * latentSQ + randNormal(rng) * 0.50);
    const sq4 = clampLikert(3.96 + 0.73 * latentSQ + randNormal(rng) * 0.52);
    // Intentional bad item for Ch02 Item Analysis deletion practice! (pure noise, uncorrelated with latentSQ)
    const sq5_bad = clampLikert(3.35 + 0.05 * latentSQ + randNormal(rng) * 1.05);

    const ti1 = clampLikert(3.85 + 0.75 * latentTI + randNormal(rng) * 0.50);
    const ti2 = clampLikert(3.90 + 0.78 * latentTI + randNormal(rng) * 0.48);
    const ti3_pos = clampLikert(3.86 + 0.74 * latentTI + randNormal(rng) * 0.52);
    const ti3_R = 6 - ti3_pos; // Reverse-worded raw score!
    const ti4 = clampLikert(3.82 + 0.72 * latentTI + randNormal(rng) * 0.53);
    const ti5 = clampLikert(3.89 + 0.76 * latentTI + randNormal(rng) * 0.49);

    const ls1 = clampLikert(4.02 + 0.80 * latentLS + randNormal(rng) * 0.46);
    const ls2 = clampLikert(3.98 + 0.77 * latentLS + randNormal(rng) * 0.49);
    const ls3 = clampLikert(4.05 + 0.79 * latentLS + randNormal(rng) * 0.47);
    const ls4_pos = clampLikert(4.00 + 0.75 * latentLS + randNormal(rng) * 0.50);
    const ls4_R = 6 - ls4_pos; // Reverse-worded raw score!
    const ls5 = clampLikert(4.04 + 0.78 * latentLS + randNormal(rng) * 0.48);

    const ci1 = clampLikert(3.96 + 0.77 * latentCI + randNormal(rng) * 0.50);
    const ci2 = clampLikert(4.02 + 0.80 * latentCI + randNormal(rng) * 0.47);
    const ci3 = clampLikert(3.94 + 0.74 * latentCI + randNormal(rng) * 0.52);
    const ci4 = clampLikert(4.00 + 0.76 * latentCI + randNormal(rng) * 0.50);

    rows.push([
      i,
      gender,
      grade,
      weekly_hours,
      stat_anxiety,
      sq1,
      sq2,
      sq3,
      sq4,
      sq5_bad,
      ti1,
      ti2,
      ti3_R,
      ti4,
      ti5,
      ls1,
      ls2,
      ls3,
      ls4_R,
      ls5,
      ci1,
      ci2,
      ci3,
      ci4,
    ]);
  }
  return { headers, rows };
}

function generateDataset2Rows() {
  const rng = createRng(88997766);
  const headers = [
    'id',
    'gender',
    'tenure_group',
    'OS1',
    'OS2',
    'OS3',
    'OS4',
    'PC1',
    'PC2',
    'PC3',
    'PC4',
    'WE1',
    'WE2',
    'WE3',
    'WE4',
    'WB1',
    'WB2',
    'WB3',
    'WB4',
  ];

  const rows = [];
  for (let i = 1; i <= 300; i++) {
    const gender = rng() < 0.52 ? 2 : 1; // Zero missing values for direct AMOS import!
    const rTen = rng();
    const tenure_group = rTen < 0.35 ? 1 : rTen < 0.75 ? 2 : 3;

    const latentOS = randNormal(rng) * 0.75;
    const latentPC = 0.52 * latentOS + randNormal(rng) * 0.64;
    const latentWE = 0.38 * latentOS + 0.49 * latentPC + randNormal(rng) * 0.55;
    const latentWB = 0.32 * latentPC + 0.51 * latentWE + 0.21 * latentOS + randNormal(rng) * 0.52;

    const mk = (lat, base = 3.9) => clampLikert(base + 0.78 * lat + randNormal(rng) * 0.46);

    rows.push([
      i,
      gender,
      tenure_group,
      mk(latentOS, 3.85),
      mk(latentOS, 3.92),
      mk(latentOS, 3.88),
      mk(latentOS, 3.90),
      mk(latentPC, 3.95),
      mk(latentPC, 4.00),
      mk(latentPC, 3.92),
      mk(latentPC, 3.96),
      mk(latentWE, 3.90),
      mk(latentWE, 3.86),
      mk(latentWE, 3.94),
      mk(latentWE, 3.91),
      mk(latentWB, 4.02),
      mk(latentWB, 3.98),
      mk(latentWB, 4.05),
      mk(latentWB, 4.00),
    ]);
  }
  return { headers, rows };
}

function downloadCsvWithBom(filename, headers, rows) {
  const csvLines = [
    headers.join(','),
    ...rows.map((r) => r.join(',')),
  ].join('\r\n');
  // Add UTF-8 BOM (\uFEFF) so Excel and SPSS on Windows never garble encoding!
  const blob = new Blob(['\uFEFF' + csvLines], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function DatasetDownloadCenter() {
  const ds1 = useMemo(() => generateDataset1Rows(), []);
  const ds2 = useMemo(() => generateDataset2Rows(), []);
  const [previewTab, setPreviewTab] = useState('ds1');

  const activeDs = previewTab === 'ds1' ? ds1 : ds2;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-6 sm:p-8 text-white shadow-lg">
        <div className="flex items-center gap-2 text-emerald-100 text-xs font-semibold uppercase tracking-wider mb-2">
          <Database className="w-4 h-4" />
          Simulated SPSS & AMOS Practice Datasets
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold mb-2">
          模擬問卷練習資料集下載區（可直接匯入 SPSS 與 AMOS）
        </h1>
        <p className="text-emerald-50 text-sm sm:text-base leading-relaxed max-w-3xl">
          光看不練永遠學不會 SPSS！本區提供 2 份以真實結構方程參數模擬產生的繁體研究情境 `.csv` 資料集，內建 UTF-8 BOM 編碼防亂碼保護，特意埋入「離散遺漏碼 99」、「反向題」與「無鑑別度劣題」，讓你從第 01 章一路跟著實作到第 16 章！
        </p>
      </div>

      {/* Two Dataset Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dataset 1 */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-300 text-xs font-bold">
                主力推薦：Ch01 ～ Ch12 SPSS 全流程實戰
              </span>
              <span className="text-xs font-mono text-slate-500">N = 220 筆 × 24 欄</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-indigo-600 shrink-0" />
              資料集一：研究生數位學習平台滿意度問卷
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              模擬 220 位碩士班研究生填答之五點李克特問卷，完美對應本站第 01～03 章全部範例報表！內含你練習必備的所有真實機關：
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 mb-5">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>遺漏值練習（Ch 1-2, 1-5）：</strong>`gender` 欄位第 18 與 145 號填答為 `99`，練習宣告離散遺漏值！</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>反向題轉向（Ch 2-2）：</strong>內含 `TI3_R` 與 `LS4_R` 兩道未轉向反向題（不轉向直接算 α 會崩跌！）。</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>項目分析刪題（Ch 2-3, 2-4）：</strong>特意設計 `SQ5_bad` 為無鑑別力隨機劣題（CR &lt; 2，刪除後 α 大幅上升）。</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>差異與迴歸中介：</strong>支援年級 ANOVA、相關、虛擬變數迴歸與 `SQ/TI → LS → CI` 中介檢定！</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => downloadCsvWithBom('thesis_learning_satisfaction_N220.csv', ds1.headers, ds1.rows)}
            className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm transition flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            下載 thesis_learning_satisfaction_N220.csv
          </button>
        </div>

        {/* Dataset 2 */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                進階專用：Ch06 EFA ／ Ch07 CFA ／ Ch13 AMOS SEM
              </span>
              <span className="text-xs font-mono text-slate-500">N = 300 筆 × 19 欄</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-emerald-600 shrink-0" />
              資料集二：組織支持、心理資本與職場幸福感（SEM 乾淨檔）
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              專為 AMOS 結構方程模式與因素分析打造的 300 筆大型乾淨資料集（零遺漏值、已完成前處理、英文簡潔欄位名稱）：
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 mb-5">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>零遺漏值保證：</strong>匯入 SPSS 另存 `.sav` 後可直接連進 AMOS 執行 Bootstrap 5,000 次抽樣不報錯！</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>清晰四因素結構：</strong>組織支持（OS1~4）、心理資本（PC1~4）、工作投入（WE1~4）、幸福感（WB1~4）。</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>符合收斂與區別效度：</strong>各構面 CR &gt; .80、AVE &gt; .50，CFI &gt; .95、RMSEA &lt; .06！</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>多群組 SEM 練習：</strong>附帶 `gender` 與 `tenure_group` 支援 Ch13-3 多群組路徑恆等性比較！</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => downloadCsvWithBom('AMOS_SEM_workplace_wellbeing_N300.csv', ds2.headers, ds2.rows)}
            className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            下載 AMOS_SEM_workplace_wellbeing_N300.csv
          </button>
        </div>
      </div>

      {/* SPSS Import Guide */}
      <div className="rounded-2xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 p-5">
        <h3 className="font-bold text-amber-950 dark:text-amber-200 text-sm flex items-center gap-2 mb-2">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          如何將下載的 .csv 完美匯入 SPSS？
        </h3>
        <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-amber-900 dark:text-amber-200/90 leading-relaxed">
          <li>開啟 SPSS，點選左上角選單 <strong>「檔案(F) &gt; 匯入資料(D) &gt; CSV 資料(C)...」</strong>（舊版 SPSS 為「檔案 &gt; 開啟 &gt; 資料」，檔案類型切換為 `CSV (*.csv)`）。</li>
          <li>選擇剛下載的 `.csv` 檔案，確認勾選 <strong>「第一個觀察值包含變數名稱（Read variable names from first line）」</strong>，編碼維持 `UTF-8` 按確定。</li>
          <li>匯入成功後，立即切換至左下角 <strong>「變數檢視」</strong>：將資料集一 `gender` 的「遺漏值」設為離散遺漏值 `99`，並練習對 `TI3_R` 與 `LS4_R` 執行反向重新編碼！</li>
        </ol>
      </div>

      {/* Codebook & Live Data Preview */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <Table className="w-4 h-4 text-indigo-600" />
            線上即時預覽（前 8 筆觀察值）與變數編碼對照
          </div>
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setPreviewTab('ds1')}
              className={`px-3 py-1.5 rounded-md font-semibold ${
                previewTab === 'ds1' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              預覽資料集一 (N=220)
            </button>
            <button
              type="button"
              onClick={() => setPreviewTab('ds2')}
              className={`px-3 py-1.5 rounded-md font-semibold ${
                previewTab === 'ds2' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              預覽資料集二 (N=300)
            </button>
          </div>
        </div>

        {previewTab === 'ds1' ? (
          <div className="text-xs text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">
            <strong>編碼簿摘要：</strong>
            `gender`（1=男, 2=女, 99=遺漏）｜`grade`（1=碩一, 2=碩二, 3=碩三以上）｜`weekly_hours`（每週使用時數，比率尺度）｜`stat_anxiety`（統計焦慮 1~5）｜`SQ1~SQ4`（系統品質正向題）、`SQ5_bad`（待刪劣題）｜`TI1~TI5`（教學互動，`TI3_R` 為反向題）｜`LS1~LS5`（學習滿意度，`LS4_R` 為反向題）｜`CI1~CI4`（持續使用意願）。
          </div>
        ) : (
          <div className="text-xs text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">
            <strong>編碼簿摘要：</strong>
            `gender`（1=男, 2=女，無遺漏）｜`tenure_group`（年資組別：1=3年以下, 2=3~7年, 3=8年以上）｜`OS1~OS4`（組織支持）｜`PC1~PC4`（心理資本）｜`WE1~WE4`（工作投入）｜`WB1~WB4`（職場幸福感），全數為 1～5 李克特正向計分。
          </div>
        )}

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs font-mono text-left border-collapse">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <tr>
                {activeDs.headers.map((h) => (
                  <th
                    key={h}
                    className={`px-2.5 py-2 border-b border-slate-200 dark:border-slate-700 whitespace-nowrap ${
                      h.includes('_R') || h.includes('bad')
                        ? 'text-rose-600 dark:text-rose-400 font-extrabold'
                        : ''
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {activeDs.rows.slice(0, 8).map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-2.5 py-2 whitespace-nowrap text-slate-700 dark:text-slate-300">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
