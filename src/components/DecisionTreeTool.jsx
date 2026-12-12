import React, { useState, useMemo } from 'react';
import { GitBranch, ArrowRight, Compass, AlertCircle, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';

const IV_OPTIONS = [
  { id: 'none', label: '無自變數（單一組別與理論值比較／探索分群）', badge: '單變數／分群' },
  { id: 'cat2_ind', label: '類別變數（2 組獨立樣本，如：男 vs. 女、實驗組 vs. 對照組）', badge: '二分獨立' },
  { id: 'cat2_pair', label: '類別變數（2 組相依／配對樣本，如：同一群人前測 vs. 後測）', badge: '二分相依' },
  { id: 'cat3_ind', label: '類別變數（3 組以上獨立樣本，如：碩一 vs. 碩二 vs. 碩三）', badge: '多組獨立' },
  { id: 'cat3_pair', label: '類別變數（3 次以上重複測量，如：教學前、中、後三次）', badge: '多組相依' },
  { id: 'cont_single', label: '連續變數／李克特構面均分（1 個 X，探討關聯或預測）', badge: '單一連續' },
  { id: 'cont_multi', label: '多個連續／混合自變數（含虛擬變數、中介 M 或干擾 W）', badge: '多變數／模型' },
];

const DV_OPTIONS = [
  { id: 'cat', label: '類別／名目變數（如：是否購買、偏好方案 A/B/C）', badge: '類別 Y' },
  { id: 'ord_nonnormal', label: '次序變數 或 小樣本嚴重非常態（n < 30 且偏態極端）', badge: '無母數 Y' },
  { id: 'cont_normal', label: '連續變數／李克特構面均分（符合常態假設，|偏態| < 2）', badge: '連續常態 Y' },
  { id: 'latent_sem', label: '多個潛在構面（含多個觀察題項，欲同時考量測量誤差）', badge: '潛在構面 SEM' },
];

const QUICK_SCENARIOS = [
  {
    title: '預試問卷剛收回，想挑掉爛題目並看量表穩不穩',
    iv: 'none',
    dv: 'latent_sem',
    extra: 'scale_check',
  },
  {
    title: '比較「男性 vs. 女性」研究生的學習滿意度差異',
    iv: 'cat2_ind',
    dv: 'cont_normal',
    extra: 'none',
  },
  {
    title: '比較「碩一、碩二、碩三以上」三個年級的滿意度差異',
    iv: 'cat3_ind',
    dv: 'cont_normal',
    extra: 'none',
  },
  {
    title: '檢驗「性別」與「是否曾使用 AI 工具（是／否）」有無關聯',
    iv: 'cat2_ind',
    dv: 'cat',
    extra: 'none',
  },
  {
    title: '探討「系統品質、教學互動」能否正向預測「持續使用意願」',
    iv: 'cont_multi',
    dv: 'cont_normal',
    extra: 'direct_reg',
  },
  {
    title: '驗證「學習滿意度」的中介效果與「自主學習」的干擾效果',
    iv: 'cont_multi',
    dv: 'cont_normal',
    extra: 'med_mod',
  },
  {
    title: '用 AMOS 跑完整「驗證型因素分析（CFA）＋結構方程模式（SEM）」',
    iv: 'cont_multi',
    dv: 'latent_sem',
    extra: 'sem_full',
  },
  {
    title: '實驗組只有 18 人（非常態），想比較「上課前 vs. 上課後」成績進步',
    iv: 'cat2_pair',
    dv: 'ord_nonnormal',
    extra: 'none',
  },
];

export default function DecisionTreeTool({ onNavigateSection }) {
  const [ivType, setIvType] = useState('cat3_ind');
  const [dvType, setDvType] = useState('cont_normal');
  const [extraGoal, setExtraGoal] = useState('none');

  const recommendation = useMemo(() => {
    // Special Scale / Factor / Cluster cases
    if (ivType === 'none' && dvType === 'latent_sem') {
      return {
        method: '項目分析 ＋ 信度分析（Cronbach\'s α）＋ 探索型／驗證型因素分析（EFA / CFA）',
        software: 'SPSS & AMOS',
        spssPath: 'SPSS：分析 > 尺度 > 信度分析 ／ 分析 > 維度縮減 > 因素分析；AMOS：CFA 測量模式',
        keyMetrics: ['決斷值 CR ≥ 3.00', 'Cronbach\'s α ≥ .70', 'KMO > .80', 'AVE ≥ .50 & CR ≥ .70'],
        why: '在檢驗任何研究假設前，必須先確認你的問卷題項具備鑑別力、內部一致性信度與建構效度（收斂與區別效度）！',
        targetChapters: [
          { chId: 'ch02', secId: '2-4', label: 'Chapter 02 項目分析（2-4 綜合報表）' },
          { chId: 'ch03', secId: '3-1', label: 'Chapter 03 信度與效度分析（3-1 & 3-2）' },
          { chId: 'ch06', secId: '6-1', label: 'Chapter 06 探索型因素分析（6-1 & 6-2）' },
          { chId: 'ch07', secId: '7-1', label: 'Chapter 07 驗證型因素分析 CFA（7-1 & 7-2）' },
        ],
      };
    }

    if (dvType === 'latent_sem') {
      return {
        method: '結構方程模式（SEM：先跑 CFA 測量模式，再跑結構模式／多群組比較）',
        software: 'AMOS',
        spssPath: 'AMOS：繪製潛在橢圓與指標方框 ＞ View > Analysis Properties (勾選 Standardized & Bootstrap) ＞ Calculate Estimates',
        keyMetrics: ['χ²/df < 3.0', 'CFI & TLI > .90', 'RMSEA < .08', '標準化路徑係數 β 與 p 值'],
        why: '當自變數與依變數皆為「由多個題項衡量的潛在構面」，且欲同時估計測量誤差與多條路徑（含中介或跨群組比較）時，SEM 是最具公信力的方法。',
        targetChapters: [
          { chId: 'ch03', secId: '3-2', label: 'Chapter 03 效度分析（CR 與 AVE 計算器）' },
          { chId: 'ch07', secId: '7-1', label: 'Chapter 07 驗證型因素分析 CFA（7-1 & 7-2）' },
          { chId: 'ch13', secId: '13-1', label: 'Chapter 13 結構方程模式 SEM（13-1 ~ 13-3）' },
        ],
      };
    }

    if (ivType === 'none') {
      if (dvType === 'cat') {
        return {
          method: '次數分配表 ＋ 卡方適合度檢定（或二項式檢定）',
          software: 'SPSS',
          spssPath: '分析 > 無母數檢定 > 舊式對話框 > 卡方(C)... 或 二項式(B)...',
          keyMetrics: ['χ² 值', '自由度 df', '漸近顯著性 p 值', '有效百分比 (%)'],
          why: '無自變數且觀察單一類別變數各選項比例是否符合理論期望比例（例如贊成與反對是否各佔 50%）。',
          targetChapters: [
            { chId: 'ch01', secId: '1-1', label: 'Chapter 01 樣本次數分配判讀（1-1）' },
            { chId: 'ch14', secId: '14-2', label: 'Chapter 14 無母數：適合性／二項式檢定（14-2, 14-3）' },
          ],
        };
      }
      if (dvType === 'ord_nonnormal') {
        return {
          method: '單一樣本中位數／柯－史單一樣本檢定（K-S 檢定）',
          software: 'SPSS',
          spssPath: '分析 > 無母數檢定 > 單一樣本（或舊式對話框 > 單一樣本 K-S）',
          keyMetrics: ['中位數 Mdn', '四分位距 IQR', 'K-S Z 統計量與 p 值'],
          why: '單一組別在非常態或次序尺度下檢驗分配型態或中位數位置。',
          targetChapters: [
            { chId: 'ch14', secId: '14-4', label: 'Chapter 14 柯－史單一樣本檢定（14-4）' },
          ],
        };
      }
      return {
        method: '單一樣本 t 檢定（比較理論中立值如 3.0） ／ 或 集群分析（將受訪者分客群）',
        software: 'SPSS',
        spssPath: '分析 > 比較平均數法 > 單一樣本 T 檢定（輸入檢定值 3） ／ 分析 > 分類 > K-平均數集群',
        keyMetrics: ['平均數 M 與 SD', 't 值與 p 值', 'Cohen\'s d', '集群中心點分數'],
        why: '若想檢驗全體受訪者滿意度是否顯著高於普通水準（3 分），使用「單一樣本 t 檢定」；若想依多個連續構面把受訪者分成不同特徵族群，使用「集群分析」。',
        targetChapters: [
          { chId: 'ch04', secId: '4-3', label: 'Chapter 04 單一樣本 t 檢定（4-3）' },
          { chId: 'ch15', secId: '15-1', label: 'Chapter 15 集群分析（15-1）' },
        ],
      };
    }

    // DV is Categorical -> Cross-tab / Chi-square (or Logistic)
    if (dvType === 'cat') {
      return {
        method: '交叉分析 ＋ 卡方獨立性檢定（Chi-Square Test of Independence；期望次數不足改看 Fisher 精確檢定）',
        software: 'SPSS',
        spssPath: '分析(A) > 敘述統計(E) > 交叉表(C)... ＞ 統計量勾選「卡方」與「Phi 和 Cramér\'s V」',
        keyMetrics: ['Pearson χ² 值', '最小期望次數（須 ≥ 5）', '顯著性 p 值', 'Cramér\'s V 關聯強度'],
        why: '當依變數為類別變數（且自變數亦為類別變數，或已分組）時，無法計算平均數，必須透過列聯表與卡方檢定檢驗兩變數是否獨立或具顯著關聯！（註：若 X 為連續且 Y 為二元類別，進階論文可採用二元羅吉斯迴歸 Binary Logistic Regression）。',
        targetChapters: [
          { chId: 'ch05', secId: '5-3', label: 'Chapter 05 交叉分析與卡方獨立性檢定（5-1 ~ 5-3）' },
        ],
      };
    }

    // 2 Independent Groups
    if (ivType === 'cat2_ind') {
      if (dvType === 'ord_nonnormal') {
        return {
          method: 'Mann-Whitney U 檢定（兩獨立樣本無母數檢定）',
          software: 'SPSS',
          spssPath: '分析 > 無母數檢定 > 舊式對話框 > 兩個獨立樣本(I)...（勾選 Mann-Whitney U）',
          keyMetrics: ['各組中位數 Mdn', '平均等級 (Mean Rank)', 'Mann-Whitney U 與 Z 值', '雙尾 p 值'],
          why: '比較兩組獨立樣本（如實驗組 n=15 vs. 對照組 n=15），但樣本數太小或嚴重違反常態分配時，以等級取代原始分數進行檢定最為穩健。',
          targetChapters: [
            { chId: 'ch14', secId: '14-5', label: 'Chapter 14 兩獨立樣本檢定 Mann-Whitney U（14-5）' },
          ],
        };
      }
      return {
        method: '獨立樣本 t 檢定（Independent-Samples t-test）',
        software: 'SPSS',
        spssPath: '分析(A) > 比較平均數法(M) > 獨立樣本 T 檢定(T)...（先看 Levene 檢定決定讀第一列或第二列！）',
        keyMetrics: ['Levene 同質性檢定 Sig.', '兩組 M 與 SD', 't 值與自由度 df', '雙尾 p 值與 Cohen\'s d'],
        why: '自變數為「2 組獨立類別（如男 vs. 女）」，依變數為「連續常態尺度（如滿意度均分）」，標準方法即為獨立樣本 t 檢定。',
        targetChapters: [
          { chId: 'ch04', secId: '4-4', label: 'Chapter 04 獨立樣本 t 檢定（4-4）' },
          { chId: 'ch02', secId: '2-3', label: '先看實戰示範：Chapter 02-3 高低分組 t 檢定' },
          { chId: 'ch14', secId: '14-5', label: '無母數替代：Chapter 14-5 Mann-Whitney U' },
        ],
      };
    }

    // 2 Paired Groups
    if (ivType === 'cat2_pair') {
      if (dvType === 'ord_nonnormal') {
        return {
          method: 'Wilcoxon 符號等級檢定（兩相依樣本無母數檢定）',
          software: 'SPSS',
          spssPath: '分析 > 無母數檢定 > 舊式對話框 > 兩個相關樣本(2)...（勾選 Wilcoxon）',
          keyMetrics: ['正負等級個數', 'Z 統計量', '漸近顯著性 (雙尾) p 值', '前後測中位數 Mdn'],
          why: '同一群受試者前測與後測配對比較，因小樣本或非常態而改採 Wilcoxon 符號等級檢定。',
          targetChapters: [
            { chId: 'ch14', secId: '14-6', label: 'Chapter 14 兩相依樣本檢定 Wilcoxon（14-6）' },
          ],
        };
      }
      return {
        method: '成對樣本 t 檢定（相依樣本 t 檢定，Paired-Samples t-test）',
        software: 'SPSS',
        spssPath: '分析(A) > 比較平均數法(M) > 成對樣本 T 檢定(P)...（選入後測與前測配對變數）',
        keyMetrics: ['前後測差值平均數 M_diff', '配對 t 值', '自由度 df = n - 1', '雙尾 p 值與 Cohen\'s d_z'],
        why: '同一批受試者接受兩次測量（如教學介入前 vs. 後），兩次分數彼此相依，必須計算個人進步差值進行成對 t 檢定。',
        targetChapters: [
          { chId: 'ch04', secId: '4-5', label: 'Chapter 04 成對樣本 t 檢定（4-5）' },
          { chId: 'ch14', secId: '14-6', label: '無母數替代：Chapter 14-6 兩相依樣本檢定' },
        ],
      };
    }

    // 3+ Independent Groups
    if (ivType === 'cat3_ind') {
      if (dvType === 'ord_nonnormal') {
        return {
          method: 'Kruskal-Wallis H 檢定（多個獨立樣本無母數檢定）',
          software: 'SPSS',
          spssPath: '分析 > 無母數檢定 > 獨立樣本（或舊式對話框 > K 個獨立樣本）',
          keyMetrics: ['Kruskal-Wallis H (χ²)', '自由度 df = k - 1', '顯著性 p 值', 'Dunn 成對事後比較'],
          why: '三組以上獨立樣本但違反常態分配或屬次序尺度時，以 Kruskal-Wallis 檢定取代單因子 ANOVA。',
          targetChapters: [
            { chId: 'ch14', secId: '14-7', label: 'Chapter 14 多個獨立樣本檢定（14-7）' },
          ],
        };
      }
      return {
        method: '獨立樣本單因子變異數分析（One-Way ANOVA）＋ 事後多重比較（Scheffé 或 Games-Howell）',
        software: 'SPSS',
        spssPath: '分析 > 比較平均數法 > 單因子變異數分析 ＞ 選項勾選「變異數同質性檢定 & Welch」＞ 事後檢定勾選「Scheffé（同質時）與 Games-Howell（異質時）」',
        keyMetrics: ['Levene 檢定 Sig.', '整體 F 值（或 Welch F）與 p 值', '效果量 η²', '事後比較大小不等式（如碩三 > 碩一）'],
        why: '當分組自變數為 3 組以上（如三個年級、四種教學方案），依變數為連續常態變數時，使用單因子 ANOVA 並在整體顯著後執行事後比較找出哪兩組有差！',
        targetChapters: [
          { chId: 'ch08', secId: '8-2', label: 'Chapter 08 單因子變異數分析（8-1 & 8-2）' },
          { chId: 'ch14', secId: '14-7', label: '無母數替代：Chapter 14-7 Kruskal-Wallis 檢定' },
        ],
      };
    }

    // 3+ Paired Groups
    if (ivType === 'cat3_pair') {
      return {
        method:
          dvType === 'ord_nonnormal'
            ? 'Friedman 檢定（多個相依樣本無母數檢定）'
            : '單因子重複量數變異數分析（Repeated-Measures ANOVA；非常態改用 Friedman 檢定）',
        software: 'SPSS',
        spssPath:
          dvType === 'ord_nonnormal'
            ? '分析 > 無母數檢定 > 舊式對話框 > K 個相關樣本（勾選 Friedman）'
            : '分析 > 一般線性模式 > 重複量數(R)...（注意檢驗 Mauchly 球形假設！）',
        keyMetrics: ['Mauchly 球形檢定 / Greenhouse-Geisser 校正', 'F 值或 Friedman χ²', '事後成對比較 Bonferroni'],
        why: '同一群受試者跨越 3 個以上時間點（前測、後測、追蹤測）重複測量同一連續／次序依變數。',
        targetChapters: [
          { chId: 'ch14', secId: '14-8', label: 'Chapter 14 多個相依樣本檢定 Friedman（14-8）' },
        ],
      };
    }

    // Single Continuous IV
    if (ivType === 'cont_single') {
      if (dvType === 'ord_nonnormal') {
        return {
          method: 'Spearman 等級相關分析（Spearman\'s rho, ρ）',
          software: 'SPSS',
          spssPath: '分析(A) > 相關(C) > 雙變異數(B)...（取消 Pearson，改勾選 Spearman）',
          keyMetrics: ['Spearman ρ 相關係數 (-1 ~ +1)', '雙尾顯著性 p 值', '有效樣本數 N'],
          why: '探討兩個次序變數（如名次）或非常態連續變數之間的單調等級關聯。',
          targetChapters: [
            { chId: 'ch09', secId: '9-3', label: 'Chapter 09 Spearman 等級相關（9-3）' },
          ],
        };
      }
      return {
        method: 'Pearson 積差相關分析（雙向關聯）＋ 簡單線性迴歸分析（X 預測 Y）',
        software: 'SPSS',
        spssPath: '相關：分析 > 相關 > 雙變異數（勾選 Pearson）；迴歸：分析 > 迴歸 > 線性',
        keyMetrics: ['Pearson r 係數', '決定係數 R²', '標準化迴歸係數 β', 't 值與 p 值'],
        why: '若只想看兩連續變數「有沒有直線共變關係（不分因果）」，用 Pearson 積差相關；若理論明確主張「X 正向影響／預測 Y」，則進一步跑簡單線性迴歸！',
        targetChapters: [
          { chId: 'ch09', secId: '9-2', label: 'Chapter 09 積差相關（9-1 & 9-2）' },
          { chId: 'ch10', secId: '10-1', label: 'Chapter 10 迴歸分析（10-1）' },
        ],
      };
    }

    // Multi Continuous / Dummy / Mediation / Moderation
    if (extraGoal === 'med_mod') {
      return {
        method: '階層迴歸分析 ／ Hayes PROCESS 拔靴法 ／ AMOS 徑路與中介干擾分析',
        software: 'SPSS & AMOS',
        spssPath: 'SPSS：分析 > 迴歸 > 線性（下一頁分層）／ PROCESS Model 4 (中介) & Model 1 (干擾)；AMOS：Bootstrap 5000 次',
        keyMetrics: ['間接效果 95% 信賴區間不含 0（中介）', '中心化交乘項 X×W 顯著與 ΔR²（干擾）', '簡單斜率圖'],
        why: '當模型包含「中介變數 M（X→M→Y）」或「干擾變數 W（調節 X→Y 斜率）」時，需採用階層迴歸、PROCESS 或 AMOS 拔靴法檢驗間接效果與交乘項！',
        targetChapters: [
          { chId: 'ch01', secId: '1-4', label: 'Chapter 01 變數組合關係觀念（1-4）' },
          { chId: 'ch11', secId: '11-1', label: 'Chapter 11 徑路分析（11-1 & 11-2）' },
          { chId: 'ch12', secId: '12-1', label: 'Chapter 12 中介變數與干擾變數（12-1 ~ 12-5）' },
        ],
      };
    }

    return {
      method: '多元線性迴歸分析（若含類別自變數則先轉 k-1 個「虛擬變數 Dummy Variables」）',
      software: 'SPSS',
      spssPath: '分析(A) > 迴歸(R) > 線性(L)... ＞ 統計量必勾「共線性診斷 (VIF)」與「Durbin-Watson」',
      keyMetrics: ['整體模型 F 值與調整後 Adj. R²', '各變數標準化係數 β 與 p 值', 'VIF < 10（嚴格 < 5）無共線性'],
      why: '多個連續（或虛擬編碼後的類別）自變數同時預測一個連續常態依變數，評估整體解釋變異量 R² 以及哪一個自變數的影響力（|β|）最大！',
      targetChapters: [
        { chId: 'ch10', secId: '10-1', label: 'Chapter 10 虛擬變數與迴歸分析（10-1 ~ 10-3）' },
        { chId: 'ch12', secId: '12-1', label: '進階延伸：Chapter 12 中介與干擾變數' },
      ],
    };
  }, [ivType, dvType, extraGoal]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-6 sm:p-8 text-white shadow-lg">
        <div className="flex items-center gap-2 text-indigo-100 text-xs font-semibold uppercase tracking-wider mb-2">
          <Compass className="w-4 h-4" />
          Statistical Method Decision Tree
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold mb-2">
          「我該用哪種統計方法？」互動決策樹診斷工具
        </h1>
        <p className="text-indigo-100 text-sm sm:text-base leading-relaxed max-w-3xl">
          選錯統計方法是碩士論文計畫書審查最常被退件的原因！只要點選你的「自變數（X）型態」與「依變數（Y）型態」（或直接點選下方常見研究情境），系統立即為你配對正確的檢定方法、SPSS/AMOS 操作路徑與對應章節。
        </p>
      </div>

      {/* Quick Scenario Pills */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white mb-3">
          <Sparkles className="w-4 h-4 text-amber-500" />
          研究生高頻情境一鍵帶入（點擊測試）：
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {QUICK_SCENARIOS.map((sc, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setIvType(sc.iv);
                setDvType(sc.dv);
                setExtraGoal(sc.extra);
              }}
              className="text-left px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center justify-between gap-2"
            >
              <span>{sc.title}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 text-indigo-500" />
            </button>
          ))}
        </div>
      </div>

      {/* Step 1 & Step 2 Selector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* IV Selector */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
              1
            </span>
            <h2 className="font-bold text-slate-900 dark:text-white">
              步驟一：你的「自變數（X，原因／分組）」是什麼型態？
            </h2>
          </div>
          <div className="space-y-2">
            {IV_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setIvType(opt.id);
                  if (opt.id !== 'cont_multi') setExtraGoal('none');
                }}
                className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between gap-3 ${
                  ivType === opt.id
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-950 dark:text-indigo-100 ring-1 ring-indigo-600'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="text-xs sm:text-sm font-medium">{opt.label}</span>
                <span className="shrink-0 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  {opt.badge}
                </span>
              </button>
            ))}
          </div>

          {ivType === 'cont_multi' && (
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                進階模型結構設定（針對多變數架構）：
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setExtraGoal('direct_reg')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    extraGoal !== 'med_mod'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  單純多元預測（X₁, X₂ → Y）
                </button>
                <button
                  type="button"
                  onClick={() => setExtraGoal('med_mod')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    extraGoal === 'med_mod'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  包含中介變數 (M) 或干擾變數 (W)
                </button>
              </div>
            </div>
          )}
        </div>

        {/* DV Selector */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center">
              2
            </span>
            <h2 className="font-bold text-slate-900 dark:text-white">
              步驟二：你的「依變數（Y，結果）」是什麼型態？
            </h2>
          </div>
          <div className="space-y-2.5">
            {DV_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDvType(opt.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition flex items-center justify-between gap-3 ${
                  dvType === opt.id
                    ? 'border-violet-600 bg-violet-50 dark:bg-violet-950/50 text-violet-950 dark:text-violet-100 ring-1 ring-violet-600'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="text-xs sm:text-sm font-medium">{opt.label}</span>
                <span className="shrink-0 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  {opt.badge}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 p-3.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <strong>💡 尺度判斷小抄：</strong>
            如果你的問卷採用「李克特五點或七點量表」，把同一個構面的 4～5 道題目取平均數後（如滿意度均分 3.95），在樣本數 N ≥ 30 且偏態絕對值 &lt; 2 時，請選第 3 個選項<strong>「連續變數／李克特構面均分（符合常態假設）」</strong>！
          </div>
        </div>
      </div>

      {/* Recommendation Output Card */}
      <div className="rounded-2xl border-2 border-indigo-500/80 dark:border-indigo-500/60 bg-white dark:bg-slate-900 p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <GitBranch className="w-4 h-4" />
            系統診斷推薦結果
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
            推薦軟體：{recommendation.software}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-3">
          {recommendation.method}
        </h3>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          {recommendation.why}
        </p>

        {recommendation.professorAlert && (
          <div className="mb-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70 p-3.5 flex items-start gap-2.5 text-xs text-rose-900 dark:text-rose-200 leading-relaxed">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
            <span>{recommendation.professorAlert}</span>
          </div>
        )}

        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5 mb-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            軟體選單操作路徑：
          </div>
          <div className="font-mono text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300">
            {recommendation.spssPath}
          </div>
        </div>

        <div className="mb-5">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            論文報表必看關鍵指標：
          </div>
          <div className="flex flex-wrap gap-2">
            {recommendation.keyMetrics.map((m, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs font-semibold text-emerald-800 dark:text-emerald-300"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
            點擊立即前往對應教學章節：
          </div>
          <div className="flex flex-wrap gap-2.5">
            {recommendation.targetChapters.map((tc, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onNavigateSection(tc.chId, tc.secId)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
              >
                <BookOpen className="w-4 h-4" />
                {tc.label}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
